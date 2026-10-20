// when you want to create a type using the content of an array, define the array first and turn it into a type
const LANGUAGE_LIST = ['DE', 'CN', 'IT', 'UA', 'KR', 'JP'] as const
type AnyLanguage = (typeof LANGUAGE_LIST)[number]

export type LanguageCodesType = Exclude<AnyLanguage, 'UA'>
export const LANGUAGE_CODES = LANGUAGE_LIST.filter(
  (lang): lang is LanguageCodesType => lang !== 'UA'
)

export type LanguageOptionsType = 'noun' | Exclude<LanguageCodesType, 'JP'>
export const LANGUAGE_OPTIONS: LanguageOptionsType[] = [
  'noun',
  ...LANGUAGE_CODES.filter((lang) => lang !== 'JP'),
]

type MasteryLevel = 1 | 2 | 3 | 4 | 5

/* ----------  the constructor  ---------- */
type CardBase<TTail> = {
  id: string
  word: string
  head?: string
  tail: TTail
  // options?: TOptions
  masteryLevel?: MasteryLevel
}
// TOptions = { tag: string }

/* ----------  tails ----------*/
type usedNewWordsProps = {
  word: string
  meaning: string
}

// ---------- phrase ----------
export type PhraseTail = {
  translation: Partial<Record<LanguageCodesType, string>>
  pronunciation: Partial<Record<LanguageCodesType, string>>
  usedNewWords: {
    word: string
    meaning: {
      lang: Partial<LanguageCodesType>
      text: string
      pronunciation?: string
    }[]
  }[]
}

// ---------- verb ----------
export type VerbTail = {
  translation: Partial<Record<AnyLanguage, string>>
  pronunciation: Partial<Record<AnyLanguage, string>>
  examples: Partial<Record<AnyLanguage, WordExample[]>>
}
export type WordExample = {
  exPhrase: string
  romanized?: string
  translation: string
  usedNewWords: usedNewWordsProps[]
}

// ---------- noun ----------
const ART = {
  DE: { m: 'der', f: 'die', n: 'das' },
  IT: { m: 'il', f: 'la' },
} as const

type ArtLang = keyof typeof ART

type Gender = {
  [L in ArtLang]: keyof (typeof ART)[L]
}

export type NounTail = {
  translation: { DE: string; CN: string; IT: string; KR: string; JP: string }
  pronunciation?: Partial<Record<LanguageCodesType, string>>
  gender?: Gender
  plural?: Partial<Record<ArtLang, string>>
}

// ---------- char ----------
export type CharTail = {
  romanization: string[]
  examples: {
    word: string
    romanized: string
    meaning: string
  }[]
}

/* ----------  mapping out the tail config ----------*/
type TailMap = {
  phrase: PhraseTail
  verb: VerbTail
  noun: NounTail
  char: CharTail
}

export type CardKinds = keyof TailMap

export type CardOf<K extends CardKinds> = CardBase<TailMap[K]>

// type WithoutId<T extends WordCardProps | A = Omit<T, 'id'>
export type FlashcardsType<K extends CardKinds = 'verb'> = {
  name: string
  id: string
  kind: CardKinds
  cards: CardOf<K>[]
}
