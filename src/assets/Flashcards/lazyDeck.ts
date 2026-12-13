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
    load: () => {
      if (promise) return promise
      const loading = importer().catch((err) => {
        promise = undefined // let the next visit try again, e.g. after a network blip
        throw err
      })
      // Once loaded, mark the promise the way React's use() checks for, so a deck
      // that was loaded ahead (while its home card animates open) renders straight
      // away instead of suspending for a moment and flashing the loading screen
      loading.then(
        (deck) => Object.assign(loading, { status: 'fulfilled', value: deck }),
        () => {}
      )
      promise = loading
      return loading
    },
  }
}
