// The decks listed here appear on the menu. Each deck's cards are only downloaded when its page opens.
import { lazyDeck } from '../../../lazyDeck'

export const bodyMovements = lazyDeck('body movement', () =>
  import('./bodyMovements').then((m) => m.bodyMovements)
)
export const humanAction = lazyDeck('human action', () =>
  import('./humanAction').then((m) => m.humanAction)
)
export const dailyRoutine = lazyDeck('daily routine', () =>
  import('./dailyRoutine').then((m) => m.dailyRoutine)
)
export const communication = lazyDeck('communication', () =>
  import('./communication').then((m) => m.communication)
)
export const outAndAbout = lazyDeck('out and about', () =>
  import('./outAndAbout').then((m) => m.outAndAbout)
)
