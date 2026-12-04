import type { LanguageCodesType } from '@/assets/Flashcards/Flashcards.type'

// Audio already fetched this session, keyed by "lang:text", so repeated taps don't call Google again
const audioCache = new Map<string, string>()

// Asks our own /api/tts function for the audio; the API key stays on the server
const fetchAudio = async (text: string, lang: LanguageCodesType) => {
  const cacheKey = `${lang}:${text}`
  const cached = audioCache.get(cacheKey)
  if (cached) return cached

  const response = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, lang }),
  })
  if (!response.ok) {
    throw new Error(`TTS request failed (${response.status}): ${await response.text()}`)
  }

  const { audioContent } = (await response.json()) as { audioContent?: string }
  if (!audioContent) throw new Error('TTS response had no audio')

  const src = `data:audio/mpeg;base64,${audioContent}`
  audioCache.set(cacheKey, src)
  return src
}

export const speak = async (
  word: string | undefined,
  speechLang: LanguageCodesType,
  onStart?: () => void,
  onEnd?: () => void
) => {
  if (!word) return

  if ('audioSession' in navigator) {
    ;(
      navigator as unknown as { audioSession: { type: string } }
    ).audioSession.type = 'ambient'
  }

  onStart?.()

  try {
    const audio = new Audio(await fetchAudio(word, speechLang))

    await new Promise<void>((resolve) => {
      audio.onended = () => resolve()
      audio.onerror = () => resolve()
      // play() rejects (without firing onerror) when the browser blocks playback,
      // so resolve here too or the speak buttons would stay disabled
      audio.play().catch(() => resolve())
    })
  } catch (err) {
    console.error('Failed to fetch speech: ', err)
  } finally {
    onEnd?.()
  }
}
