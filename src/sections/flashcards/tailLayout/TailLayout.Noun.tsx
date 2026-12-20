import type {
  LanguageCodesType,
  NounTail,
} from '@/assets/Flashcards/Flashcards.type'
import { speak } from '@/utils/speak'
import { useState } from 'react'
import { SpeakableText } from './SpeakableText'
import { NOUN_HIDDEN_LANGUAGE as UNNEEDED_LANGUAGE } from '../firstFlipSpeech'

const LANG_SYMBOL: Record<
  Exclude<LanguageCodesType, typeof UNNEEDED_LANGUAGE>,
  string
> = {
  DE: '🇩🇪',
  CN: '🇨🇳',
  IT: '🇮🇹',
  ES: '🇪🇸',
  KR: '🇰🇷',
}

// For the browser's hyphenation, which needs to know each word's language
const HTML_LANG: Record<LanguageCodesType, string> = {
  DE: 'de',
  CN: 'zh',
  IT: 'it',
  ES: 'es',
  KR: 'ko',
  JP: 'ja',
}

export const TailLayoutNoun = ({
  content,
  lang,
}: {
  content: NounTail
  lang: LanguageCodesType[]
}) => {
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false)

  const languageUpdated = lang.filter((lang) => lang !== UNNEEDED_LANGUAGE)
  const { pronunciation, translation } = content

  return (
    // One compact list, centred on the card: each language is a flag with its
    // word beside it, 16px apart, all starting on the same left edge so the eye
    // only has to travel down. Long words wrap (and German ones hyphenate)
    // instead of running off the card.
    <div className="flex h-full flex-col justify-center gap-3 px-6 py-3">
      {languageUpdated.map((language) => (
        <div key={language} className="flex items-center gap-3">
          <span aria-hidden className="shrink-0 text-2xl leading-none">
            {LANG_SYMBOL[language]}
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            {pronunciation?.[language] && (
              <small className="text-xs leading-tight text-yellow-900">
                {pronunciation[language]}
              </small>
            )}
            <h2
              lang={HTML_LANG[language]}
              className="text-2xl leading-tight font-extrabold wrap-break-word hyphens-auto"
              style={{ color: !isSpeaking ? 'cornflowerblue' : 'navy' }}
            >
              <SpeakableText
                text={translation[language]}
                busy={isSpeaking}
                className="max-w-full text-left"
                onSpeak={(text) =>
                  speak(
                    text,
                    language,
                    () => setIsSpeaking(true),
                    () => setIsSpeaking(false)
                  )
                }
              />
            </h2>
          </div>
        </div>
      ))}
    </div>
  )
}
