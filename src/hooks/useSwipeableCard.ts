import { useRef, useState } from 'react'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Draggable } from 'gsap/Draggable'
import { createTailAnimationWord } from '@/sections/flashcards/tailLayout/tailLayoutAnimation'
import type { CardKinds } from '@/assets/Flashcards/Flashcards.type'

gsap.registerPlugin(useGSAP, Draggable)

export type MLChange = 'up' | 'same' | 'down'

const SWIP_THLESHOLD_X = 120
const SWIP_THLESHOLD_Y = 100

export const useSwipeableCard = ({
  isFront,
  onResolve,
  flashcardKind,
}: {
  isFront: boolean
  onResolve: (change: MLChange) => void // ML as in Mastery Level
  flashcardKind: CardKinds
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const tailRef = useRef<HTMLDivElement>(null)
  const draggableRef = useRef<Draggable | null>(null)
  const onResolveRef = useRef(onResolve)
  const hasAnimated = useRef(false)
  const [isFlipped, setIsFlipped] = useState<boolean>(false)

  useGSAP(() => {
    onResolveRef.current = onResolve
  }, [onResolve])

  const { contextSafe } = useGSAP(() => {
    // Draggable.create returns an array of Draggable instances, and the square brackets deconstruct to pull the first element.
    // To do this without deconstruction, it would be another line with const instance = AllInstances[0]
    const [instance] = Draggable.create(cardRef.current, {
      type: 'x,y',
      onDrag: function () {
        const tilt = gsap.utils.clamp(-10, 10, this.x * 0.05)
        gsap.set(cardRef.current, { rotate: tilt })
      },
      onDragEnd: function () {
        if (this.x > SWIP_THLESHOLD_X) return resolveSwipe('up', 'right')
        if (this.x < -SWIP_THLESHOLD_X) return resolveSwipe('same', 'left')
        if (this.y > SWIP_THLESHOLD_Y) return resolveSwipe('down', 'down')
        gsap.to(cardRef.current, {
          x: 0,
          y: 0,
          rotate: 0,
          duration: 0.3,
          ease: 'power2.out',
        })
      },
    })
    instance.disable()
    draggableRef.current = instance
  }, [])

  useGSAP(() => {
    gsap.set(containerRef.current, { zIndex: isFront ? 100 : 0 })

    if (!isFront) {
      gsap.set(containerRef.current, { scale: 0.85 })
      draggableRef.current?.disable()
    } else {
      gsap.to(containerRef.current, {
        scale: 1,
        duration: 0.4,
        ease: 'power2.inOut',
      })
    }
  }, [isFront])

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
