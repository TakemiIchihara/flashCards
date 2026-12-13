import { gsap, Observer, useGSAP } from '@/lib/gsap'
import { useRef, type ReactNode } from 'react'

const ITEM_HEIGHT = 88
const VISIBLE_COUNT = 5
const OVERSHOOT = 40

type WheelItems = {
  key: string
  content: ReactNode
}

// the whole idea is to move the div that holds all the category Links and change values of element's properties to make it look like wheeling in three dimensions
export const LinkWheel = ({
  items,
  onSelect,
}: {
  items: WheelItems[]
  onSelect?: (key: string) => void
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const draggedRef = useRef(false)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const wheelHeight = ITEM_HEIGHT * VISIBLE_COUNT
  const spacerCount = (VISIBLE_COUNT - 1) / 2

  // Keep the latest onSelect in a ref so a new callback each render doesn't rebuild the Draggable
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect

  useGSAP(() => {
    const wrapper = wrapperRef.current
    const track = trackRef.current
    if (!wrapper || !track) return

    // drag limits for the track: maxY = 0 stops at the first item (it sits in the centre slot),
    // minY stops where the last item is centred
    const minY = -(items.length - 1) * ITEM_HEIGHT
    const maxY = 0

    // define the wheeling efect
    const wheelEffect = () => {
      const y = gsap.getProperty(track, 'y') as number // getting the current y position
      itemRefs.current.forEach((el, i) => {
        if (!el) return
        const itemCenter = y + i * ITEM_HEIGHT + ITEM_HEIGHT / 2 // + ITEM_HEIGHT / 2 is an adjustment to align the element center and y is usually negative so it will negate the amount defined by i * ITEM_HEIGHT to bring the element to the center
        const dist = Math.abs(itemCenter - wheelHeight / 2) // wheelHeight / 2 is the centered position value so this is to calculate how far the element is from the container's center
        const ratio = Math.min(dist / ITEM_HEIGHT, 2) // when it is centered it is 0. The more element is far away from the center, the higher the value it gets except 2 is the maxmum count
        const isSelectable = dist < ITEM_HEIGHT / 2

        // gsap.set applies the values immediately. This runs every frame while dragging,
        // so starting a new tween per item per frame (gsap.to) was wasted work
        gsap.set(el, {
          scale: 1 - ratio * 0.18,
          autoAlpha:
            dist < ITEM_HEIGHT * 2 + ITEM_HEIGHT / 2
              ? Math.max(1 - ratio * 0.4, 0.15)
              : 0,
          // rounded so the browser only re-blurs when the value really changes
          filter: `blur(${Math.round(Math.pow(ratio, 1.5) * 15) / 10}px)`,
          x: ratio * (ratio / 2) * 60,
        })

        el.style.pointerEvents = isSelectable ? 'auto' : 'none'
      })
    }

    const snapY = gsap.utils.snap(ITEM_HEIGHT) // this would snap to the nearest value multiplied by the ITEM_HEIGHT
    // lets the user pull a little past the first/last item while dragging, for a rubber-band feel
    const dragRange = gsap.utils.clamp(minY - OVERSHOOT, maxY + OVERSHOOT)
    const throwRange = gsap.utils.clamp(minY, maxY)

    const select = () => {
      const y = gsap.getProperty(track, 'y') as number
      const index = Math.round(-y / ITEM_HEIGHT)
      const key = items[index]?.key
      if (key) onSelectRef.current?.(key)
    }

    // Observer only reads the gesture and never blocks the browser's own scrolling.
    // (Draggable with type 'y' treats every touch as vertical and calls preventDefault,
    // which stopped horizontal swipes from reaching the language carousel.)
    // lockAxis commits to whichever direction the finger moves first.
    let startTrackY = 0
    const observer = Observer.create({
      target: wrapper,
      type: 'touch,pointer',
      lockAxis: true,
      dragMinimum: 3,
      onPress: () => {
        draggedRef.current = false
        gsap.killTweensOf(track) // catch the wheel if it is still spinning
        startTrackY = gsap.getProperty(track, 'y') as number
      },
      onDrag: (self) => {
        if (self.axis === 'x') return // horizontal: let the page scroll instead
        draggedRef.current = true
        // self.y / self.startY are the pointer's current and starting positions (always set once pressed)
        const moved = (self.y ?? 0) - (self.startY ?? 0)
        gsap.set(track, { y: dragRange(startTrackY + moved) })
        wheelEffect() // this needs to run in order for the visual effect of each element to work
      },
      onDragEnd: (self) => {
        if (self.axis === 'x') return
        const y = gsap.getProperty(track, 'y') as number
        // carry on in the direction of the flick, then land exactly on an item
        const target = snapY(throwRange(y + self.velocityY * 0.25))
        gsap.to(track, {
          y: target,
          duration: 0.5,
          ease: 'power3.out',
          onUpdate: wheelEffect, // keep the visual effect live while it settles
          onComplete: select,
        })
      },
    })

    // a mouse drag that ends over a Link would otherwise open it
    const blockClickAfterDrag = (e: MouseEvent) => {
      if (!draggedRef.current) return
      e.preventDefault()
      e.stopPropagation()
      draggedRef.current = false
    }
    wrapper.addEventListener('click', blockClickAfterDrag, true)

    wheelEffect()

    return () => {
      observer.kill()
      wrapper.removeEventListener('click', blockClickAfterDrag, true)
    }
  }, [items, wheelHeight])

  return (
    <div
      ref={wrapperRef}
      className="relative w-full overflow-hidden"
      // horizontal swipes are left to the browser (the language carousel), vertical ones spin the wheel
      style={{ height: wheelHeight, touchAction: 'pan-x' }}
    >
      <div ref={trackRef} className="relative" style={{ cursor: 'grab' }}>
        {/* using Array.from to select the wanted amount */}
        {Array.from({ length: spacerCount }).map((_, i) => (
          <div key={`spacer-top-${i}`} style={{ height: ITEM_HEIGHT }} />
        ))}
        {items.map((item, i) => (
          <div
            key={item.key}
            ref={(el) => {
              itemRefs.current[i + spacerCount] = el
            }}
            className="flex items-center justify-end"
            style={{
              height: ITEM_HEIGHT,
              willChange: 'transform, filter, opacity',
              transformOrigin: 'right center',
            }}
          >
            {item.content}
          </div>
        ))}
        {Array.from({ length: spacerCount }).map((_, i) => (
          <div key={`spacer-bottom-${i}`} style={{ height: ITEM_HEIGHT }} />
        ))}
      </div>
    </div>
  )
}
