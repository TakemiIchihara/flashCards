import type { LanguageCodesType } from '@/assets/Flashcards/Flashcards.type'

export type Speech = { text: string; lang: LanguageCodesType }

// Auto-read (first flip) is faster than the speak buttons, which keep the
// slower, easier-to-follow speed (the server already asks Google for 0.9×)
const AUTO_RATE = 1.25
// Google's clips can open with ~0.9 s of silence; auto-read skips it, keeping
// this much of a margin (s) so the first and last sounds aren't clipped
const TRIM_MARGIN = 0.05
// Quieter than this counts as silence (-45 dB)
const SILENCE_LEVEL = 10 ** (-45 / 20)

// A clip and where its voice starts and stops (s)
type Clip = { src: string; start: number; end: number }

// Audio requested this session, keyed by "lang:text", so repeated taps (or a
// prefetch followed by a tap) don't call Google again
const audioCache = new Map<string, Promise<Clip>>()

const base64ToBytes = (base64: string) =>
  Uint8Array.from(atob(base64), (char) => char.charCodeAt(0))

// Finds where the voice starts and stops, so auto-read can skip the silence
const measureVoice = async (base64: string) => {
  try {
    const context = new OfflineAudioContext(1, 1, 24000)
    const buffer = await context.decodeAudioData(base64ToBytes(base64).buffer)
    const samples = buffer.getChannelData(0)
    let first = 0
    while (first < samples.length && Math.abs(samples[first]) < SILENCE_LEVEL)
      first++
    let last = samples.length - 1
    while (last > first && Math.abs(samples[last]) < SILENCE_LEVEL) last--
    if (first >= last) return { start: 0, end: Infinity }
    return {
      start: Math.max(0, first / buffer.sampleRate - TRIM_MARGIN),
      end: last / buffer.sampleRate + TRIM_MARGIN,
    }
  } catch {
    return { start: 0, end: Infinity } // can't decode here: play it whole
  }
}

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

  return {
    src: `data:audio/mpeg;base64,${audioContent}`,
    ...(await measureVoice(audioContent)),
  }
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

// A few samples of silence, played on each tap to unlock the player (see takeTurn)
const SILENCE =
  'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA=='

// One player for all speech. Safari (on iPhone especially) only lets audio play
// right after a tap, so a word read a few seconds later (like the 4th language
// on a noun card) would be blocked on a fresh <audio>. A player that already
// started playing during a tap may keep playing new sources afterwards.
let player: HTMLAudioElement | null = null
const getPlayer = () => (player ??= new Audio())

// Ends the word being played right now (resolves its wait in play)
let finishCurrent: (() => void) | null = null
// Goes up whenever new speech starts, so older speech knows to stop
let turn = 0

// Stops whatever is speaking and returns the new speech's turn.
// Called straight from a tap, so it also unlocks the player for this speech.
const takeTurn = () => {
  if ('audioSession' in navigator) {
    ;(
      navigator as unknown as { audioSession: { type: string } }
    ).audioSession.type = 'ambient'
  }

  finishCurrent?.()
  finishCurrent = null
  const audio = getPlayer()
  audio.src = SILENCE
  audio.play().catch(() => {})

  return ++turn
}

// auto: faster, and with the silence at both ends skipped
const play = async (
  text: string,
  lang: LanguageCodesType,
  myTurn: number,
  auto = false
) => {
  const clip = await fetchAudio(text, lang)
  if (myTurn !== turn) return // something else started speaking meanwhile

  const audio = getPlayer()
  await new Promise<void>((resolve) => {
    let watching = 0
    const finish = () => {
      cancelAnimationFrame(watching)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('error', finish)
      audio.removeEventListener('loadedmetadata', skipLead)
      if (finishCurrent === finish) finishCurrent = null
      resolve()
    }
    // A late 'ended' from the previous clip can arrive after the source changed;
    // only count it if this clip really is over
    const onEnded = () => {
      if (audio.ended) finish()
    }
    const skipLead = () => {
      audio.currentTime = clip.start
    }
    // Moves on as soon as the voice stops, instead of playing the silence after it
    const watchForEnd = () => {
      if (audio.currentTime >= clip.end) {
        audio.pause()
        finish()
      } else watching = requestAnimationFrame(watchForEnd)
    }
    finishCurrent = finish
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', finish)
    audio.src = clip.src
    // set after src: loading a new source resets the rate to the default
    audio.defaultPlaybackRate = audio.playbackRate = auto ? AUTO_RATE : 1
    if (auto) {
      audio.addEventListener('loadedmetadata', skipLead, { once: true })
      watching = requestAnimationFrame(watchForEnd)
    }
    // play() rejects (without firing error) when the browser blocks playback,
    // so finish here too or the speak buttons would stay disabled
    audio.play().catch(finish)
  })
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

// Auto-read: speaks each item in turn, faster and without the silence between
// them; stops early if other speech starts
export const speakInOrder = async (items: Speech[]) => {
  const myTurn = takeTurn()

  for (const { text, lang } of items) {
    if (myTurn !== turn) return
    try {
      await play(text, lang, myTurn, true)
    } catch (err) {
      console.error('Failed to fetch speech: ', err)
    }
  }
}
