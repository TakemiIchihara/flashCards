import { useRef, useState } from 'react'

import { Draggable, gsap, useGSAP } from '@/lib/gsap'
import { createTailAnimationWord } from '@/sections/flashcards/tailLayout/tailLayoutAnimation'
import type { CardKinds } from '@/assets/Flashcards/Flashcards.type'

export type MLChange = 'up' | 'same' | 'down'

const SWIPE_THRESHOLD_X = 120
const SWIPE_THRESHOLD_Y = 100
// The labels above the card ([data-badge="up|same|down"]) that say what a swipe
// will do. As the card is dragged one way, that label slides in from the same
// side toward the centre and grows, reaching full size where the swipe counts.
const BADGE_TRAVEL = 0.6 // of the card's width, where a label starts from
const BADGE_MIN_SCALE = 0.5
// how softly a label trails the drag (s), and how long its pop at the end lasts
const BADGE_FOLLOW = 0.25
const BADGE_POP = 0.9

// One random phrase for a swipe left (stays at the same level)
export const KEEP_PHRASES = [
  'Keep Going',
  'Keep it Up!',
  'Abs Slaying',
  'Nice and Steady',
  'One More Time',
]

// How far (px) a drag on an example list has to go to move to the next example
const PAGE_SWIPE = 40
// After a wheel step, ignore the rest of that wheel/trackpad gesture for this long (ms)
const WHEEL_STEP_PAUSE = 500

// An example list ([data-scroll]) shows one example ("page") at a time.
// Its children are the pages; it's position: relative, so their offsetTop is
// their scroll position.
const pagesOf = (list: HTMLElement) => [...list.children] as HTMLElement[]

const nearestPage = (list: HTMLElement, scrollTop: number) => {
  let best = 0
  pagesOf(list).forEach((page, i, pages) => {
    if (
      Math.abs(page.offsetTop - scrollTop) <
      Math.abs(pages[best].offsetTop - scrollTop)
    )
      best = i
  })
  return best
}

// Glides the list to a page (clamped to the first/last one)
const scrollToPage = (list: HTMLElement, index: number) => {
  const pages = pagesOf(list)
  const page = pages[gsap.utils.clamp(0, pages.length - 1, index)]
  if (!page) return
  gsap.to(list, {
    scrollTop: Math.min(page.offsetTop, list.scrollHeight - list.clientHeight),
    duration: 0.5,
    ease: 'power3.out',
    overwrite: true,
  })
}

