import type { LanguageCodesType } from '@/assets/Flashcards/Flashcards.type'
import { LANGUAGE_LIST_CONFIG } from '@/sections/home/languageConfig'
import type { CSSProperties } from 'react'

const flagGradient = (lang: LanguageCodesType) => {
  const colors =
    lang === 'JP' ? ['#BC002D', '#BC002D'] : LANGUAGE_LIST_CONFIG[lang].bgColor
  return `linear-gradient(90deg, ${colors.join(', ')})`
}

// A fully rounded outline in the language's flag colours, drawn as a gradient
// border around a white fill.
export const NEW_WORD_PILL_CLASS =
  'inline-flex items-baseline gap-1 rounded-full border-2 border-transparent px-2 py-px'

export const newWordPillStyle = (lang: LanguageCodesType): CSSProperties => ({
  background: `linear-gradient(#fff, #fff) padding-box, ${flagGradient(lang)} border-box`,
})
