import { useEffect, useRef, useState } from 'react'
import type { PositionStore } from '@/layout/Background/backgroundContext'

type Three = typeof import('three')

// Most colours a panel can have (the noun panel has four)
const MAX_COLORS = 4

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

// Soft blobs, one per flag colour, that drift on slow looping paths. Their outlines
// are bent with noise so they look organic rather than round, and the colours are
// blended by how close each blob is. Between two panels, two palettes are drawn and
// the next one pours in over the current one. Film grain is added on top.
const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uPixelRatio;
  // the panel being left (A) and the one coming in (B)
  uniform vec3 uColorsA[${MAX_COLORS}];
  uniform vec3 uColorsB[${MAX_COLORS}];
  uniform float uSeedA;
  uniform float uSeedB;
  // 0 = all A, 1 = all B
  uniform float uProgress;
  // 1 when the person asked for less motion: a plain crossfade instead
  uniform float uReduced;
  const float BLOB_SHARPNESS = 9.0;
  // how strongly the grain lightens/darkens each speck (0 = none)
  const float GRAIN_STRENGTH = 0.14;
  // how far each palette slides sideways during a swipe (in screen widths)
  const float FLOW = 0.6;
  // softness of the front where the two palettes meet
  const float EDGE = 0.05;
  // how far the front's tongues reach (in screen widths), at mid-swipe
  const float WOBBLE = 0.22;
  varying vec2 vUv;

  // 2D simplex noise (Ashima Arts, MIT licence)
  vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // Random value in 0..1 per point ("hash without sine", Dave Hoskins, MIT licence).
  // Well mixed, so neighbouring pixels show no stripes or diagonal patterns.
  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // Smoothly interpolated random values: soft, rounded clumps instead of hard squares
  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  // One palette's blob field at point p (p.x runs 0..aspect, p.y 0..1)
  vec3 blobs(vec3 colors[${MAX_COLORS}], float seed, vec2 p, float aspect, float t) {
    // bend space with noise so the blob edges wobble
    vec2 warp = vec2(
      snoise(p * 1.3 + vec2(t, seed)),
      snoise(p * 1.3 + vec2(seed + 5.2, -t))
    );
    p += warp * 0.25;

    vec3 color = vec3(0.0);
    float total = 0.0;
    for (int i = 0; i < ${MAX_COLORS}; i++) {
      float fi = float(i);
      vec2 center = vec2(
        (0.5 + 0.38 * sin(t * (1.0 + fi * 0.37) + fi * 2.1 + seed)) * aspect,
        0.5 + 0.42 * cos(t * (1.3 + fi * 0.29) + fi * 1.7 + seed * 1.3)
      );
      float d = length(p - center);
      // higher = tighter blobs with clearer edges; lower = colours wash together
      float weight = exp(-d * d * BLOB_SHARPNESS) + 0.0001;
      color += colors[i] * weight;
      total += weight;
    }
    return color / total;
  }

  void main() {
    float aspect = uResolution.x / uResolution.y;
    vec2 p = vec2(vUv.x * aspect, vUv.y);
    float t = uTime * 0.12;
    float k = uProgress;

    vec3 color;
    if (k <= 0.0) {
      // resting on a panel: only its own palette
      color = blobs(uColorsA, uSeedA, p, aspect, t);
    } else if (uReduced > 0.5) {
      color = mix(
        blobs(uColorsA, uSeedA, p, aspect, t),
        blobs(uColorsB, uSeedB, p, aspect, t),
        k
      );
    } else {
      // A slides out with the content, B slides in from the far edge
      vec3 colorA = blobs(uColorsA, uSeedA, p + vec2(k * FLOW * aspect, 0.0), aspect, t);
      vec3 colorB = blobs(uColorsB, uSeedB, p - vec2((1.0 - k) * FLOW * aspect, 0.0), aspect, t);

      // The front sweeps from the right edge (k = 0) to the left edge (k = 1); going
      // back to the previous panel, k runs down and it sweeps the other way. Noise
      // along its length bends it into tongues, strongest halfway through the swipe.
      float tongues = snoise(vec2(p.y * 2.0, uTime * 0.35 + uSeedB))
                    + 0.5 * snoise(vec2(p.y * 5.0 + 3.1, uTime * 0.5));
      float wobble = tongues * WOBBLE * aspect * sin(3.14159 * k);
      float front = (1.0 - k) * (aspect + 2.0 * (EDGE + WOBBLE * aspect)) - EDGE - WOBBLE * aspect;
      float mask = smoothstep(front - EDGE, front + EDGE, p.x + wobble);
      color = mix(colorA, colorB, mask);
    }

    // Film grain, fixed in place (it doesn't move with time). Real film grain is
    // irregular, so nothing here sits on a neat grid (a grid of equal squares looked
    // like woven fabric):
    // - fine: a random value for every screen pixel; two averaged give a bell-ish
    //   spread, so most specks are subtle and a few are strong
    // - clump: very faint, soft specks about half a CSS pixel wide on a rotated
    //   lattice, just enough to break up the pixel grid (any bigger or stronger and
    //   they form blotches that look like felt, or make the grain coarse)
    // It's added on top, so it shows on dark, light and coloured areas alike.
    vec2 px = gl_FragCoord.xy;
    float fine = hash(px) + hash(px + 71.7) - 1.0;
    vec2 rotated = mat2(0.8, -0.6, 0.6, 0.8) * px / (uPixelRatio * 0.6);
    float clump = valueNoise(rotated) * 2.0 - 1.0;
    float grain = fine + clump * 0.12;
    color += grain * GRAIN_STRENGTH;

    gl_FragColor = vec4(color, 1.0);
  }
