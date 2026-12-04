// The decks listed here appear on the menu. Each deck's cards are only downloaded when its page opens.
import { lazyDeck } from '../../../lazyDeck'

export const cnCharacters1 = lazyDeck('Chinese Character Nouns', () =>
  import('./cnCharacters1').then((m) => m.cnCharacters1)
)
export const cnCharacters2 = lazyDeck('cnCharacters2', () =>
  import('./cnCharacters2').then((m) => m.cnCharacters2)
)
