import {
  KEEP_PHRASES,
  useSwipeableCard,
  type MLChange,
} from '@/hooks/useSwipeableCard'

// A label above the card; starts hidden and centred (see useSwipeableCard)
// (.swipe-badge in index.css: see-through with a gradient outline)
const BADGE_CLASS = 'swipe-badge absolute bottom-0 left-1/2 px-5 py-2 opacity-0'
const outline = (gradient: string) =>
  ({ '--outline': gradient }) as CSSProperties
import type {
  LanguageCodesType,
  LanguageOptionsType,
  CardOf,
  CardKinds,
} from '../../assets/Flashcards/Flashcards.type'
import { TailLayoutPhrase } from './tailLayout/TailLayout.Phrase'
import { TailLayoutWord } from './tailLayout/TailLayout.Word'
import { TailLayoutNoun } from './tailLayout/TailLayout.Noun'
import {
  Fragment,
  useEffect,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
} from 'react'
import { TailLayoutChar } from './tailLayout/TailLayout.Char'
import { prefetchSpeech, speakInOrder } from '@/utils/speak'
import { exampleSpeech, firstFlipSpeech } from './firstFlipSpeech'
import { getAutoRead, useAutoRead } from './autoRead'
import { MasteryStars } from './MasteryStars'
import { getStats, reviewedToday, subscribeStats } from './deckStats'

// discriminated union: a 'verb' card always comes with flashcardKind 'verb', and so on
export type KindAndCard = {
  [K in CardKinds]: { flashcardKind: K; flashcard: CardOf<K> }
}[CardKinds]

export type FlashcardsLayoutProps = KindAndCard & {
  isFront: boolean
  // just brought back by "See Previous Card": it glides back in from the left
  returning?: boolean
  selectedLanguageCode: LanguageCodesType[]
  // the language the deck is studied in ('noun' for noun decks), for the stars
  masteryLang: LanguageOptionsType
  onResolve: (change: MLChange) => void
}

export const FlashcardsLayout = (props: FlashcardsLayoutProps) => {
  const { isFront, returning, selectedLanguageCode, onResolve, flashcardKind } =
    props
  const { containerRef, cardRef, tailRef, badgesRef, isFlipped, handleFlip } =
    useSwipeableCard({
      isFront,
      returning,
      onResolve,
      flashcardKind,
    })

  // With auto-read on (the switch above the card): the first flip reads the word
  // in each target language, then the example the back shows first; scrolling to
  // another example reads that one. Examples are read in the first language shown
  // (verb and Hanzi cards only have one).
  const examples = exampleSpeech(props, selectedLanguageCode[0])
  const speech = [
    ...firstFlipSpeech(props, selectedLanguageCode),
    ...examples.slice(0, 1),
  ]
  // already reviewed today (e.g. back via "See Previous Card"): swipes still move
  // on, but its level waits for its next review
  const stats = useSyncExternalStore(subscribeStats, getStats)
  const levelLocked = reviewedToday(
    stats,
    props.masteryLang,
    props.flashcard.id
  )

  const speechRef = useRef(speech)
  speechRef.current = speech
  const examplesRef = useRef(examples)
  examplesRef.current = examples
  const hasSpoken = useRef(false)
  // moved back behind another card ("See Previous Card"): it's shown front side up
  // again, so its next first flip reads again too
  useEffect(() => {
    if (!isFront) hasSpoken.current = false
  }, [isFront])

  // Fetch the audio while the card waits on top, so it plays as it flips
  // (also when auto-read is switched back on)
  const autoRead = useAutoRead()
  useEffect(() => {
    if (isFront && autoRead) speechRef.current.forEach(prefetchSpeech)
  }, [isFront, autoRead])

  const handleClick = () => {
    // Reads on the first flip to the tail with auto-read on. A flip made while
    // it was off doesn't count, so switching it back on reads on the next flip.
    if (isFront && !isFlipped && !hasSpoken.current && getAutoRead()) {
      hasSpoken.current = true
      speakInOrder(speechRef.current)
      // the other examples, ready for when they're scrolled to
      examplesRef.current.slice(1).forEach(prefetchSpeech)
    }
    handleFlip()
  }

  const readExample = (lang: LanguageCodesType) => (index: number) => {
    const example = exampleSpeech(props, lang)[index]
    if (isFront && example && getAutoRead()) speakInOrder([example])
  }

  const renderTail = () => {
    switch (props.flashcardKind) {
      case 'noun':
        return (
          <TailLayoutNoun
            content={props.flashcard.tail}
            lang={selectedLanguageCode}
          />
        )
      case 'verb':
        return (
          <Fragment>
            {selectedLanguageCode.map((code) => (
              <TailLayoutWord
                key={code}
                content={props.flashcard.tail}
                animationRef={tailRef}
                lang={code}
                onExampleShown={readExample(code)}
              />
            ))}
          </Fragment>
        )
      case 'char':
        return (
          <TailLayoutChar
            content={props.flashcard.tail}
            animationRef={tailRef}
            lang={selectedLanguageCode}
            onExampleShown={readExample(selectedLanguageCode[0])}
          />
        )
      case 'phrase':
        return (
          <Fragment>
            {selectedLanguageCode.map((code) => {
              return (
                <TailLayoutPhrase
                  key={code}
                  content={props.flashcard.tail}
                  lang={code}
                />
              )
            })}
          </Fragment>
        )
    }
  }

  return (
    <div
      className={`absolute aspect-3/2 h-auto w-[90%] max-w-100 cursor-pointer ${!isFront ? 'pointer-events-none' : ''}`}
      style={{ perspective: 1000 }}
      ref={containerRef}
    >
      {/* what a swipe will do, above the card (moved by useSwipeableCard) */}
      <div
        ref={badgesRef}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[calc(100%+1.25rem)] text-2xl font-extrabold whitespace-nowrap"
      >
        <span
          data-badge="up"
          className={BADGE_CLASS}
          style={outline(
            'linear-gradient(90deg, #7dd3fc, cornflowerblue, #a78bfa)'
          )}
        >
          {levelLocked ? 'Reviewed Today ✓' : 'Level Up ⤴︎'}
        </span>
        <span
          data-badge="same"
          className={BADGE_CLASS}
          style={outline('linear-gradient(90deg, #f0abfc, #fda4af, #fde68a)')}
        >
          {KEEP_PHRASES[0]}
        </span>
        <span
          data-badge="down"
          className={BADGE_CLASS}
          style={outline('linear-gradient(90deg, #fde047, #fb923c, #f43f5e)')}
        >
          {levelLocked ? 'Again Tomorrow' : 'Give it a Better Shot'}
        </span>
      </div>

      <div
        className="relative h-full w-full"
        style={{ transformStyle: 'preserve-3d' }}
        ref={cardRef}
        onClick={handleClick}
      >
        {/* head */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-xl px-6 text-center"
          style={{
            backfaceVisibility: 'hidden',
            backgroundColor: isFront ? 'white' : 'whitesmoke',
          }}
        >
          <MasteryStars lang={props.masteryLang} cardId={props.flashcard.id} />
          <h2 className="text-4xl font-normal text-amber-950">
            {props.flashcard.word}
          </h2>
        </div>

        {/* tail */}
        <div
          className="absolute inset-0 rounded-xl bg-white"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {renderTail()}
          {/* {card.translations.map((el) => (<h2 className="text-amber-950">{card.translations[el]}</h2>))} */}
        </div>
      </div>
    </div>
  )
}
