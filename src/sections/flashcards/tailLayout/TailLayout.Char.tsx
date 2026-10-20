import type {
  CharTail,
  LanguageCodesType,
} from '@/assets/Flashcards/Flashcards.type'
import { speak } from '@/utils/speak'
import { Fragment, useState } from 'react'

type FlashcardLayoutProps = {
  content: CharTail
  animationRef: React.Ref<HTMLDivElement>
  lang: LanguageCodesType[]
}

export const TailLayoutChar = ({
  content,
  animationRef,
  lang,
}: FlashcardLayoutProps) => {
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false)

  const { romanization, examples } = content

  return (
    <div
      ref={animationRef}
      className={`relative grid h-full w-full grid-rows-[3rem_1fr] flex-col gap-3 px-6 py-6`}
    >
      {/* box - the target words, optional pronunciation, and a speak button */}
      <div
        className="row-start-1 flex h-fit w-fit items-center justify-center gap-1.5 self-center text-center wrap-break-word"
        data-container
      >
        {romanization.map((el, i) => (
          <Fragment key={el + i}>
            <button
              className="mx-auto flex w-fit cursor-pointer flex-col items-center justify-center"
              style={{
                // background: !isSpeaking ? 'aliceblue' : 'cornflowerblue',
                color: !isSpeaking ? 'cornflowerblue' : 'aliceblue',
              }}
              disabled={isSpeaking}
              onClick={(e) => {
                e.stopPropagation()
                speak(
                  el,
                  lang[0],
                  () => setIsSpeaking(true),
                  () => setIsSpeaking(false)
                )
              }}
              data-flip
            >
              <h2
                className="text-3xl leading-[90%] font-extrabold text-nowrap text-amber-950"
                data-flip
              >
                {el}
              </h2>
            </button>
          </Fragment>
        ))}
      </div>
      <div
        className="row-start-2 flex flex-col gap-4 overflow-y-scroll"
        data-container
      >
        {examples.map((ex, i) => (
          <div key={i} className="text-black">
            <div className="flex flex-col gap-1">
              <small className="pl-1 text-sm/[90%]">{ex.romanized}</small>
              <button
                className="w-fit cursor-pointer text-left leading-[90%]"
                style={{ color: !isSpeaking ? 'aliceblue' : 'cornflowerblue' }}
                disabled={isSpeaking}
                onClick={(e) => {
                  e.stopPropagation()
                  speak(
                    ex.word,
                    lang[0],
                    () => setIsSpeaking(true),
                    () => setIsSpeaking(false)
                  )
                }}
              >
                <span className="text-3xl/[100%] font-bold">{ex.word}</span>
              </button>
            </div>

            <p className="mt-2 pl-0.5 text-xl/[100%]">- {ex.meaning}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
