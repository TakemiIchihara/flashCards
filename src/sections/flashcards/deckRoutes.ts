import {
  LANGUAGE_OPTIONS,
  type CardKinds,
  type LanguageOptionsType,
} from '@/assets/Flashcards/Flashcards.type'
import {
  CNCharFlashcards,
  NounFlashcards,
  PhraseFlashcards,
  VerbFlashcards,
} from '@/assets/Flashcards/Flashcards.registry'
import type { LazyDeck } from '@/assets/Flashcards/lazyDeck'

// Deck URLs look like /flashcards/:lang/:kind/:category, e.g. /flashcards/DE/verb/humanAction.
// Noun decks show every language at once, so their lang segment is "all".
const langSegment = (lang: LanguageOptionsType) =>
  lang === 'noun' ? 'all' : lang

export const deckPath = (
  lang: LanguageOptionsType,
  kind: CardKinds,
  category: string
) => `/flashcards/${langSegment(lang)}/${kind}/${category}`

// Home page scrolled to one language's panel, e.g. /?lang=DE
export const homePath = (lang: LanguageOptionsType) => `/?lang=${lang}`

// Reads ?lang= from the home URL; null when missing or not a real option
export const parseHomeLang = (param: string | null) =>
  LANGUAGE_OPTIONS.find((lang) => lang === param) ?? null

// The language of the deck a path points at (e.g. /flashcards/DE/verb/x -> 'DE'),
// so the logo can lead back to that language's panel; null when not on a deck
export const langFromDeckPath = (pathname: string) => {
  const segment = pathname.match(/^\/flashcards\/([^/]+)\//)?.[1]
  return parseHomeLang(segment === 'all' ? 'noun' : (segment ?? null))
}

// Verb and phrase decks are studied one language at a time; 'noun' is its own all-languages deck
const STUDY_LANGUAGES = LANGUAGE_OPTIONS.filter((lang) => lang !== 'noun')

// Where each kind of deck lives, and which languages it can be opened in
const DECKS: Record<
  CardKinds,
  {
    registry: Record<string, LazyDeck<CardKinds>>
    langs: readonly LanguageOptionsType[]
  }
> = {
  verb: { registry: VerbFlashcards, langs: STUDY_LANGUAGES },
  phrase: { registry: PhraseFlashcards, langs: STUDY_LANGUAGES },
  noun: { registry: NounFlashcards, langs: ['noun'] },
  char: { registry: CNCharFlashcards, langs: ['CN'] },
}

// Looks up the deck for a URL's params; null when the combination doesn't exist
export const findDeck = (
  langParam?: string,
  kindParam?: string,
  categoryParam?: string
) => {
  if (!kindParam || !categoryParam || !Object.hasOwn(DECKS, kindParam))
    return null
  const { registry, langs } = DECKS[kindParam as CardKinds]

  const lang = langs.find((l) => langSegment(l) === langParam)
  if (!lang || !Object.hasOwn(registry, categoryParam)) return null

  return {
    lang,
    deck: registry[categoryParam],
    path: deckPath(lang, kindParam as CardKinds, categoryParam),
  }
}

// Old links looked like /flashcards-DE/verb/humanAction or /flashcards-noun/dates.
// Returns the new URL for one of those, so bookmarks keep working.
export const redirectFromOldPath = (pathname: string) => {
  const match = pathname.match(/^\/flashcards-([^/]+)\/(.+)$/)
  if (!match) return null
  const [, lang, rest] = match
  return lang === 'noun'
    ? `/flashcards/all/noun/${rest}`
    : `/flashcards/${lang}/${rest}`
}

// Every deck that can be studied in a language, with its kind (the Archive
// loads these to find the cards it lists)
export const decksForLang = (lang: LanguageOptionsType) =>
  (Object.keys(DECKS) as CardKinds[]).flatMap((kind) =>
    DECKS[kind].langs.includes(lang)
      ? Object.values(DECKS[kind].registry).map((deck) => ({ kind, deck }))
      : []
  )
