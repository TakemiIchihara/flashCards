import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'

// A deck name with a word too long for its card stays on one line and scrolls
// along in a loop. For people who ask for less motion it wraps instead, breaking
// the long word with a hyphen at a natural place (communi-cation).

// Where long words break, so each part still reads as a piece of the word.
// A long word that isn't listed breaks after as many letters as fit.
const BREAKS: Record<string, string> = {
  communication: 'communi|cation',
  introductions: 'introduc|tions',
  kitchenware: 'kitchen|ware',
  furniture: 'furni|ture',
  equipment: 'equip|ment',
  movement: 'move|ment',
  greetings: 'greet|ings',
  farewells: 'fare|wells',
  reactions: 'reac|tions',
  opinions: 'opin|ions',
  apologies: 'apolo|gies',
  shopping: 'shop|ping',
  drinking: 'drink|ing',
  feelings: 'feel|ings',
  ordering: 'order|ing',
  routine: 'rou|tine',
  characters: 'charac|ters',
}

// the scrolling speed of the marquee, px per second
const MARQUEE_SPEED = 40
// how long it rests at its starting position: when it comes on screen, and after
// every pass (a pass ends exactly where it started), ms
const MARQUEE_REST = 1000
// space between the end of the name and its next copy, px
const MARQUEE_GAP = 40
// where the name starts inside the card's text area, and how wide the edge fades are
// (keep in step with the 8px in the mask below), px
const MARQUEE_INSET = 8

// One clipping box per word (or word part), one span per letter, so opening the
// deck can sink the letters one after another (see DeckTransition). Each box clips
// its own letters at its bottom edge, so on a name that wraps every line sinks out
// of sight on its own line. The box is padded out by the same amount it's pulled
// back in, so it doesn't cut off the text shadow or the tail of a "g".
const Letters = ({ text }: { text: string }) => (
  <span className="-mx-[0.15em] -mb-[0.2em] inline-block overflow-hidden px-[0.15em] pb-[0.2em] align-top whitespace-nowrap">
    {[...text].map((letter, i) => (
      <span key={i} data-letter className="inline-block">
        {letter}
      </span>
    ))}
  </span>
)

// Measures text in the label's own font, letter spacing included
const measurer = (el: HTMLElement) => {
  const style = getComputedStyle(el)
  const context = document.createElement('canvas').getContext('2d')
  if (!context) return null
  context.font = style.font
  const spacing = parseFloat(style.letterSpacing) || 0
  return (text: string) =>
    context.measureText(text).width + spacing * [...text].length
}

// The parts a too-long word breaks into, each but the last ending in a hyphen
const splitWord = (word: string, fits: (text: string) => boolean): string[] => {
  const listed = BREAKS[word.toLowerCase()]
  if (listed) {
    const cut = listed.indexOf('|')
    return [word.slice(0, cut) + '-', word.slice(cut)]
  }
  const letters = [...word]
  let cut = letters.length - 1
  while (cut > 2 && !fits(letters.slice(0, cut).join('') + '-')) cut--
  return [letters.slice(0, cut).join('') + '-', letters.slice(cut).join('')]
}

// A deck card's name. Screen readers get it in one piece.
export const CardLabel = ({ text }: { text: string }) => {
  const ref = useRef<HTMLSpanElement>(null)
  // the words too wide for the card (by index), and the parts each breaks into
  const [fit, setFit] = useState<{
    long: number[]
    splits: Record<number, string[]>
  }>({ long: [], splits: {} })
  const words = text.split(' ')

  // Measure against the card's text width; again when it resizes or fonts load
  useLayoutEffect(() => {
    const el = ref.current
    const box = el?.parentElement
    if (!el || !box) return
    const measure = () => {
      const width = measurer(el)
      if (!width) return
      const style = getComputedStyle(box)
      const room =
        box.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight)
      const fits = (part: string) => width(part) <= room
      const long = words.flatMap((word, i) => (fits(word) ? [] : [i]))
      const next = {
        long,
        splits: Object.fromEntries(
          long.map((i) => [i, splitWord(words[i], fits)])
        ),
      }
      setFit((prev) =>
        JSON.stringify(prev) === JSON.stringify(next) ? prev : next
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
    // words is derived from text
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const scroll = fit.long.length > 0 && !reduced

  // The scrolling only runs while the card is on screen. Off screen it stops and
  // goes back to the start; on screen it rests there MARQUEE_REST, slides one
  // pass (two copies of the name one after the other, moved left by one copy,
  // so it ends looking just as it started), rests again, and so on.
  const trackRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const box = ref.current
    const track = trackRef.current
    const width = box && measurer(box)
    if (!scroll || !box || !track || !width) return
    const shift = width(text) + MARQUEE_GAP
    const sliding = (shift / MARQUEE_SPEED) * 1000
    const duration = MARQUEE_REST + sliding
    let animation: Animation | undefined
    const observer = new IntersectionObserver(([entry]) => {
      animation?.cancel() // back to the start
      animation = undefined
      if (!entry?.isIntersecting) return
      animation = track.animate(
        [
          { transform: 'translateX(0)' },
          { transform: 'translateX(0)', offset: MARQUEE_REST / duration },
          { transform: `translateX(${-shift}px)` },
        ],
        { duration, iterations: Infinity, easing: 'linear' }
      )
    })
    observer.observe(box)
    return () => {
      observer.disconnect()
      animation?.cancel()
    }
  }, [scroll, text])

  if (scroll) {
    return (
      <span
        ref={ref}
        // soft edges, so letters fade in and out instead of being cut off. The
        // fades are MARQUEE_INSET wide, and the name starts that far in, so at
        // rest its first letter is clear of the left fade.
        className="block w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8px,#000_calc(100%-8px),transparent)]"
      >
        <span className="sr-only">{text}</span>
        <span
          aria-hidden
          ref={trackRef}
          data-marquee
          className="inline-flex whitespace-nowrap"
          style={{ gap: MARQUEE_GAP, paddingLeft: MARQUEE_INSET }}
        >
          {[0, 1].map((copy) => (
            <span key={copy} className="shrink-0">
              {words.map((word, w) => (
                <Fragment key={w}>
                  {w > 0 && ' '}
                  <Letters text={word} />
                </Fragment>
              ))}
            </span>
          ))}
        </span>
      </span>
    )
  }

  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <Fragment key={w}>
            {w > 0 && ' '}
            {fit.splits[w] ? (
              // a break opportunity between the parts: the word doesn't fit on a
              // line whole, so it always breaks here, and the hyphen is always right
              fit.splits[w].map((part, p) => (
                <Fragment key={p}>
                  {p > 0 && <wbr />}
                  <Letters text={part} />
                </Fragment>
              ))
            ) : (
              <Letters text={word} />
            )}
          </Fragment>
        ))}
      </span>
    </span>
  )
}
