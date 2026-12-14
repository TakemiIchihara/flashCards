// The decks listed here appear on the menu. Each deck's cards are only downloaded when its page opens.
// Adjective cards use the verb card layout, so these decks are listed with the verb decks.
import { lazyDeck } from '../../../lazyDeck'

export const howIFeel = lazyDeck('how I feel', () =>
  import('./howIFeel').then((m) => m.howIFeel)
)
export const foodAndTaste = lazyDeck('food & taste', () =>
  import('./foodAndTaste').then((m) => m.foodAndTaste)
)
export const thingsAndPrices = lazyDeck('things & prices', () =>
  import('./thingsAndPrices').then((m) => m.thingsAndPrices)
)
export const placesAndWeather = lazyDeck('places & weather', () =>
  import('./placesAndWeather').then((m) => m.placesAndWeather)
)
export const opinions = lazyDeck('opinions', () =>
  import('./opinions').then((m) => m.opinions)
)