`

// '#FFD700' -> [1, 0.84, 0], kept in sRGB so the flag colours come out exactly
const hexToRgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.replace('#', ''), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

// Sets up the shader on the canvas. Returns setPosition, which takes the carousel's
// position in panels (e.g. 1.25 = a quarter of the way from panel 1 to panel 2), and
// stop, which tears it all down. Throws if WebGL isn't available.
const startBlobs = (
  THREE: Three,
  canvas: HTMLCanvasElement,
  palettes: string[][],
  onFirstFrame: () => void
) => {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: 'low-power',
  })
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace // no colour conversion
  // A whole number (1 or 2), so every grain speck covers the same number of pixels;
  // with 1.5 the specks came out uneven
  const pixelRatio = Math.min(
    Math.max(Math.round(window.devicePixelRatio), 1),
    2
  )
  renderer.setPixelRatio(pixelRatio)

  // Each palette as exactly MAX_COLORS colours; shorter lists repeat their colours
  const paletteVectors = palettes.map((colors) =>
    Array.from(
      { length: MAX_COLORS },
      (_, i) => new THREE.Vector3(...hexToRgb(colors[i % colors.length]))
    )
  )
  const blankPalette = () =>
    Array.from({ length: MAX_COLORS }, () => new THREE.Vector3())
  // each panel's own seed, so a language keeps its blob layout while swiping
  const seedOf = (panel: number) => panel * 1.7

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const uniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uPixelRatio: { value: pixelRatio },
    uColorsA: { value: blankPalette() },
    uColorsB: { value: blankPalette() },
    uSeedA: { value: 0 },
    uSeedB: { value: 0 },
    uProgress: { value: 0 },
    uReduced: { value: reduceMotion.matches ? 1 : 0 },
  }
  const geometry = new THREE.PlaneGeometry(2, 2)
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
  })
  const scene = new THREE.Scene()
  scene.add(new THREE.Mesh(geometry, material))
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

  let firstFrameDone = false
  const draw = () => {
    renderer.render(scene, camera)
    if (!firstFrameDone) {
      firstFrameDone = true
      onFirstFrame()
    }
  }

  // Which two panels are on screen and how far between them; only copies the
  // palettes into the shader when the pair changes
  let panelA = -1
  let panelB = -1
  const setPosition = (position: number) => {
    const last = paletteVectors.length - 1
    const clamped = Math.min(Math.max(position, 0), last)
    const a = Math.min(Math.floor(clamped), last)
    const b = Math.min(a + 1, last)
    if (a !== panelA) {
      paletteVectors[a].forEach((c, i) => uniforms.uColorsA.value[i].copy(c))
      uniforms.uSeedA.value = seedOf(a)
      panelA = a
    }
    if (b !== panelB) {
      paletteVectors[b].forEach((c, i) => uniforms.uColorsB.value[i].copy(c))
      uniforms.uSeedB.value = seedOf(b)
      panelB = b
    }
    uniforms.uProgress.value = a === b ? 0 : clamped - a
    // while the loop runs it draws the next frame anyway; a still background
    // (less motion) only redraws when the swipe moves it
    if (reduceMotion.matches) draw()
  }

  // The blobs drift unless the person asked for less motion. setAnimationLoop runs on
  // requestAnimationFrame, which the browser already pauses in hidden tabs.
  let last = 0
  const tick = (now: number) => {
    // cap the step so coming back to the tab doesn't jump ahead
    uniforms.uTime.value += Math.min(now - last, 100) / 1000
    last = now
    draw()
  }
  const updateLoop = () => {
    uniforms.uReduced.value = reduceMotion.matches ? 1 : 0
    last = performance.now()
    renderer.setAnimationLoop(reduceMotion.matches ? null : tick)
    draw()
  }

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    uniforms.uResolution.value.set(w, h)
    draw() // redraw now so a still background isn't left stretched
  }
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  reduceMotion.addEventListener('change', updateLoop)

  resize()
  updateLoop()

  const stop = () => {
    renderer.setAnimationLoop(null)
    resizeObserver.disconnect()
    reduceMotion.removeEventListener('change', updateLoop)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }
  return { setPosition, stop }
}

// One grainy, slowly drifting blob background, shared by the home carousel and the
// deck pages. It follows `position` (in panels): between two panels, the current
// palette flows away in the swipe direction while the next one pours in from the
// other side. It sits behind its parent's content (the parent needs `relative isolate`).
//
// three.js is only downloaded when this first mounts. onReady fires once the first
// frame is drawn, so the panels can hide their plain CSS gradients; if WebGL isn't
// available it never fires and those gradients stay.
export const BlobBackground = ({
  palettes,
  position,
  onReady,
}: {
  // one colour list per panel, in panel order
  palettes: string[][]
  // which panel's palette to show, e.g. the home carousel's scroll position
  position: PositionStore
  onReady?: () => void
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [shown, setShown] = useState(false)
  const [failed, setFailed] = useState(false)
  // Keep the latest onReady in a ref so a new callback doesn't restart the shader
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady
  // a string, so a new array with the same colours doesn't restart the shader
  const paletteKey = palettes.map((colors) => colors.join(',')).join('|')

  useEffect(() => {
    let cancelled = false
    let cleanup: (() => void) | undefined
    import('three')
      .then((THREE) => {
        const canvas = canvasRef.current
        if (cancelled || !canvas) return
        const { setPosition, stop } = startBlobs(
          THREE,
          canvas,
          paletteKey.split('|').map((colors) => colors.split(',')),
          () => {
            setShown(true)
            onReadyRef.current?.()
          }
        )
        setPosition(position.get())
        const unsubscribe = position.subscribe(setPosition)
        cleanup = () => {
          unsubscribe()
          stop()
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [paletteKey, position])

  if (failed) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full transition-opacity duration-700 ${
        shown ? 'opacity-100' : 'opacity-0'
      }`}
    />
  )
}
