import type {
  LanguageCodesType,
  WordExample,
  VerbTail,
} from '@/assets/Flashcards/Flashcards.type'
import { speak } from '@/utils/speak'
import { useState } from 'react'
import { SpeakableText } from './SpeakableText'
import { ExamplePages } from './ExamplePages'
import { NEW_WORD_PILL_CLASS, newWordPillStyle } from './newWordPill'

export const TailLayoutWord = ({
  content,
  animationRef,
  lang,
  onExampleShown,
}: {
  content: VerbTail
  animationRef: React.Ref<HTMLDivElement>
  lang: LanguageCodesType
  // an example scrolled onto the screen (by index)
  onExampleShown?: (index: number) => void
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
      {/* box - the target word (tap to hear it) and its optional pronunciation */}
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
      </div>

      <ExamplePages
        onShow={onExampleShown}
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
              <ul className="mt-1.5 flex flex-wrap justify-start gap-x-0.5 gap-y-1">
                {ex.usedNewWords.map((word) => (
                  <li
                    key={word.word}
                    className={`${NEW_WORD_PILL_CLASS} text-sm/[110%]`}
                    style={newWordPillStyle(lang)}
                  >
                    <SpeakableText
                      text={word.word}
                      onSpeak={say}
                      busy={isSpeaking}
                      className="font-semibold tracking-wide text-[cornflowerblue]"
                    />
                    <span className="tracking-tighter text-neutral-700">
                      {word.meaning}
                    </span>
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
