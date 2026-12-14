import type {
  CharTail,
  LanguageCodesType,
} from '@/assets/Flashcards/Flashcards.type'
import { speak } from '@/utils/speak'
import { Fragment, useState } from 'react'
import { SpeakableText } from './SpeakableText'
import { ExamplePages } from './ExamplePages'

type TailLayoutCharProps = {
  content: CharTail
  animationRef: React.Ref<HTMLDivElement>
  lang: LanguageCodesType[]
  // an example scrolled onto the screen (by index)
  onExampleShown?: (index: number) => void
}

export const TailLayoutChar = ({
  content,
  animationRef,
  lang,
  onExampleShown,
}: TailLayoutCharProps) => {
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false)

  const { romanization, examples } = content
  // Hanzi cards are read in Chinese
  const say = (text: string) =>
    speak(
      text,
      lang[0],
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
        className="row-start-1 flex h-fit max-w-full min-w-0 flex-wrap items-center justify-center gap-1.5 self-center text-center"
        data-container
      >
        {romanization.map((el, i) => (
          <Fragment key={el + i}>
            <h2
              className="text-2xl leading-[90%] font-extrabold wrap-break-word text-[cornflowerblue]"
              data-flip
            >
              <SpeakableText text={el} onSpeak={say} busy={isSpeaking} />
            </h2>
          </Fragment>
        ))}
      </div>
      <ExamplePages
        onShow={onExampleShown}
        pages={
          examples.map((ex, i) => (
            <div key={i} className="text-black">
              <div className="flex flex-col gap-1">
                <small className="pl-1 text-xs/[90%]">{ex.romanized}</small>
                <SpeakableText
                  text={ex.word}
                  onSpeak={say}
                  busy={isSpeaking}
                  className="text-left text-xl/[115%] font-bold text-[cornflowerblue]"
                />
              </div>

              <p className="mt-1 pl-0.5 text-base/[110%]">- {ex.meaning}</p>
            </div>
          )) ?? []
        }
      />
    </div>
  )
}
