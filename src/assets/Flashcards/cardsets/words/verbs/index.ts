// The decks listed here appear on the menu. Each deck's cards are only downloaded when its page opens.
import { lazyDeck } from '../../../lazyDeck'

export const bodyMovements = lazyDeck('body movement', () =>
  import('./bodyMovements').then((m) => m.bodyMovements)
)
export const humanAction = lazyDeck('human action', () =>
  import('./humanAction').then((m) => m.humanAction)
)
