import { useCallback, useEffect, useRef, type RefObject } from 'react'

// Where the title ends up once it's been pushed away: small, in the top-left corner
// where the "Flashcards" logo sits (40px in, 24px down). On its way there it pushes
// the nav bar up and out of view (see navVisibility.ts), so it takes the logo's place.
const DOCK_LEFT = 40
export const DOCK_TOP = 24
const DOCK_FONT_SIZE = 24 // px
// Cards dissolve over this distance (px) as they approach the docked title
const FADE_DISTANCE = 96

const lerp = (from: number, to: number, t: number) => from + (to - from) * t
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1)

type Card = {
  el: HTMLElement
  top: number // in the scroller's content, so it doesn't change while scrolling
  height: number
  mask: string
  hidden: boolean
}

type Geometry = {
  // the title block (title + any extra row) where it sits before scrolling
  left: number
  top: number
  height: number
  titleHeight: number // the title line alone
  scale: number // docked size / full size
  cards: Card[]
}

// Scroll-linked title for a home panel. As the card list scrolls up:
// 1. the cards rise towards the title;
// 2. once the first card reaches the title block's bottom edge, it pushes the block
//    up, and the block shrinks towards the top-left corner, under the logo;
// 3. with the title docked there, the cards dissolve as they approach it.
//
// Returns the function to call with the list's scrollTop on every scroll. It writes
// styles directly (no React re-render), so it can keep up with every frame.
//
// panel: the whole panel; the block's and cards' positions are measured in it
// block: the title plus its extra row, positioned over the top of the panel
// title: the h1, whose bottom edge is where cards start to fade
// extra: an optional row under the title, faded out as the title shrinks
// layoutKey: changes whenever cards move around without the panel resizing (a deck
// moving to Done), so everything is measured again
//
// Section headings and notes ([data-fade]) push and fade like cards.
export const useCollapsingTitle = ({
  panelRef,
  blockRef,
  titleRef,
  extraRef,
  layoutKey,
  onTitleTop,
}: {
  panelRef: RefObject<HTMLElement | null>
  blockRef: RefObject<HTMLElement | null>
  titleRef: RefObject<HTMLElement | null>
  extraRef?: RefObject<HTMLElement | null>
  layoutKey?: string
  // called with the title's top edge (px from the panel's top) whenever it moves
  onTitleTop?: (top: number) => void
}) => {
  const geometry = useRef<Geometry | null>(null)
  const scrollTop = useRef(0)
  const applied = useRef<number | null>(null)
  const onTitleTopRef = useRef(onTitleTop)
  useEffect(() => {
    onTitleTopRef.current = onTitleTop
  }, [onTitleTop])

  const apply = useCallback(
    (nextScrollTop: number) => {
      scrollTop.current = nextScrollTop
      const g = geometry.current
      const block = blockRef.current
      if (!g || !block || applied.current === nextScrollTop) return
      applied.current = nextScrollTop

      // How far the title has been pushed, 0..1. Its bottom edge moves in a straight
      // line from where it starts to where it docks, and while it's being pushed it
      // has to stay exactly on the first card's top edge.
      const bottom = g.top + g.height
      const dockedBottom = DOCK_TOP + g.height * g.scale
      const firstCardTop = (g.cards[0]?.top ?? bottom) - nextScrollTop
      const pushed = clamp01((bottom - firstCardTop) / (bottom - dockedBottom))

      const scale = lerp(1, g.scale, pushed)
      const top = lerp(g.top, DOCK_TOP, pushed)
      const left = lerp(g.left, DOCK_LEFT, pushed)
      block.style.transform = `translate3d(${left - g.left}px, ${top - g.top}px, 0) scale(${scale})`
      onTitleTopRef.current?.(top)

      // the extra row is too small to use once shrunk, so it fades out by halfway
      const extra = extraRef?.current
      if (extra) {
        extra.style.opacity = String(1 - clamp01(pushed * 2))
        extra.style.visibility = pushed >= 0.5 ? 'hidden' : ''
      }

      // Cards fade out above the title's bottom edge. Nothing fades while the title
      // is still being pushed (the top card stays solid); once it has docked, the
      // fade grows with every pixel scrolled past that point, up to FADE_DISTANCE,
      // so it eases in instead of switching on.
      const fadeLine = top + g.titleHeight * scale
      const scrolledPastDock =
        firstCardTop < dockedBottom ? dockedBottom - firstCardTop : 0
      const fade = Math.min(scrolledPastDock, FADE_DISTANCE)
      for (const card of g.cards) {
        const cardTop = card.top - nextScrollTop
        // gone entirely: hide it so it can't be tapped under the title
        const hidden = cardTop + card.height <= fadeLine
        let mask = ''
        if (!hidden && cardTop < fadeLine + fade) {
          const start = fadeLine - cardTop
          mask = `linear-gradient(to bottom, transparent ${start}px, #000 ${start + fade}px)`
        }
        if (mask !== card.mask) {
          card.el.style.maskImage = mask
          card.mask = mask
        }
        if (hidden !== card.hidden) {
          card.el.style.visibility = hidden ? 'hidden' : ''
          card.hidden = hidden
        }
      }
    },
    [blockRef, extraRef]
  )

  // Measure where everything sits before any scrolling or transforms (offsets ignore
  // transforms), and again whenever the panel or the title changes size (rotation,
  // the font finishing loading)
  useEffect(() => {
    const panel = panelRef.current
    const block = blockRef.current
    const title = titleRef.current
    if (!panel || !block || !title) return

    const measure = () => {
      const fontSize = parseFloat(getComputedStyle(title).fontSize) || 1
      const cards = [
        ...panel.querySelectorAll<HTMLElement>('[data-card], [data-fade]'),
      ].map((el) => ({
        el,
        top: el.offsetTop,
        height: el.offsetHeight,
        mask: el.style.maskImage,
        hidden: el.style.visibility === 'hidden',
      }))
      geometry.current = {
        left: block.offsetLeft,
        top: block.offsetTop,
        height: block.offsetHeight,
        titleHeight: title.offsetHeight,
        scale: Math.min(DOCK_FONT_SIZE / fontSize, 1),
        cards,
      }
      applied.current = null
      apply(scrollTop.current)
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(panel)
    resizeObserver.observe(block)
    return () => resizeObserver.disconnect()
  }, [panelRef, blockRef, titleRef, apply, layoutKey])

  return apply
}
