import { createContext, useContext } from 'react'

export type OpenDeckOptions = {
  // the tapped card on the home screen; its name's letters, marked data-letter,
  // are sunk one after another as it grows
  card: HTMLElement
  // downloads the deck's cards
  load: () => Promise<unknown>
  // the deck page to end up on
  path: string
}

export const DeckTransitionContext = createContext<
  ((options: OpenDeckOptions) => void) | null
>(null)

// Opens a deck from its home card with the full animation: the card pulses while
// the deck loads, its name sinks, the card grows to fill the screen, and the
// deck page appears under it
export const useOpenDeck = () => {
  const openDeck = useContext(DeckTransitionContext)
  if (!openDeck)
    throw new Error('useOpenDeck must be used inside <DeckTransitionProvider>')
  return openDeck
}
