import { useRef, useState } from 'react'

import { Draggable, gsap, useGSAP } from '@/lib/gsap'
import { createTailAnimationWord } from '@/sections/flashcards/tailLayout/tailLayoutAnimation'
import type { CardKinds } from '@/assets/Flashcards/Flashcards.type'

export type MLChange = 'up' | 'same' | 'down'

const SWIPE_THRESHOLD_X = 120
const SWIPE_THRESHOLD_Y = 100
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
            return
          }
        }
        const tilt = gsap.utils.clamp(-10, 10, this.x * 0.05)
        gsap.set(card, { rotate: tilt })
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

  return { containerRef, cardRef, tailRef, isFlipped, handleFlip }
}
