import type { CardKinds, FlashcardsType } from './Flashcards.type'

// A deck the menu can list by name without downloading its cards.
// The cards are fetched the first time load() is called, then reused.
export type LazyDeck<K extends CardKinds> = {
  name: string
  load: () => Promise<FlashcardsType<K>>
}

export const lazyDeck = <K extends CardKinds>(
  name: string,
  importer: () => Promise<FlashcardsType<K>>
): LazyDeck<K> => {
  let promise: Promise<FlashcardsType<K>> | undefined
  return {
    name,
    load: () =>
      (promise ??= importer().catch((err) => {
        promise = undefined // let the next visit try again, e.g. after a network blip
        throw err
      })),
  }
}
