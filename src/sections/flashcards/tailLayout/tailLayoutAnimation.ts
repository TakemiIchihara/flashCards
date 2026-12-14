import { gsap, Flip } from '@/lib/gsap'

// The word starts big in the middle of the card, then moves into place
const START_FONT_SIZE = 48 // px
const START_SIDE_MARGIN = 20 // px kept clear on each side at the start

export const createTailAnimationWord = (component: HTMLDivElement) => {
  if (!component) return

  const q = gsap.utils.selector(component)
  const [box, secondary] = q<HTMLDivElement>('[data-container]')
  const title = q<HTMLElement>('h2')[0]

  // start state
  gsap.set([box, secondary], { autoAlpha: 0 })
  gsap.set(box, { flexDirection: 'column' })
  // The word stays on one line for the whole animation: letting it wrap while
  // its size and box change made it re-wrap mid-move (and run into the button).
  // A word too wide for the card at the starting size starts smaller instead.
  gsap.set(title, { fontSize: START_FONT_SIZE, whiteSpace: 'nowrap' })
  const room = component.clientWidth - START_SIDE_MARGIN * 2
  const wordWidth = Math.max(title.scrollWidth, title.offsetWidth)
  if (wordWidth > room)
    gsap.set(title, { fontSize: (START_FONT_SIZE * room) / wordWidth })

  const x = component.clientWidth / 2 - (box.offsetLeft + box.offsetWidth / 2)
  const y = component.clientHeight / 2 - (box.offsetTop + box.offsetHeight / 2)
  gsap.set(box, { x, y })

  const tl = gsap.timeline()

  tl.to(box, { autoAlpha: 1, duration: 0.6 }).add(() => {
    // extract both box and its children elements to make it a fluid transition
    const targets = [box, ...box.querySelectorAll<HTMLElement>('[data-flip]')]
    const state = Flip.getState(targets, { props: 'fontSize' })

    // the end state is measured with normal wrapping, so a word that really
    // needs two lines still gets them once it has landed
    gsap.set(box, { clearProps: 'transform,flexDirection' })
    gsap.set(title, { clearProps: 'fontSize,whiteSpace' })

    Flip.from(state, {
      duration: 1.4,
      ease: 'power2.inOut',
      props: 'fontSize',
      absolute: true,
      nested: true,
      scale: false,
      onComplete: () => {
        gsap.set(title, { clearProps: 'whiteSpace' })
        // gsap.set(box, { clearProps: 'position,top,left' })
        gsap.to(secondary, { autoAlpha: 1, duration: 0.6 })
      },
    })
    // ...but while moving, it stays on one line
    gsap.set(title, { whiteSpace: 'nowrap' })
  }, '+=0.6')

  return tl
}
