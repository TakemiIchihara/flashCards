import { TTS_ALLOWLIST } from '../server/ttsAllowlist.js'

const VOICES = {
  DE: { languageCode: 'de-DE', name: 'de-DE-Chirp3-HD-Algieba' },
  CN: { languageCode: 'cmn-CN', name: 'cmn-CN-Chirp3-HD-Iapetus' },
  IT: { languageCode: 'it-IT', name: 'it-IT-Chirp3-HD-Iapetus' },
  ES: { languageCode: 'es-ES', name: 'es-ES-Chirp3-HD-Iapetus' },
  KR: { languageCode: 'ko-KR', name: 'ko-KR-Chirp3-HD-Iapetus' },
  JP: { languageCode: 'ja-JP', name: 'ja-JP-Chirp3-HD-Alnilam' },
} as const

// How fast Google reads: the speak buttons use the slower 'normal' speed, the
// read-aloud on a card's first flip uses 'fast'. Only these two are accepted.
const SPEAKING_RATES = { normal: 0.9, fast: 1.15 } as const

// Every text a card can speak, per language (generated from the decks at build time)
const ALLOWED = new Map(
  Object.entries(TTS_ALLOWLIST).map(([lang, texts]) => [lang, new Set(texts)])
)

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    text?: unknown
    lang?: string
    speed?: string
  }
  const { text, lang, speed = 'normal' } = body
  const speakingRate = Object.hasOwn(SPEAKING_RATES, speed)
    ? SPEAKING_RATES[speed as keyof typeof SPEAKING_RATES]
    : undefined
  const voice = VOICES[lang as keyof typeof VOICES]
  if (!voice || !speakingRate || typeof text !== 'string') {
    return new Response('Bad request', { status: 400 })
  }
  // Only text that appears on a card, so strangers can't use this as a free TTS service
  if (!ALLOWED.get(lang!)?.has(text)) {
    return new Response('Text is not on any card', { status: 403 })
  }
  const r = await fetch(
    `https://texttospeech.googleapis.com/v1/text:synthesize?key=${process.env.GOOGLE_TTS_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text },
        voice,
        audioConfig: { audioEncoding: 'MP3', speakingRate },
      }),
    }
  )
  return new Response(await r.text(), { status: r.status })
}