export const useSwipeableCard = ({
  isFront,
  returning = false,
  onResolve,
  flashcardKind,
}: {
  isFront: boolean
  // brought back by "See Previous Card": glides back in from the left on mount
  returning?: boolean
  onResolve: (change: MLChange) => void // ML as in Mastery Level
  flashcardKind: CardKinds
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const tailRef = useRef<HTMLDivElement>(null)
  const badgesRef = useRef<HTMLDivElement>(null)
  const draggableRef = useRef<Draggable | null>(null)
  // always call the latest onResolve, without re-creating the Draggable when it changes
  const onResolveRef = useRef(onResolve)
  onResolveRef.current = onResolve
  const hasAnimated = useRef(false)
  const [isFlipped, setIsFlipped] = useState<boolean>(false)

  const { contextSafe } = useGSAP(() => {
    // Draggable.create returns an array of Draggable instances, and the square brackets deconstruct to pull the first element.
    // To do this without deconstruction, it would be another line with const instance = AllInstances[0]
    const card = cardRef.current!
    // A drag that starts on an example list ([data-scroll]) and goes mostly
    // up/down scrolls the list instead of moving the card; sideways still swipes
    // the card. Decided on the drag's first move.
    const badge = (name: MLChange) =>
      badgesRef.current?.querySelector<HTMLElement>(`[data-badge="${name}"]`)
    const allBadges = () => [badge('up'), badge('same'), badge('down')]
    gsap.set(allBadges(), { xPercent: -50, opacity: 0 })

    // Places the labels for a drag of (x, y): only the way the card is mostly
    // going shows, by how close that is to counting as a swipe (0..1)
    const showBadges = (x: number, y: number) => {
      const width = containerRef.current?.offsetWidth ?? 300
      const right = gsap.utils.clamp(0, 1, x / SWIPE_THRESHOLD_X)
      const left = gsap.utils.clamp(0, 1, -x / SWIPE_THRESHOLD_X)
      const down = gsap.utils.clamp(0, 1, y / SWIPE_THRESHOLD_Y)
      const strongest = Math.max(right, left, down)
      const only = (p: number) => (p === strongest ? p : 0)
      const place = (
        el: HTMLElement | null | undefined,
        p: number,
        from: { x?: number; y?: number }
      ) => {
        if (!el) return
        gsap.to(el, {
          duration: BADGE_FOLLOW,
          ease: 'power2.out',
          overwrite: true,
          x: (from.x ?? 0) * (1 - p),
          y: (from.y ?? 0) * (1 - p),
          scale: BADGE_MIN_SCALE + (1 - BADGE_MIN_SCALE) * p,
          opacity: Math.min(1, p * 1.5),
        })
      }
      place(badge('up'), only(right), { x: width * BADGE_TRAVEL })
      place(badge('same'), only(left), { x: -width * BADGE_TRAVEL })
      place(badge('down'), only(down), { y: -40 })
    }
    const hideBadges = () =>
      gsap.to(allBadges(), {
        opacity: 0,
        scale: BADGE_MIN_SCALE,
        duration: 0.25,
        ease: 'power2.out',
      })

    let listDrag: {
      list: HTMLElement
      startTop: number
      startX: number
      startY: number
      mode: 'undecided' | 'scroll' | 'card'
    } | null = null

    const [instance] = Draggable.create(card, {
      type: 'x,y',
      // words on the back are buttons: a press on one can still start a swipe,
      // and a plain tap still reads it (Draggable drops the click after a drag)
      dragClickables: true,
      onPress: function (event: PointerEvent) {
        // a new encouragement for each swipe left
        const keep = badge('same')
        if (keep)
          keep.textContent =
            KEEP_PHRASES[Math.floor(Math.random() * KEEP_PHRASES.length)]
        const list = (event.target as Element | null)?.closest<HTMLElement>(
          '[data-scroll]'
        )
        listDrag =
          list && list.scrollHeight > list.clientHeight + 1
            ? {
                list,
                startTop: list.scrollTop,
                startX: this.pointerX,
                startY: this.pointerY,
                mode: 'undecided',
              }
            : null
      },
      onDrag: function () {
        if (listDrag) {
          if (listDrag.mode === 'undecided') {
            const dx = Math.abs(this.pointerX - listDrag.startX)
            const dy = Math.abs(this.pointerY - listDrag.startY)
            listDrag.mode = dy > dx ? 'scroll' : 'card'
          }
          if (listDrag.mode === 'scroll') {
            gsap.killTweensOf(listDrag.list)
            listDrag.list.scrollTop =
              listDrag.startTop - (this.pointerY - listDrag.startY)
            gsap.set(card, { x: 0, y: 0, rotate: 0 }) // the card stays put
            showBadges(0, 0)
            return
          }
        }
        const tilt = gsap.utils.clamp(-10, 10, this.x * 0.05)
        gsap.set(card, { rotate: tilt })
        showBadges(this.x, this.y)
      },
      onDragEnd: function () {
        const drag = listDrag
        listDrag = null
        if (drag?.mode === 'scroll') {
          gsap.set(card, { x: 0, y: 0, rotate: 0 })
          this.update()
          const moved = this.pointerY - drag.startY
          const from = nearestPage(drag.list, drag.startTop)
          const step = moved < -PAGE_SWIPE ? 1 : moved > PAGE_SWIPE ? -1 : 0
          return scrollToPage(drag.list, from + step)
        }
        if (this.x > SWIPE_THRESHOLD_X) return resolveSwipe('up', 'right')
        if (this.x < -SWIPE_THRESHOLD_X) return resolveSwipe('same', 'left')
        if (this.y > SWIPE_THRESHOLD_Y) return resolveSwipe('down', 'down')
        hideBadges()
        gsap.to(card, {
          x: 0,
          y: 0,
          rotate: 0,
          duration: 0.3,
          ease: 'power2.out',
        })
      },
    })

    // Mouse wheel / trackpad over an example list: one example per gesture
    let wheelLockedUntil = 0
    const onWheel = (event: WheelEvent) => {
      const list = (event.target as Element | null)?.closest<HTMLElement>(
        '[data-scroll]'
      )
      if (!list || list.scrollHeight <= list.clientHeight + 1) return
      event.preventDefault()
      if (Math.abs(event.deltaY) < 4 || performance.now() < wheelLockedUntil)
        return
      wheelLockedUntil = performance.now() + WHEEL_STEP_PAUSE
      const from = nearestPage(list, list.scrollTop)
      scrollToPage(list, from + Math.sign(event.deltaY))
    }
    card.addEventListener('wheel', onWheel, { passive: false })
    instance.disable()
    draggableRef.current = instance
    return () => card.removeEventListener('wheel', onWheel)
  }, [])

  useGSAP(() => {
    gsap.set(containerRef.current, { zIndex: isFront ? 100 : 0 })

    if (!isFront) {
      gsap.set(containerRef.current, { scale: 0.85 })
      draggableRef.current?.disable()
      // moved back behind another card: wait there front side up, unmoved
      gsap.set(cardRef.current, { x: 0, y: 0, rotate: 0, rotationY: 0 })
      setIsFlipped(false)
    } else {
      gsap.to(containerRef.current, {
        scale: 1,
        duration: 0.4,
        ease: 'power2.inOut',
      })
    }
  }, [isFront])

  // the reverse of a swipe to the left
  useGSAP(() => {
    if (returning)
      gsap.from(cardRef.current, {
        x: -500,
        rotate: -15,
        duration: 0.4,
        ease: 'power2.out',
      })
    // only on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const resolveSwipe = contextSafe(
    (levelChange: MLChange, dir: 'right' | 'left' | 'down') => {
      const flyTo = {
        right: { x: 500, rotate: '15deg' },
        left: { x: -500, rotate: '-15deg' },
        down: { y: 500 },
      }[dir] // instead of writing another line with flyTo[dir] to look up the items of a matched key, this can be achieved with one line
      gsap.to(cardRef.current, {
        ...flyTo,
        duration: 0.4,
        ease: 'power1.out',
        onComplete: () => onResolveRef.current(levelChange),
      })
      // the label that came in pops away slowly. The card (and the label with
      // it) is gone once it has flown off, so the pop plays on a copy left on
      // the page where the label was.
      const shown = badgesRef.current?.querySelector<HTMLElement>(
        `[data-badge="${levelChange}"]`
      )
      if (shown && +getComputedStyle(shown).opacity > 0) {
        const box = shown.getBoundingClientRect()
        const copy = shown.cloneNode(true) as HTMLElement
        gsap.killTweensOf(shown)
        gsap.set(shown, { opacity: 0 })
        Object.assign(copy.style, {
          position: 'fixed',
          left: `${box.left}px`,
          top: `${box.top}px`,
          bottom: 'auto',
          margin: '0',
          zIndex: '200',
          pointerEvents: 'none',
          fontSize: getComputedStyle(shown).fontSize,
          fontWeight: getComputedStyle(shown).fontWeight,
          whiteSpace: 'nowrap',
          transform: 'none',
        })
        document.body.append(copy)
        // Started outside this card's animation context (setTimeout): the card
        // unmounts as soon as it has flown off, and its context would undo the
        // pop halfway, leaving the copy stuck on screen. The extra timer removes
        // the copy even if the pop is interrupted some other way.
        setTimeout(() => {
          gsap.set(copy, { transformOrigin: '50% 50%', opacity: 1 })
          gsap
            .timeline({ onComplete: () => copy.remove() })
            // holds a moment, then shrinks away as it fades
            .to(copy, {
              scale: 0.4,
              opacity: 0,
              delay: BADGE_POP * 0.2,
              duration: BADGE_POP * 0.8,
              ease: 'power2.in',
            })
        })
        setTimeout(() => copy.remove(), BADGE_POP * 1000 + 500)
      }
    }
  )

  const handleFlip = contextSafe(() => {
    if (!isFront) return

    const goingToTail = !isFlipped //only animates when flipping to tail

    gsap.to(cardRef.current, {
      rotationY: goingToTail ? 180 : 0,
      duration: 0.5,
      ease: 'power2.out',
      onComplete: () => {
        draggableRef.current?.enable()
      },
    })
    if (
      goingToTail &&
      (flashcardKind === 'verb' || flashcardKind === 'char') &&
      !hasAnimated.current
    ) {
      hasAnimated.current = true
      createTailAnimationWord(tailRef.current!)
    }

    setIsFlipped(!isFlipped)
  })

  return { containerRef, cardRef, tailRef, badgesRef, isFlipped, handleFlip }
}
