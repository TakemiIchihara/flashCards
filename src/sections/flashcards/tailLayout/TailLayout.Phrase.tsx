import type {
  LanguageCodesType,
  PhraseTail,
} from '@/assets/Flashcards/Flashcards.type'
import { speak } from '@/utils/speak'
import { useState } from 'react'
import { SpeakableText } from './SpeakableText'
import { NEW_WORD_PILL_CLASS, newWordPillStyle } from './newWordPill'

export const TailLayoutPhrase = ({
  content,
  lang,
}: {
  content: PhraseTail
  lang: LanguageCodesType
}) => {
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false)
  const say = (text: string) =>
    speak(
      text,
      lang,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    )

  const { pronunciation, translation, usedNewWords } = content
  return (
    <div className="relative flex h-full w-full flex-col justify-center gap-2 px-5 py-4">
      {/* the phrase and its word list sit together in the middle of the card */}
      {/* box - the phrase (tap to hear it), centred and wrapping to the card's
          width, with its optional pronunciation above */}
      <div
        className="flex min-w-0 flex-col items-center justify-center gap-1.5 text-center"
        data-container
      >
        <div className="flex max-w-full flex-col gap-0.5" data-flip>
          {lang in pronunciation && (
            <small className="text-xs leading-tight text-yellow-900" data-flip>
              {pronunciation?.[lang]}
            </small>
          )}
          <h2
            className="text-2xl leading-[115%] font-extrabold wrap-break-word text-[cornflowerblue]"
            data-flip
          >
            <SpeakableText
              text={translation[lang]}
              onSpeak={say}
              busy={isSpeaking}
            />
          </h2>
        </div>
      </div>

      <div className="flex min-h-0 flex-col overflow-y-auto" data-container>
        <ul className="flex flex-wrap justify-start gap-x-0.5 gap-y-1">
          {usedNewWords.map((word) => {
            // Skip words that have no meaning in this language (e.g. "morning" in Italian)
            const meaning = word.meaning.find((m) => m.lang === lang)?.text
            if (!meaning) return null
            return (
              <li
                key={word.word}
                className={`${NEW_WORD_PILL_CLASS} text-sm/[110%]`}
                style={newWordPillStyle(lang)}
              >
                {/* target word first, then English, like the verb cards */}
                <SpeakableText
                  text={meaning}
                  onSpeak={say}
                  busy={isSpeaking}
                  className="font-semibold tracking-wide text-[cornflowerblue]"
                />
                <span className="tracking-tighter text-neutral-700">
                  {word.word}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
