import type { LanguageCodesType } from '@/assets/Flashcards/Flashcards.type'
import type { Speech } from '@/utils/speak'
import type { KindAndCard } from './Flashcards.layout'

// Noun cards don't show (or speak) Japanese
export const NOUN_HIDDEN_LANGUAGE = 'JP'

// What the card says aloud the first time it's flipped: the same words its
// speak buttons read, in each target language
export const firstFlipSpeech = (
  card: KindAndCard,
  langs: LanguageCodesType[]
): Speech[] => {
  const speech = (() => {
    switch (card.flashcardKind) {
      case 'noun':
        return langs
          .filter((lang) => lang !== NOUN_HIDDEN_LANGUAGE)
          .map((lang) => ({
            text: card.flashcard.tail.translation[lang],
            lang,
          }))
      case 'verb':
      case 'phrase':
        return langs.map((lang) => ({
          text: card.flashcard.tail.translation[lang],
          lang,
        }))
      case 'char':
        return card.flashcard.tail.romanization.map((text) => ({
          text,
          lang: langs[0],
        }))
    }
  })()
  return speech.filter((item): item is Speech => Boolean(item.text))
}

// A card's example sentences (or, on Hanzi cards, example words) in lang, in the
// order its back shows them, read at the slower speed. Nouns and phrases have none.
export const exampleSpeech = (
  card: KindAndCard,
  lang: LanguageCodesType
): Speech[] => {
  const texts = (() => {
    switch (card.flashcardKind) {
      case 'verb':
        return (card.flashcard.tail.examples[lang] ?? []).map(
          (ex) => ex.exPhrase
        )
      case 'char':
        return card.flashcard.tail.examples.map((ex) => ex.word)
      default:
        return []
    }
  })()
  return texts.map((text) => ({ text, lang, speed: 'normal' as const }))
}
