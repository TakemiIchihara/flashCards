import Lenis from 'lenis'
import { useEffect, useRef, useState, type ReactNode } from 'react'

// Cards are 3:4 (width:height), so height = width * 4 / 3
const CARD_RATIO = 4 / 3
// Space around each card, in px; two cards side by side have twice this between them
const CELL_PADDING = 6

// One row is half a cell. A column is half the container (50cqw); the card inside it
// is that minus the padding on both sides, and its height follows from CARD_RATIO.
const ROW_HEIGHT = `calc(((50cqw - ${CELL_PADDING * 2}px) * ${CARD_RATIO} + ${CELL_PADDING * 2}px) / 2)`

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
// How far a finger moves (px) before we decide whether it's swiping sideways or
// scrolling up/down
const AXIS_LOCK_DISTANCE = 8

type GridItem = {
  key: string
  content: ReactNode
}

export type GridSection = {
  key: string
  title: string
  items: GridItem[]
  // shown instead of the cards when the section has none
  empty?: ReactNode
}

// Eased scrolling for the list, by wheel and by finger. People who ask for less motion
// get the browser's own scrolling instead. Returns whether smoothing is on.
const useSmoothScroll = (
  wrapperRef: React.RefObject<HTMLDivElement | null>,
  contentRef: React.RefObject<HTMLDivElement | null>,
  onScrollRef: React.RefObject<((scrollTop: number) => void) | undefined>
) => {
  const [smooth, setSmooth] = useState(
    () => !window.matchMedia(REDUCED_MOTION).matches
  )

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION)
    const onChange = () => setSmooth(!query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // Report every scroll position: the browser's scroll event covers native scrolling
  // (keyboard, less motion), and Lenis's own event below fires in the same frame it
  // moves the list, so anything following the scroll doesn't trail a frame behind
  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return
    const report = () => onScrollRef.current?.(wrapper.scrollTop)
    report()
    wrapper.addEventListener('scroll', report, { passive: true })
    return () => wrapper.removeEventListener('scroll', report)
  }, [wrapperRef, onScrollRef])

  useEffect(() => {
    const wrapper = wrapperRef.current
    const content = contentRef.current
    if (!smooth || !wrapper || !content) return

    // Lenis takes any finger movement with even a pixel of up/down drift and
    // cancels the browser's own handling, so a sideways swipe that starts on a
    // card never reached the language carousel. Instead, each touch is locked to
    // one direction once it has moved a little: sideways stays with the browser
    // (the carousel), and only up/down goes to Lenis. null = not a touch (wheel).
    let gesture: 'pending' | 'vertical' | 'sideways' | null = null
    let startX = 0
    let startY = 0
    const onTouchStart = (event: TouchEvent) => {
      gesture = 'pending'
      startX = event.touches[0].clientX
      startY = event.touches[0].clientY
    }
    const onTouchMove = (event: TouchEvent) => {
      if (gesture !== 'pending') return
      const dx = Math.abs(event.touches[0].clientX - startX)
      const dy = Math.abs(event.touches[0].clientY - startY)
      if (Math.max(dx, dy) < AXIS_LOCK_DISTANCE) return
      gesture = dy > dx ? 'vertical' : 'sideways'
    }
    const onWheel = () => {
      gesture = null
    }
    // Capture phase, so the direction is known before Lenis (on the same element)
    // sees the event
    const options = { capture: true, passive: true }
    wrapper.addEventListener('touchstart', onTouchStart, options)
    wrapper.addEventListener('touchmove', onTouchMove, options)
    wrapper.addEventListener('wheel', onWheel, options)

    const lenis = new Lenis({
      wrapper,
      content,
      syncTouch: true, // ease finger scrolling too, not just the wheel
      gestureOrientation: 'vertical',
      // Lenis leaves the event alone when this returns true
      prevent: () => gesture === 'pending' || gesture === 'sideways',
      autoRaf: true,
    })
    lenis.on('scroll', () => onScrollRef.current?.(wrapper.scrollTop))
    return () => {
      lenis.destroy()
      wrapper.removeEventListener('touchstart', onTouchStart, options)
      wrapper.removeEventListener('touchmove', onTouchMove, options)
      wrapper.removeEventListener('wheel', onWheel, options)
    }
  }, [smooth, wrapperRef, contentRef, onScrollRef])

  return smooth
}

// Two columns of cards where the right column starts half a card lower, so no two
// tops line up. Cards are read in a zigzag: 1 left, 2 right, 3 left, 4 right…
//
// The grid is built from half-cell rows. Item i sits in column i % 2 + 1 and starts
// on row i + 1, spanning two rows: left cards start on rows 1, 3, 5…, right cards on
// rows 2, 4, 6…, which is exactly a half-card drop. Keeping one grid (instead of two
// separate columns) keeps the DOM in zigzag order, so tabbing follows it too.
//
// The list is split into sections, each with a heading and its own staggered grid.
// Headings carry data-fade, so the home title can treat them like cards.
//
// topInset: empty space above the first section (any CSS length), which scrolls away
// with the cards. onScroll: called with scrollTop whenever the list moves.
export const StaggeredGrid = ({
  sections,
  topInset,
  onScroll,
}: {
  sections: GridSection[]
  topInset?: string
  onScroll?: (scrollTop: number) => void
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  // in a ref so a new callback doesn't restart the smooth scrolling
  const onScrollRef = useRef(onScroll)
  useEffect(() => {
    onScrollRef.current = onScroll
  }, [onScroll])
  const smooth = useSmoothScroll(wrapperRef, contentRef, onScrollRef)

  return (
    // Scrolls vertically on its own (@container lets the rows size themselves from
    // its width, in cqw, which counts the padding out). While smoothing, pan-x leaves
    // sideways swipes to the browser (the language carousel) and up/down to Lenis.
    // relative: the cards' offsetTop is measured from here, i.e. in the scrolled content.
    <div
      ref={wrapperRef}
      className="@container relative h-full overflow-y-auto overscroll-y-contain px-4"
      style={smooth ? { touchAction: 'pan-x' } : undefined}
    >
      <div ref={contentRef} className="pb-6" style={{ paddingTop: topInset }}>
        {sections.map((section, s) => (
          <section key={section.key}>
            <h2
              data-fade
              // margin, not padding, so the heading's measured top is its text
              className={`${s > 0 ? 'mt-6' : ''} mb-1 px-1.5 text-sm font-bold tracking-widest text-white/90 uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.4)]`}
            >
              {section.title}
            </h2>
            {section.items.length === 0 ? (
              section.empty
            ) : (
              <div
                className="grid grid-cols-2"
                style={{ gridAutoRows: ROW_HEIGHT }}
              >
                {section.items.map((item, i) => (
                  <div
                    key={item.key}
                    // the gap between cards is padding, so the half-card offset stays exact
                    style={{
                      padding: CELL_PADDING,
                      gridColumn: (i % 2) + 1,
                      gridRow: `${i + 1} / span 2`,
                    }}
                  >
                    {item.content}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
