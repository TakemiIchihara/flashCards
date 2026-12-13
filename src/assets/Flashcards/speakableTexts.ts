// Collects every piece of text a speak button can send to /api/tts, per language.
// scripts/build-tts-allowlist.mjs turns this into the server's allow-list, so the
// TTS function refuses any text that isn't on a card.
//
// Keep this in step with the speak() calls in sections/flashcards/tailLayout:
// if a speak button starts reading a new field, add that field here too.
import {
  CNCharFlashcards,
  NounFlashcards,
  PhraseFlashcards,
  VerbFlashcards,
} from './Flashcards.registry'
import { LANGUAGE_CODES, type LanguageCodesType } from './Flashcards.type'

export const collectSpeakableTexts = async () => {
  const texts = Object.fromEntries(
    LANGUAGE_CODES.map((lang) => [lang, new Set<string>()])
  ) as Record<LanguageCodesType, Set<string>>
  const add = (lang: LanguageCodesType, text: string | undefined) => {
    if (text) texts[lang].add(text)
  }

  // TailLayout.Word: the translation, each example sentence, and each new word in it
  for (const deck of Object.values(VerbFlashcards)) {
    for (const { tail } of (await deck.load()).cards) {
      for (const lang of LANGUAGE_CODES) {
        add(lang, tail.translation[lang])
        tail.examples[lang]?.forEach((ex) => {
          add(lang, ex.exPhrase)
          ex.usedNewWords.forEach((word) => add(lang, word.word))
        })
      }
    }
  }

  // TailLayout.Phrase: the translation, and each new word's meaning in that language
  for (const deck of Object.values(PhraseFlashcards)) {
    for (const { tail } of (await deck.load()).cards) {
      for (const lang of LANGUAGE_CODES) add(lang, tail.translation[lang])
      for (const word of tail.usedNewWords)
        for (const meaning of word.meaning) add(meaning.lang, meaning.text)
    }
  }

  // TailLayout.Noun: the translation in each language
  for (const deck of Object.values(NounFlashcards)) {
    for (const { tail } of (await deck.load()).cards) {
      for (const lang of LANGUAGE_CODES) add(lang, tail.translation[lang])
    }
  }

  // TailLayout.Char: each romanization and each example word, read in Chinese
  for (const deck of Object.values(CNCharFlashcards)) {
    for (const { tail } of (await deck.load()).cards) {
      tail.romanization.forEach((r) => add('CN', r))
      tail.examples.forEach((ex) => add('CN', ex.word))
    }
  }

  // sorted so the generated file only changes when the cards do
  return Object.fromEntries(
    LANGUAGE_CODES.map((lang) => [lang, [...texts[lang]].sort()])
  ) as Record<LanguageCodesType, string[]>
}
