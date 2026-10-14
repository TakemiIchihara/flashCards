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
                  path={`/flashcards-${lang}/${category}`}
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
          {/* <Route
            path="/flashcards-UA/alphabets"
            element={
              <FlashcardsRunner kind="char" lang="UA" cards={uaAlphabets} />
            }
          /> */}
          <Route path="/voice-samples" element={<VoiceSamples />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
