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
export const reactions = lazyDeck('Reactions & opinions', () =>
  import('./reactions').then((m) => m.reactions)
)
export const feelings = lazyDeck('Feelings & how you are', () =>
  import('./feelings').then((m) => m.feelings)
)
export const plans = lazyDeck('Time & making plans', () =>
  import('./plans').then((m) => m.plans)
)
export const shopping = lazyDeck('Shopping & paying', () =>
  import('./shopping').then((m) => m.shopping)
)
export const eating = lazyDeck('Eating & drinking', () =>
  import('./eating').then((m) => m.eating)
)
