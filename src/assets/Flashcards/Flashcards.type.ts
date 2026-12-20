// when you want to create a type using the content of an array, define the array first and turn it into a type
export const LANGUAGE_CODES = ['DE', 'CN', 'IT', 'ES', 'KR', 'JP'] as const
export type LanguageCodesType = (typeof LANGUAGE_CODES)[number]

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
// a new word used in an example sentence, with its meaning
type UsedNewWord = {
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
      lang: LanguageCodesType
      text: string
      pronunciation?: string
    }[]
  }[]
}

// ---------- verb ----------
export type VerbTail = {
  translation: Partial<Record<LanguageCodesType, string>>
  pronunciation: Partial<Record<LanguageCodesType, string>>
  examples: Partial<Record<LanguageCodesType, WordExample[]>>
}
export type WordExample = {
  exPhrase: string
  romanized?: string
  translation: string
  usedNewWords: UsedNewWord[]
}

// ---------- noun ----------
const ART = {
  DE: { m: 'der', f: 'die', n: 'das' },
  IT: { m: 'il', f: 'la' },
  ES: { m: 'el', f: 'la' },
} as const

type ArtLang = keyof typeof ART

type Gender = {
  [L in ArtLang]: keyof (typeof ART)[L]
}

export type NounTail = {
  translation: Record<LanguageCodesType, string>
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
  id: string
  kind: K
  cards: CardOf<K>[]
}
