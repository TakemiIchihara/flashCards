// The nav bar gets pushed up off the screen by the home screen's title: once the
// shrinking title rises to the bottom of the logo line, the nav moves up with it,
// pixel for pixel, fading out by the time the title settles in the logo's spot.
// Styles are written straight to the element, so it keeps up with every frame.

// the bottom of the logo line: the nav's 24px top padding plus one 28px line
export const NAV_CONTACT_LINE = 52

let nav: HTMLElement | null = null

// NavBar hands over its element here (and null when it unmounts)
export const registerNav = (el: HTMLElement | null) => {
  nav = el
}

// titleTop: where the title's top edge is (px from the top of the screen), or null
// when no title is pushing (any page but home). dockTop: where the title stops.
// animate: ease into place instead of jumping, e.g. after swiping to another panel
export const pushNav = (
  titleTop: number | null,
  dockTop: number,
  animate = false
) => {
  if (!nav) return
  const overlap =
    titleTop === null ? 0 : Math.max(NAV_CONTACT_LINE - titleTop, 0)
  const travel = NAV_CONTACT_LINE - dockTop
  const opacity = Math.max(1 - overlap / travel, 0)
  nav.style.transition = animate
    ? 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 450ms ease-out'
    : ''
  nav.style.transform = overlap ? `translate3d(0, ${-overlap}px, 0)` : ''
  nav.style.opacity = opacity < 1 ? String(opacity) : ''
  // a faded-out link shouldn't catch taps meant for the title or cards
  nav.style.pointerEvents = opacity < 0.2 ? 'none' : ''
}
