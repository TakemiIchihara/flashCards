import { useEffect, useRef, useState, type ReactNode } from 'react'

// A card's examples, one at a time: each fills the list's height. A drag or the
// wheel glides to the next one (useSwipeableCard handles [data-scroll]). Dots on
// the right show how many there are and which one is showing.
// onShow: called with an example's index when scrolling brings it on screen
export const ExamplePages = ({
  pages,
  onShow,
}: {
  pages: ReactNode[]
  onShow?: (index: number) => void
}) => {
  const listRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const currentRef = useRef(0)
  const onShowRef = useRef(onShow)
  useEffect(() => {
    onShowRef.current = onShow
  }, [onShow])

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const onScroll = () => {
      const children = [...list.children] as HTMLElement[]
      let best = 0
      children.forEach((page, i) => {
        if (
          Math.abs(page.offsetTop - list.scrollTop) <
          Math.abs(children[best].offsetTop - list.scrollTop)
        )
          best = i
      })
      setCurrent(best)
      if (best !== currentRef.current) {
        currentRef.current = best
        onShowRef.current?.(best)
      }
    }
    list.addEventListener('scroll', onScroll, { passive: true })
    return () => list.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="relative row-start-2 min-h-0" data-container>
      {/* relative: the pages' offsetTop is their scroll position */}
      <div
        ref={listRef}
        className="relative h-full overflow-hidden pr-4"
        data-scroll
      >
        {pages.map((page, i) => (
          <div key={i} className="flex min-h-full flex-col justify-center">
            {page}
          </div>
        ))}
      </div>

      {pages.length > 1 && (
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-0 flex -translate-y-1/2 flex-col gap-1.5"
        >
          {pages.map((_, i) => (
            <span
              key={i}
              className={`size-1.5 rounded-full transition-colors duration-300 ${
                i === current ? 'bg-amber-950' : 'bg-amber-950/20'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
