import type {
  LanguageCodesType,
  PhraseTail,
} from '@/assets/Flashcards/Flashcards.type'
import { speak } from '@/utils/speak'
import { useState } from 'react'

export const TailLayoutPhrase = ({
  content,
  lang,
}: {
  content: PhraseTail
  lang: LanguageCodesType
}) => {
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false)

  const { pronunciation, translation, usedNewWords } = content
  return (
    <div
      className={`relative grid h-full w-full grid-rows-[3rem_1fr] flex-col gap-3 px-6 py-6`}
    >
      {/* box - the target words, optional pronunciation, and a speak button */}
      <div
        className="row-start-1 flex h-fit w-fit items-center justify-center gap-1.5 self-center text-center wrap-break-word"
        data-container
      >
        <div className="flex flex-col gap-0.5" data-flip>
          {lang in pronunciation && (
            <small className="leading-[90%] text-yellow-900" data-flip>
              {pronunciation?.[lang]}
            </small>
          )}
          <h2
            className="text-3xl leading-[90%] font-extrabold text-nowrap text-amber-950"
            data-flip
          >
            {translation[lang]}
          </h2>
        </div>

        <button
          className="mx-auto flex w-fit cursor-pointer flex-col items-center justify-center rounded-4xl border border-solid border-violet-400"
          style={{
            background: !isSpeaking ? 'aliceblue' : 'cornflowerblue',
            color: !isSpeaking ? 'cornflowerblue' : 'aliceblue',
          }}
          disabled={isSpeaking}
          onClick={(e) => {
            e.stopPropagation()
            speak(
              translation[lang],
              lang,
              () => setIsSpeaking(true),
              () => setIsSpeaking(false)
            )
          }}
          data-flip
        >
          <span className="inline-block px-4 py-2">pronounce 🗣️</span>
        </button>
      </div>

      <div
        className="row-start-2 flex flex-col gap-4 overflow-y-scroll"
        data-container
      >
        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 pl-2">
          {usedNewWords.map((word) => {
            // Skip words that have no meaning in this language (e.g. "morning" in Italian)
            const meaning = word.meaning.find((m) => m.lang === lang)?.text
            if (!meaning) return null
            return (
              <li key={word.word} className="text-base/[100%] text-nowrap">
                <span className="font-semibold tracking-wide">{word.word}</span>
                : <span className="tracking-tighter">{meaning}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
