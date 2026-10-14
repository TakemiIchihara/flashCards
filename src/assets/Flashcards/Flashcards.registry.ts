import * as CardSets from './cardsets/words/verbs/index'
import * as nounCardSets from './cardsets/words/nouns/index'

export const VerbFlashcards = { ...CardSets } as const
export type VerbCategories = keyof typeof VerbFlashcards

export const NounFlashcards = { ...nounCardSets } as const
export type NounCategories = keyof typeof NounFlashcards
