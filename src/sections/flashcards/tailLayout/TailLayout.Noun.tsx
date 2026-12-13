import type {
  LanguageCodesType,
  NounTail,
} from '@/assets/Flashcards/Flashcards.type'
import { speak } from '@/utils/speak'
import { useState } from 'react'
import { NOUN_HIDDEN_LANGUAGE as UNNEEDED_LANGUAGE } from '../firstFlipSpeech'
const LANG_SYMBOL: Record<
  Exclude<LanguageCodesType, typeof UNNEEDED_LANGUAGE>,
  string
> = {
  DE: '🇩🇪',
  CN: '🇨🇳',
  IT: '🇮🇹',
  KR: '🇰🇷',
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
    <div className="flex h-full flex-col items-center justify-around py-10">
      {languageUpdated.map((language, i) => (
        <div
          key={language + i.toString()}
          className="flex flex-row-reverse items-center"
        >
          <div className="flex w-full flex-col items-center px-2 text-center wrap-break-word">
            <small className="leading-[90%] text-yellow-900">
              {pronunciation?.[language]}
            </small>
            <button
              className=""
              style={{
                color: !isSpeaking ? 'cornflowerblue' : 'navy',
              }}
              disabled={isSpeaking}
              onClick={(e) => {
                e.stopPropagation()
                speak(
                  translation[language],
                  language,
                  () => setIsSpeaking(true),
                  () => setIsSpeaking(false)
                )
              }}
            >
              <h2 className="w-full text-5xl font-extrabold">
                {translation[language]}
              </h2>
            </button>
          </div>
          <div>
            <span className="inline-block text-5xl">
              {LANG_SYMBOL[language]}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
