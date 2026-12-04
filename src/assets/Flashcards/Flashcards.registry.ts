import * as phraseCardSets from './cardsets/phrases/index'
import * as verbCardSets from './cardsets/words/verbs/index'
import * as nounCardSets from './cardsets/words/nouns/index'
import * as cnCharCardSets from './cardsets/chars/CN/index'

export const PhraseFlashcards = { ...phraseCardSets } as const
export type PhraseCategories = keyof typeof PhraseFlashcards

export const VerbFlashcards = { ...verbCardSets } as const
export type VerbCategories = keyof typeof VerbFlashcards

export const NounFlashcards = { ...nounCardSets } as const
export type NounCategories = keyof typeof NounFlashcards

export const CNCharFlashcards = { ...cnCharCardSets } as const
export type CNCharCategories = keyof typeof CNCharFlashcards
