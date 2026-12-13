// The decks listed here appear on the menu. Each deck's cards are only downloaded when its page opens.
import { lazyDeck } from '../../../lazyDeck'

export const dates = lazyDeck('date', () =>
  import('./dates').then((m) => m.dates)
)
export const furniture = lazyDeck('Furniture', () =>
  import('./furniture').then((m) => m.furniture)
)
export const kitchenware = lazyDeck('Kitchenware', () =>
  import('./kitchenware').then((m) => m.kitchenware)
)
export const roomEquipment = lazyDeck('Room equipment', () =>
  import('./roomEquipment').then((m) => m.roomEquipment)
)
export const food = lazyDeck('Food & drinks', () =>
  import('./food').then((m) => m.food)
)
export const family = lazyDeck('Family & people', () =>
  import('./family').then((m) => m.family)
)
export const places = lazyDeck('Places around town', () =>
  import('./places').then((m) => m.places)
)
