import type { LanguageCodesType } from '@/assets/Flashcards/Flashcards.type'

// 'normal' for the speak buttons and example sentences (slower, easier to
// follow); 'fast' for the words read on a card's first flip. /api/tts turns these
// into Google's speed.
export type Speed = 'normal' | 'fast'

// speed: 'fast' unless given
export type Speech = { text: string; lang: LanguageCodesType; speed?: Speed }

// Read-aloud: silence (s) between one language's voice ending and the next starting
const GAP = 0.2
// Quieter than this counts as silence (-45 dB)
const SILENCE_LEVEL = 10 ** (-45 / 20)
// Kept either side of the voice (s) so the first and last sounds aren't clipped
const TRIM_MARGIN = 0.02

// ---------- fetching ----------

// Audio requested this session (base64 MP3), keyed by "speed:lang:text", so
// repeated taps (or a prefetch followed by a tap) don't call Google again
const audioCache = new Map<string, Promise<string>>()

// Asks our own /api/tts function for the audio; the API key stays on the server
const requestAudio = async (
  text: string,
  lang: LanguageCodesType,
  speed: Speed
) => {
  const response = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, lang, speed }),
  })
  if (!response.ok) {
    throw new Error(
      `TTS request failed (${response.status}): ${await response.text()}`
    )
  }

  const { audioContent } = (await response.json()) as { audioContent?: string }
  if (!audioContent) throw new Error('TTS response had no audio')
  return audioContent
}

const cached = <T>(
  cache: Map<string, Promise<T>>,
  key: string,
  load: () => Promise<T>
) => {
  let value = cache.get(key)
  if (!value) {
    value = load()
    // Forget failures so the next try asks again
    value.catch(() => cache.delete(key))
    cache.set(key, value)
  }
  return value
}

const fetchAudio = (text: string, lang: LanguageCodesType, speed: Speed) =>
  cached(audioCache, `${speed}:${lang}:${text}`, () =>
    requestAudio(text, lang, speed)
  )

// ---------- read-aloud (Web Audio) ----------
// Web Audio can start each clip at an exact moment, so the gap between
// languages is always GAP. A context resumed during a tap keeps running, so
// later words aren't blocked on iPhone either.

let context: AudioContext | null = null
const getContext = () => (context ??= new AudioContext())

// A decoded clip and where its voice starts and stops (s)
type Voice = { buffer: AudioBuffer; start: number; end: number }
const voiceCache = new Map<string, Promise<Voice>>()

const base64ToBytes = (base64: string) =>
  Uint8Array.from(atob(base64), (char) => char.charCodeAt(0))

const decodeVoice = async (base64: string): Promise<Voice> => {
  const buffer = await getContext().decodeAudioData(
    base64ToBytes(base64).buffer
  )
  const samples = buffer.getChannelData(0)
  let first = 0
  while (first < samples.length && Math.abs(samples[first]) < SILENCE_LEVEL)
    first++
  let last = samples.length - 1
  while (last > first && Math.abs(samples[last]) < SILENCE_LEVEL) last--
  if (first >= last) return { buffer, start: 0, end: buffer.duration }
  return {
    buffer,
    start: Math.max(0, first / buffer.sampleRate - TRIM_MARGIN),
    end: Math.min(buffer.duration, last / buffer.sampleRate + TRIM_MARGIN),
  }
}

const fetchVoice = ({ text, lang, speed = 'fast' }: Speech) =>
  cached(voiceCache, `${speed}:${lang}:${text}`, async () =>
    decodeVoice(await fetchAudio(text, lang, speed))
  )

// Fetch and decode the read-aloud ahead of time, so it starts without a wait
export const prefetchSpeech = (item: Speech) => {
  fetchVoice(item).catch(() => {})
}

// ---------- speak buttons (<audio>) ----------

// A few samples of silence, played on each tap to unlock the player (see takeTurn)
const SILENCE =
  'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA=='

// One player for all button speech. Safari (on iPhone especially) only lets
// audio play right after a tap; a player that started playing during a tap
// may keep playing new sources afterwards.
let player: HTMLAudioElement | null = null
const getPlayer = () => (player ??= new Audio())

// Stops whatever is speaking right now (resolves its wait)
let stopCurrent: (() => void) | null = null
// Goes up whenever new speech starts, so older speech knows to stop
let turn = 0

// Stops whatever is speaking and returns the new speech's turn.
// Called straight from a tap, so it also unlocks audio for this speech.
const takeTurn = () => {
  if ('audioSession' in navigator) {
    ;(
      navigator as unknown as { audioSession: { type: string } }
    ).audioSession.type = 'ambient'
  }

  stopCurrent?.()
  stopCurrent = null
  const audio = getPlayer()
  audio.src = SILENCE
  audio.play().catch(() => {})
  getContext()
    .resume()
    .catch(() => {})

  return ++turn
}

const play = async (text: string, lang: LanguageCodesType, myTurn: number) => {
  const base64 = await fetchAudio(text, lang, 'normal')
  if (myTurn !== turn) return // something else started speaking meanwhile

  const audio = getPlayer()
  await new Promise<void>((resolve) => {
    const finish = () => {
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('error', finish)
      if (stopCurrent === finish) stopCurrent = null
      resolve()
    }
    // A late 'ended' from the previous clip can arrive after the source changed;
    // only count it if this clip really is over
    const onEnded = () => {
      if (audio.ended) finish()
    }
    stopCurrent = finish
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', finish)
    audio.src = `data:audio/mpeg;base64,${base64}`
    // play() rejects (without firing error) when the browser blocks playback,
    // so finish here too or the speak buttons would stay disabled
    audio.play().catch(finish)
  })
}

// Stops whatever is being read or spoken, without starting anything new
export const stopSpeech = () => {
  stopCurrent?.()
  stopCurrent = null
  turn++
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

// Read-aloud: speaks each item in turn, faster, with only GAP of silence
// between them; stops early if other speech starts
export const speakInOrder = async (items: Speech[]) => {
  const myTurn = takeTurn()
  const ctx = getContext()
  const sources: AudioBufferSourceNode[] = []
  let stopped = false
  stopCurrent = () => {
    stopped = true
    sources.forEach((source) => source.stop())
  }

  // When the next voice may start (context time); 0 = as soon as it's ready
  let nextStart = 0
  let lastEnded: Promise<void> = Promise.resolve()
  for (const item of items) {
    let voice: Voice
    try {
      voice = await fetchVoice(item)
    } catch (err) {
      console.error('Failed to fetch speech: ', err)
      continue
    }
    if (stopped || myTurn !== turn) return

    const source = ctx.createBufferSource()
    source.buffer = voice.buffer
    source.connect(ctx.destination)
    lastEnded = new Promise((resolve) => (source.onended = () => resolve()))
    const length = voice.end - voice.start
    const when = Math.max(nextStart, ctx.currentTime + 0.02)
    source.start(when, voice.start, length)
    sources.push(source)
    nextStart = when + length + GAP
  }

  await lastEnded
  if (myTurn === turn) stopCurrent = null
}
