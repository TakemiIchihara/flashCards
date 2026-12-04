// The decks listed here appear on the menu. Each deck's cards are only downloaded when its page opens.
import { lazyDeck } from '../../lazyDeck'

export const greetings = lazyDeck('Greetings & farewells', () =>
  import('./greetings').then((m) => m.greetings)
)
export const travel = lazyDeck('Getting around & ordering', () =>
  import('./travel').then((m) => m.travel)
)
export const courtesy = lazyDeck('Thanks, apologies & wishes', () =>
  import('./courtesy').then((m) => m.courtesy)
)
export const introductions = lazyDeck('Introductions & communication', () =>
  import('./introduction').then((m) => m.introductions)
)
