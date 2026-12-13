import type {
  LanguageCodesType,
  PhraseTail,
} from '@/assets/Flashcards/Flashcards.type'
import { speak } from '@/utils/speak'
import { useState } from 'react'
import { SpeakableText } from './SpeakableText'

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
    <div
      className={`relative grid h-full w-full grid-rows-[auto_1fr] gap-2 px-5 py-4`}
    >
      {/* box - the phrase, centred and wrapping to the card's width, with its
          optional pronunciation and a speak button underneath */}
      <div
        className="row-start-1 flex min-w-0 flex-col items-center justify-center gap-1.5 text-center"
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

        <button
          className="flex w-fit shrink-0 cursor-pointer flex-col items-center justify-center rounded-4xl border border-solid border-violet-400"
          style={{
            background: !isSpeaking ? 'aliceblue' : 'cornflowerblue',
            color: !isSpeaking ? 'cornflowerblue' : 'aliceblue',
          }}
          disabled={isSpeaking}
          onClick={(e) => {
            e.stopPropagation()
            const text = translation[lang]
            if (text) say(text)
          }}
          data-flip
        >
          <span className="inline-block px-3 py-1 text-sm">pronounce 🗣️</span>
        </button>
      </div>

      <div
        className="row-start-2 flex min-h-0 flex-col overflow-y-auto"
        data-container
      >
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-neutral-700">
          {usedNewWords.map((word) => {
            // Skip words that have no meaning in this language (e.g. "morning" in Italian)
            const meaning = word.meaning.find((m) => m.lang === lang)?.text
            if (!meaning) return null
            return (
              <li key={word.word} className="text-sm/[110%]">
                <span className="font-semibold tracking-wide">{word.word}</span>
                :{' '}
                <SpeakableText
                  text={meaning}
                  onSpeak={say}
                  busy={isSpeaking}
                  className="tracking-tighter text-[cornflowerblue]"
                />
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
