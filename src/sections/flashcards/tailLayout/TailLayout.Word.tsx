import type {
  LanguageCodesType,
  WordExample,
  VerbTail,
} from '@/assets/Flashcards/Flashcards.type'
import { speak } from '@/utils/speak'
import { useState } from 'react'
import { SpeakableText } from './SpeakableText'
import { ExamplePages } from './ExamplePages'

export const TailLayoutWord = ({
  content,
  animationRef,
  lang,
}: {
  content: VerbTail
  animationRef: React.Ref<HTMLDivElement>
  lang: LanguageCodesType
}) => {
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false)
  const { pronunciation, translation, examples } = content
  const say = (text: string) =>
    speak(
      text,
      lang,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    )

  return (
    <div
      ref={animationRef}
      className={`relative grid h-full w-full grid-rows-[auto_1fr] flex-col gap-2 px-5 py-4`}
    >
      {/* box - the target words, optional pronunciation, and a speak button */}
      <div
        className="row-start-1 flex h-fit max-w-full min-w-0 items-center justify-center gap-1.5 self-center text-center"
        data-container
      >
        <div className="flex min-w-0 flex-col gap-0.5" data-flip>
          {lang in pronunciation && (
            <small className="text-xs leading-tight text-yellow-900" data-flip>
              {pronunciation?.[lang]}
            </small>
          )}
          <h2
            className="text-2xl leading-[90%] font-extrabold wrap-break-word text-[cornflowerblue]"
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
          className="mx-auto flex w-fit shrink-0 cursor-pointer flex-col items-center justify-center rounded-4xl border border-solid border-violet-400"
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

      <ExamplePages
        pages={
          examples[lang]?.map((ex: WordExample, i) => (
            <div key={i} className="text-black">
              <div className="flex flex-col gap-1">
                <small className="pl-1 text-xs/[90%]">{ex.romanized}</small>
                <SpeakableText
                  text={ex.exPhrase}
                  onSpeak={say}
                  busy={isSpeaking}
                  className="text-left text-xl/[115%] font-bold text-[cornflowerblue]"
                />
              </div>

              <p className="mt-1 pl-0.5 text-base/[110%]">- {ex.translation}</p>
              <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 pl-2">
                {ex.usedNewWords.map((word) => (
                  <li key={word.word} className="text-sm/[110%]">
                    <SpeakableText
                      text={word.word}
                      onSpeak={say}
                      busy={isSpeaking}
                      className="font-semibold tracking-wide text-[cornflowerblue]"
                    />
                    : <span className="tracking-tighter">{word.meaning}</span>
                  </li>
                ))}
              </ul>
            </div>
          )) ?? []
        }
      />
    </div>
  )
}
