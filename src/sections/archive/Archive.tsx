import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router'
import {
  LANGUAGE_CODES,
  LANGUAGE_OPTIONS,
  type CardKinds,
  type CardOf,
  type LanguageOptionsType,
} from '@/assets/Flashcards/Flashcards.type'
import {
  getStats,
  masteredKeys,
  parseMasteryKey,
  subscribeStats,
} from '@/sections/flashcards/deckStats'
import { decksForLang } from '@/sections/flashcards/deckRoutes'
import { LANGUAGE_LIST_CONFIG } from '@/sections/home/languageConfig'
import { useAuth } from '@/auth/useAuth'

type Row = { id: string; word: string; meaning: string }

// The card's word and what it is in the language it was mastered in
const toRow = (
  kind: CardKinds,
  card: CardOf<CardKinds>,
  lang: LanguageOptionsType
): Row => {
  const tail = card.tail as Partial<
    CardOf<'verb'>['tail'] & CardOf<'noun'>['tail'] & CardOf<'char'>['tail']
  >
  let meaning = ''
  if (kind === 'noun')
    meaning = LANGUAGE_CODES.map((code) => tail.translation?.[code])
      .filter(Boolean)
      .join(' · ')
  else if (kind === 'char') meaning = tail.romanization?.join(', ') ?? ''
  else if (lang !== 'noun') meaning = tail.translation?.[lang] ?? ''
  return { id: card.id, word: card.word, meaning }
}

// Cards at mastery level 5, grouped by the language they were mastered in.
// Downloads the decks of those languages to find the cards' words.
const useMasteredRows = () => {
  const stats = useSyncExternalStore(subscribeStats, getStats)
  const keys = useMemo(() => masteredKeys(stats), [stats])
  const [rows, setRows] = useState<Partial<
    Record<LanguageOptionsType, Row[]>
  > | null>(null)

  useEffect(() => {
    let live = true
    const byLang = new Map<LanguageOptionsType, Set<string>>()
    for (const key of keys) {
      const { lang, cardId } = parseMasteryKey(key)
      if (!byLang.has(lang)) byLang.set(lang, new Set())
      byLang.get(lang)!.add(cardId)
    }
    Promise.all(
      [...byLang].map(async ([lang, ids]) => {
        const decks = await Promise.all(
          decksForLang(lang).map(async ({ kind, deck }) => ({
            kind,
            cards: (await deck.load()).cards,
          }))
        )
        const found = decks.flatMap(({ kind, cards }) =>
          cards.filter((c) => ids.has(c.id)).map((c) => toRow(kind, c, lang))
        )
        return [lang, found] as const
      })
    ).then(
      (entries) => live && setRows(Object.fromEntries(entries)),
      () => live && setRows({}) // offline: show what we can (nothing)
    )
    return () => {
      live = false
    }
  }, [keys])

  return { rows, total: keys.length }
}

export const Archive = () => {
  const { user } = useAuth()
  const { rows, total } = useMasteredRows()

  return (
    <div className="h-full w-full overflow-y-auto px-6 pt-24 pb-12">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6">
        <div>
          <h1 className="text-4xl font-black">Archive</h1>
          <p className="mt-1 opacity-60">
            Cards you've mastered (level 5). Swipe a card right to level it up,
            down to level it down.
          </p>
        </div>

        {total === 0 ? (
          <p className="opacity-70">
            Nothing here yet.{' '}
            {!user && (
              <Link to="/account" className="underline">
                Sign in to keep your levels between visits.
              </Link>
            )}
          </p>
        ) : !rows ? (
          <p className="opacity-60">Loading…</p>
        ) : (
          LANGUAGE_OPTIONS.filter((lang) => rows[lang]?.length).map((lang) => (
            <section key={lang}>
              <h2 className="mb-2 text-xl font-bold">
                {LANGUAGE_LIST_CONFIG[lang].title}{' '}
                <span className="font-normal opacity-60">
                  {rows[lang]!.length}
                </span>
              </h2>
              <ul className="divide-y divide-current/15 rounded-xl border border-current/15">
                {rows[lang]!.map((row) => (
                  <li
                    key={row.id}
                    className="flex items-baseline justify-between gap-4 px-4 py-2"
                  >
                    <span className="font-medium">{row.word}</span>
                    <span className="text-right opacity-70">{row.meaning}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  )
}
