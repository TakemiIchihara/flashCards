import { FlashcardsRunner } from './sections/flashcards/Flashcards.runner'
import { NavBar } from './layout/NavBar/NavBar'
import { Route, Routes } from 'react-router-dom'
import { Home } from './sections/home/Home'
import { LANGUAGE_OPTIONS } from './assets/Flashcards/Flashcards.type'
import {
  NounFlashcards,
  VerbFlashcards,
  type VerbCategories,
  type NounCategories,
  PhraseFlashcards,
  type PhraseCategories,
  CNCharFlashCards,
  type CNCharCategories,
} from './assets/Flashcards/Flashcards.registry'
// import { uaAlphabets } from './assets/Flashcards/cardsets/chars/uaAlphabets'
import { VoiceSamples } from '@/VoiceSamples'

function App() {
  console.log(Object.keys(VerbFlashcards), Object.keys(NounFlashcards))
  return (
    <div className="app-shell">
      <NavBar />
      {/* page-container */}
      <div className="relative h-dvh w-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          {LANGUAGE_OPTIONS.map((lang) =>
            (Object.keys(VerbFlashcards) as VerbCategories[]).map(
              (category) => (
                <Route
                  path={`/flashcards-${lang}/verb/${category}`}
                  element={
                    <FlashcardsRunner
                      kind="verb"
                      lang={`${lang}`}
                      cards={VerbFlashcards[category]}
                    />
                  }
                />
              )
            )
          )}
          {LANGUAGE_OPTIONS.map((lang) =>
            (Object.keys(PhraseFlashcards) as PhraseCategories[]).map(
              (category) => (
                <Route
                  path={`/flashcards-${lang}/phrase/${category}`}
                  element={
                    <FlashcardsRunner
                      kind="phrase"
                      lang={`${lang}`}
                      cards={PhraseFlashcards[category]}
                    />
                  }
                />
              )
            )
          )}
          {(Object.keys(NounFlashcards) as NounCategories[]).map((category) => (
            <Route
              key={category}
              path={`/flashcards-noun/${category}`}
              element={
                <FlashcardsRunner
                  kind="noun"
                  lang={'noun'}
                  cards={NounFlashcards[category]}
                />
              }
            />
          ))}
          {(Object.keys(CNCharFlashCards) as CNCharCategories[]).map(
            (category) => (
              <Route
                path={`/flashcards-CN/char/${category}`}
                element={
                  <FlashcardsRunner
                    kind="char"
                    lang="CN"
                    cards={CNCharFlashCards[category]}
                  />
                }
              />
            )
          )}
          <Route path="/voice-samples" element={<VoiceSamples />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
