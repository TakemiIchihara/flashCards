import type { LanguageOptionsType } from '@/assets/Flashcards/Flashcards.type'

// Each home panel's title and flag colours (bgColor feeds the blob background)
export const LANGUAGE_LIST_CONFIG: Record<
  LanguageOptionsType,
  LanguageListType
> = {
  DE: {
    title: 'German',
    titleColor: '#ffffff',
    bgColor: ['#000000', '#FF0000', '#FFD700'],
  },
  CN: {
    title: 'Chinese',
    titleColor: '#FFFFFF',
    bgColor: ['#DE2910', '#FFDE00'],
  },
  IT: {
    title: 'Italian',
    titleColor: '#FFFFFF',
    bgColor: ['#CD002A', '#F4F9FF', '#008C45'],
  },
  ES: {
    title: 'Spanish',
    titleColor: '#FFFFFF',
    bgColor: ['#AA151B', '#F1BF00', '#AA151B'],
  },
  KR: {
    title: 'Korean',
    titleColor: '#FFFFFF',
    bgColor: ['#CD2E3A', '#0F64CD', '#FFFFFF'],
  },
  noun: {
    title: 'Noun',
    titleColor: '#FFFFFF',
    bgColor: ['#FF0000', '#FFDE00', '#008C45', '#0F64CD'],
  },
}

type LanguageListType = {
  title: string
  titleColor: string
  bgColor: string[]
}

// A plain CSS version of a language's background, shown until the blob background
// is ready (or for good, if WebGL isn't available)
export const fallbackGradient = (lang: LanguageOptionsType) =>
  `linear-gradient(180deg, ${LANGUAGE_LIST_CONFIG[lang].bgColor.join(', ')})`
