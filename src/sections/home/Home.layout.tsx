import {
  VerbFlashcards,
  NounFlashcards,
  type VerbCategories,
  type NounCategories,
} from '@/assets/Flashcards/Flashcards.registry'
import type { LanguageOptionsType } from '@/assets/Flashcards/Flashcards.type'
import { LinkWheel } from '@/utils/LinkWheel'
import { Link } from 'react-router-dom'

const LANGUAGE_LIST_CONFIG: Record<LanguageOptionsType, LanguageListType> = {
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
  // UA: {
  //   title: 'Ukrainian',
  //   titleColor: '#FFFFFF',
  //   bgColor: ['#0057B7', '#FFDD00'],
  // },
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

type CategoryLink = { key: string; label: string; to: string }

const getCategoryLinks = (lang: LanguageOptionsType): CategoryLink[] => {
  if (lang === 'noun') {
    return (Object.keys(NounFlashcards) as NounCategories[]).map(
      (category) => ({
        key: category,
        label: NounFlashcards[category].name,
        to: `flashcards-${lang}/${category}`,
      })
    )
  }

  return (Object.keys(VerbFlashcards) as VerbCategories[]).map((category) => ({
    key: category,
    label: VerbFlashcards[category].name,
    to: `flashcards-${lang}/${category}`,
  }))
}

export const HomeLayout = ({ lang }: { lang: LanguageOptionsType }) => {
  const { title, titleColor, bgColor } = LANGUAGE_LIST_CONFIG[lang]

  const gradient = bgColor.length
    ? `linear-gradient(180deg, ${bgColor.join(', ')})`
    : undefined

  const linkClass = `w-full block tracking-wider rounded-tl-full rounded-bl-full font-semibold shadow-inner shadow-2xl break-words border-violet-500 bg-amber-300 text-[#f8f8f8] py-6 text-center text-2xl`

  const items = getCategoryLinks(lang).map(({ key, label, to }) => ({
    key,
    content: (
      <Link
        className={linkClass}
        to={to}
        style={{ backgroundColor: lang === 'noun' ? bgColor[1] : bgColor[0] }}
      >
        {label}
      </Link>
    ),
  }))

  return (
    <div
      className={`grid h-dvh w-screen grid-rows-[minmax(0,0.6fr)_minmax(0,0.4fr)]`}
      style={{ background: gradient }}
    >
      <div className="h-fit w-full self-center pl-4">
        <h1
          className="text-7xl font-black"
          style={{
            color: titleColor,
            textShadow: '0 2px 8px rgba(0,0,0,0.35)',
          }}
        >
          {title}
        </h1>
        {/* {lang === 'UA' && (
          <div className="flex items-end gap-2">
            <p className="text-amber-100">More to Learn? </p>
            <Link
              className="w-fit rounded-full bg-white px-4 py-2"
              style={{ color: bgColor[0] }}
              to={'/flashcards-UA/alphabets'}
            >
              Alphabets
            </Link>
          </div>
        )} */}
      </div>

      <div className="w-full self-end pl-6">
        <LinkWheel
          items={items}
          onSelect={(key) => console.log('selected:', key)}
        />
      </div>
    </div>
  )
}
