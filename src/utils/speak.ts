import type { LanguageCodesType } from '@/assets/Flashcards/Flashcards.type'

export type Speech = { text: string; lang: LanguageCodesType }

// Audio requested this session, keyed by "lang:text", so repeated taps (or a
// prefetch followed by a tap) don't call Google again
const audioCache = new Map<string, Promise<string>>()

// Asks our own /api/tts function for the audio; the API key stays on the server
const requestAudio = async (text: string, lang: LanguageCodesType) => {
  const response = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, lang }),
  })
  if (!response.ok) {
    throw new Error(
      `TTS request failed (${response.status}): ${await response.text()}`
    )
  }

  const { audioContent } = (await response.json()) as { audioContent?: string }
  if (!audioContent) throw new Error('TTS response had no audio')

  return `data:audio/mpeg;base64,${audioContent}`
}

const fetchAudio = (text: string, lang: LanguageCodesType) => {
  const cacheKey = `${lang}:${text}`
  let audio = audioCache.get(cacheKey)
  if (!audio) {
    audio = requestAudio(text, lang)
    // Forget failures so the next try asks again
    audio.catch(() => audioCache.delete(cacheKey))
    audioCache.set(cacheKey, audio)
  }
  return audio
}

// Fetch the audio ahead of time, so speaking it later starts without a wait
export const prefetchSpeech = ({ text, lang }: Speech) => {
  fetchAudio(text, lang).catch(() => {})
}

let playing: HTMLAudioElement | null = null
// Goes up whenever new speech starts, so older speech knows to stop
let turn = 0

// Stops whatever is speaking and returns the new speech's turn
const takeTurn = () => {
  playing?.pause()
  playing = null

  if ('audioSession' in navigator) {
    ;(
      navigator as unknown as { audioSession: { type: string } }
    ).audioSession.type = 'ambient'
  }

  return ++turn
}

const play = async (text: string, lang: LanguageCodesType, myTurn: number) => {
  const src = await fetchAudio(text, lang)
  if (myTurn !== turn) return // something else started speaking meanwhile

  const audio = new Audio(src)
  playing = audio
  await new Promise<void>((resolve) => {
    audio.onended = () => resolve()
    audio.onerror = () => resolve()
    audio.onpause = () => resolve() // stopped by newer speech
    // play() rejects (without firing onerror) when the browser blocks playback,
    // so resolve here too or the speak buttons would stay disabled
    audio.play().catch(() => resolve())
  })
  if (playing === audio) playing = null
}

export const speak = async (
  word: string | undefined,
  speechLang: LanguageCodesType,
  onStart?: () => void,
  onEnd?: () => void
) => {
  if (!word) return

  const myTurn = takeTurn()
  onStart?.()

  try {
    await play(word, speechLang, myTurn)
  } catch (err) {
    console.error('Failed to fetch speech: ', err)
  } finally {
    onEnd?.()
  }
}

// Speaks each item in turn; stops early if other speech starts
export const speakInOrder = async (items: Speech[]) => {
  const myTurn = takeTurn()

  for (const { text, lang } of items) {
    if (myTurn !== turn) return
    try {
      await play(text, lang, myTurn)
    } catch (err) {
      console.error('Failed to fetch speech: ', err)
    }
  }
}
