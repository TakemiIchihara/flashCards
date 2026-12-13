import {
  VerbFlashcards,
  NounFlashcards,
  type VerbCategories,
  type NounCategories,
  type PhraseCategories,
  PhraseFlashcards,
  CNCharFlashcards,
  type CNCharCategories,
} from '@/assets/Flashcards/Flashcards.registry'
import type {
  CardKinds,
  LanguageOptionsType,
} from '@/assets/Flashcards/Flashcards.type'
import { deckPath } from '@/sections/flashcards/deckRoutes'
import { StaggeredGrid } from '@/components/StaggeredGrid'
import { Link } from 'react-router'
import {
  Fragment,
  useMemo,
  useRef,
  useSyncExternalStore,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { useAuth } from '@/auth/useAuth'
import {
  getDoneDecks,
  subscribeProgress,
} from '@/sections/flashcards/deckProgress'
import { useOpenDeck } from '@/layout/DeckTransition/deckTransitionContext'
import { fallbackGradient, LANGUAGE_LIST_CONFIG } from './languageConfig'
import { useCollapsingTitle } from './useCollapsingTitle'

// The title sits over the top of the panel; the first cards start below it
const TITLE_AREA = '40dvh'

type CategoryLink = {
  key: string
  label: string
  to: string
  // downloads the deck's cards
  load: () => Promise<unknown>
}

const buildLinks = <T extends string>(
  registry: Record<T, { name: string; load: () => Promise<unknown> }>,
  lang: LanguageOptionsType,
  kind: CardKinds
): CategoryLink[] =>
  (Object.keys(registry) as T[]).map((category) => ({
    key: category,
    label: registry[category].name,
    to: deckPath(lang, kind, category),
    load: registry[category].load,
  }))

// A click the browser should handle itself: opening in a new tab or window, etc.
const isModifiedClick = (event: MouseEvent) =>
  event.button !== 0 ||
  event.metaKey ||
  event.ctrlKey ||
  event.shiftKey ||
  event.altKey

const getCategoryLinks = (lang: LanguageOptionsType): CategoryLink[] => {
  if (lang === 'noun') {
    return buildLinks<NounCategories>(NounFlashcards, lang, 'noun')
  }

  return [
    ...buildLinks<VerbCategories>(VerbFlashcards, lang, 'verb'),
    ...buildLinks<PhraseCategories>(PhraseFlashcards, lang, 'phrase'),
  ]
}

// A card's deck name, one span per letter, so opening the deck can sink the letters
// one after another. Each word clips its own letters at its bottom edge, so on a
// name that wraps, every line sinks out of sight on its own line. The clipping box
// is padded out by the same amount it's pulled back in, so it doesn't cut off the
// text shadow or the tail of a "g". Screen readers get the name in one piece.
const CardLabel = ({ text }: { text: string }) => (
  <>
    <span className="sr-only">{text}</span>
    <span aria-hidden>
      {text.split(' ').map((word, w) => (
        <Fragment key={w}>
          {w > 0 && ' '}
          <span className="-mx-[0.15em] -mb-[0.2em] inline-block overflow-hidden px-[0.15em] pb-[0.2em] align-top whitespace-nowrap">
            {[...word].map((letter, i) => (
              <span key={i} data-letter className="inline-block">
                {letter}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  </>
)

// A short line in place of an empty section's cards
const SectionNote = ({ children }: { children: ReactNode }) => (
  <p
    data-fade
    className="px-1.5 py-3 text-base text-white/80 [text-shadow:0_1px_6px_rgba(0,0,0,0.4)]"
  >
    {children}
  </p>
)

const linkClass = [
  'relative flex h-full w-full items-center justify-center rounded-2xl px-3',
  'text-center text-xl font-semibold tracking-wider break-words',
  // frosted glass, kept clear so the blobs and grain show through
  'backdrop-blur-sm backdrop-saturate-150',
  'border border-neutral-200/30',
  'shadow shadow-black/10',
  'bg-gradient-to-b from-white/15 to-white/5',
  // a slightly stronger shadow keeps labels readable over bright blobs
  'text-[#f8f8f8] [text-shadow:0_1px_6px_rgba(0,0,0,0.4)]',
].join(' ')

export const HomeLayout = ({
  lang,
  fallbackVisible,
}: {
  lang: LanguageOptionsType
  // show the plain CSS gradient: until the shared blob background is ready, or for
  // good if WebGL isn't available
  fallbackVisible: boolean
}) => {
  const { title, titleColor, bgColor } = LANGUAGE_LIST_CONFIG[lang]
  const openDeck = useOpenDeck()

  const panelRef = useRef<HTMLDivElement>(null)
  const blockRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const extraRef = useRef<HTMLDivElement>(null)

  // Decks finished today, kept in the signed-in user's Firestore document (only
  // signed-in users have one). Empties itself at 0:00 local time.
  const done = useSyncExternalStore(subscribeProgress, getDoneDecks)
  const { user, ready: authReady } = useAuth()

  // "Haven't done" keeps the decks' usual order; "Done" lists them in the order
  // they were finished, so a newly finished deck joins the end.
  // Memoised so the grid gets the same arrays each render instead of new ones.
  // A plain click plays the opening animation instead of jumping straight to the
  // deck; the link still works as a link (new tab, copying it, and so on).
  const sections = useMemo(() => {
    const links = getCategoryLinks(lang)
    const toItem = (
      { key, label, to, load }: CategoryLink,
      isDone: boolean
    ) => ({
      key,
      content: (
        <Link
          data-card
          className={`${linkClass} ${isDone ? 'opacity-75' : ''}`}
          to={to}
          onClick={(event) => {
            if (isModifiedClick(event)) return
            event.preventDefault()
            openDeck({ card: event.currentTarget, load, path: to })
          }}
        >
          <CardLabel text={label} />
          {isDone && (
            <>
              <span className="sr-only"> (done today)</span>
              <span aria-hidden className="absolute top-2 right-3 text-base">
                ✓
              </span>
            </>
          )}
        </Link>
      ),
    })

    const notDone = links.filter((link) => !done.includes(link.to))
    const doneHere = done.flatMap((path) => {
      const link = links.find((l) => l.to === path)
      return link ? [link] : []
    })
    return [
      {
        key: 'todo',
        title: "Haven't done",
        items: notDone.map((link) => toItem(link, false)),
        empty: <SectionNote>All done for today 🎉</SectionNote>,
      },
      {
        key: 'done',
        title: 'Done',
        items: doneHere.map((link) => toItem(link, true)),
        // nothing until we know whether someone is signed in, so the sign-in
        // note doesn't flash up for a signed-in user
        empty: !authReady ? null : user ? (
          <SectionNote>Finish a deck and it moves here until 0:00.</SectionNote>
        ) : (
          <SectionNote>
            <Link to="/account" className="pointer-events-auto underline">
              Sign in to track what you've done
            </Link>
          </SectionNote>
        ),
      },
    ]
  }, [lang, openDeck, done, authReady, user])

  const onListScroll = useCollapsingTitle({
    panelRef,
    blockRef,
    titleRef,
    extraRef,
    layoutKey: done.join('|'),
  })

  const getCNCharList = () => {
    const cnCharOptions = buildLinks<CNCharCategories>(
      CNCharFlashcards,
      lang,
      'char'
    )
    return cnCharOptions.map((opt, i) => (
      <Link
        key={opt.key + i}
        className="w-fit rounded-full bg-white px-4 py-2"
        style={{ color: bgColor[0] }}
        to={opt.to}
      >
        {`Hanzi ${i + 1}`}
      </Link>
    ))
  }

  return (
    // The panel itself is see-through, so the shared blob background behind the
    // carousel shows (isolate keeps the gradient layer's -z-10 inside the panel).
    // The card list fills the whole panel and starts with an empty TITLE_AREA, so
    // you can scroll from anywhere; the title floats over that area and is moved
    // and shrunk by useCollapsingTitle as the cards come up.
    <div ref={panelRef} className="relative isolate h-dvh w-screen">
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 transition-opacity duration-700 ${
          fallbackVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ background: fallbackGradient(lang) }}
      />

      <div className="absolute inset-0">
        <StaggeredGrid
          sections={sections}
          topInset={TITLE_AREA}
          onScroll={onListScroll}
        />
      </div>

      {/* pointer-events-none so a drag on the title scrolls the cards underneath */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center pl-4"
        style={{ height: TITLE_AREA }}
      >
        <div ref={blockRef} className="origin-top-left will-change-transform">
          <h1
            ref={titleRef}
            className="text-7xl font-black"
            style={{
              color: titleColor,
              textShadow: '0 2px 8px rgba(0,0,0,0.35)',
            }}
          >
            {title}
          </h1>

          {lang === 'CN' && (
            <div
              ref={extraRef}
              className="pointer-events-auto flex items-end gap-2"
            >
              <p className="text-amber-100">More to Learn? </p>
              {getCNCharList()}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
