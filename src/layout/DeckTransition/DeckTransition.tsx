import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { gsap } from '@/lib/gsap'
import {
  DeckTransitionContext,
  type OpenDeckOptions,
} from './deckTransitionContext'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
// If a deck still hasn't downloaded after this long, stop holding the screen and
// go to the deck page anyway, which shows its own loading or error screen
const MAX_WAIT = 10_000
// Pause (s) between the last pulse and the card's name starting to sink
const SINK_GAP = 0.2
// How long (s) before the name has finished sinking the card starts growing
const GROW_OVERLAP = 0.2

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// One pulse: a quick press in, then a springy release
const pulseOnce = (card: HTMLElement) =>
  gsap
    .timeline()
    .to(card, { scale: 0.94, duration: 0.18, ease: 'power2.out' })
    .to(card, { scale: 1, duration: 0.55, ease: 'elastic.out(1, 0.5)' })

// Pulses at least once, and keeps pulsing until `loading` settles (or MAX_WAIT
// passes). Resolves true once the deck is loaded, false if it failed or timed out.
const pulseWhileLoading = async (
  card: HTMLElement,
  loading: Promise<unknown>
) => {
  let outcome: boolean | null = null
  loading.then(
    () => (outcome = true),
    () => (outcome = false)
  )
  const giveUp = setTimeout(() => (outcome ??= false), MAX_WAIT)
  do await pulseOnce(card)
  while (outcome === null)
  clearTimeout(giveUp)
  return outcome
}

// Plays the animation that opens a deck from its home card, and keeps the screen
// locked (no taps, no scrolling) while it runs:
// 0. the card pulses, and the deck starts downloading;
// 1 + 2. once it has downloaded, the card's name sinks out of sight letter by
//    letter, and just before it's gone, the card grows from where it is to fill
//    the screen;
// 3. the deck page is swapped in underneath, the copy fades away, and the lock lifts.
// The overlay and lock live here, above the pages, so they survive the page change.
export const DeckTransitionProvider = ({
  children,
}: {
  children: ReactNode
}) => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [locked, setLocked] = useState(false)
  const running = useRef(false)
  const overlayRef = useRef<HTMLDivElement>(null)

  // Resolves once the router has rendered `path` and the browser has painted it
  const arrival = useRef<{ path: string; resolve: () => void } | null>(null)
  useEffect(() => {
    if (arrival.current?.path !== pathname) return
    const { resolve } = arrival.current
    arrival.current = null
    requestAnimationFrame(() => requestAnimationFrame(resolve))
  }, [pathname])
  const goTo = useCallback(
    (path: string) =>
      new Promise<void>((resolve) => {
        arrival.current = { path, resolve }
        navigate(path)
      }),
    [navigate]
  )

  const openDeck = useCallback(
    async ({ card, load, path }: OpenDeckOptions) => {
      if (running.current) return
      running.current = true
      setLocked(true)
      const unlock = () => {
        running.current = false
        setLocked(false)
      }
      const overlay = overlayRef.current
      const reduced = window.matchMedia(REDUCED_MOTION).matches

      // 0. pulse while the deck downloads
      const loading = load()
      const loaded = reduced
        ? await Promise.race([
            loading.then(
              () => true,
              () => false
            ),
            wait(MAX_WAIT).then(() => false),
          ])
        : await pulseWhileLoading(card, loading)

      // Didn't load: no grand opening. The deck page tries again and shows its
      // own loading screen, or an error with a "Try again" button.
      if (!loaded || !overlay) {
        unlock()
        navigate(path)
        return
      }

      // 1 + 2. A copy of the card takes its place: a clone, so it looks just like
      // the card, name included. SINK_GAP after the pulse its name starts sinking,
      // one letter after another, and GROW_OVERLAP before the last letter is
      // gone it starts growing to fill the screen. (A slow download
      // has kept the card pulsing until now, so the gap counts from whichever
      // pulse it finished on.) It sits under the nav bar, so the logo stays put.
      const rect = card.getBoundingClientRect()
      const copy = card.cloneNode(true) as HTMLElement
      copy.removeAttribute('href') // just a picture of the card, not a link
      copy.removeAttribute('style') // drop the scroll fade, if it had any
      // a scrolling name (CardLabel's marquee) holds still where it is in the
      // copy, instead of jumping back to its start (the copy isn't animated)
      const tracks = card.querySelectorAll<HTMLElement>('[data-marquee]')
      copy
        .querySelectorAll<HTMLElement>('[data-marquee]')
        .forEach((track, i) => {
          track.style.transform = tracks[i]
            ? getComputedStyle(tracks[i]).transform
            : ''
        })
      const copyLetters = copy.querySelectorAll('[data-letter]')
      overlay.replaceChildren(copy)
      gsap.set(overlay, {
        display: 'block',
        opacity: reduced ? 0 : 1,
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      })
      card.style.visibility = 'hidden'
      const fullScreen = {
        left: 0,
        top: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      }
      if (reduced) {
        // less motion: no growing or sinking, the glass just fades in over the screen
        gsap.set(overlay, fullScreen)
        gsap.set(copy, { borderRadius: 0 })
        gsap.set(copyLetters, { opacity: 0 })
        await gsap.to(overlay, { opacity: 1, duration: 0.2 })
      } else {
        await gsap
          .timeline()
          // SINK_GAP after the pulse, the name starts sinking; long names spread
          // the same stagger over their letters, so they don't take longer
          .to(
            copyLetters,
            {
              yPercent: 120,
              duration: 0.4,
              ease: 'power3.in',
              stagger: {
                amount: Math.min(0.035 * (copyLetters.length - 1), 0.4),
              },
            },
            `+=${SINK_GAP}`
          )
          // GROW_OVERLAP before the last letter is gone, the card starts growing
          .to(
            overlay,
            { ...fullScreen, duration: 0.65, ease: 'power3.inOut' },
            `-=${GROW_OVERLAP}`
          )
          .to(
            copy,
            { borderRadius: 0, duration: 0.65, ease: 'power3.inOut' },
            '<'
          )
      }

      // 3. swap in the deck page underneath, then let the copy fade away
      await goTo(path)
      await gsap.to(overlay, {
        opacity: 0,
        duration: reduced ? 0.2 : 0.45,
        ease: 'power1.out',
      })
      gsap.set(overlay, { display: 'none' })
      overlay.replaceChildren()
      unlock()
    },
    [goTo, navigate]
  )

  return (
    <DeckTransitionContext.Provider value={openDeck}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden
        className="pointer-events-none fixed z-90"
        style={{ display: 'none' }}
      />
      {/* the lock: catches every tap and scroll, above everything */}
      {locked && <div className="fixed inset-0 z-200 cursor-progress" />}
    </DeckTransitionContext.Provider>
  )
}
