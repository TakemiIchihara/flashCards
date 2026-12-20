// Backs the /voice-samples developer page with the server's Google key, so the
// page needs no key of its own.
//   GET  -> every voice for the languages below, with each language's sample text
//   POST { name } -> that voice reading its language's sample text (MP3, base64)
// Only the fixed sample texts can be read, so strangers can't use this as a
// free TTS service.

const BASE = 'https://texttospeech.googleapis.com/v1'
const KEY = () => encodeURIComponent(process.env.GOOGLE_TTS_API_KEY ?? '')

const LANGS = [
  {
    label: 'German',
    codes: ['de-DE'],
    text: 'Hallo! Willkommen. Wie gefällt dir diese Stimme?',
  },
  {
    label: 'Chinese',
    codes: ['cmn-CN', 'cmn-TW'],
    text: '你好！欢迎。你喜欢这个声音吗？',
  },
  {
    label: 'Korean',
    codes: ['ko-KR'],
    text: '안녕하세요! 환영합니다. 이 목소리가 마음에 드세요?',
  },
  {
    label: 'Italian',
    codes: ['it-IT'],
    text: 'Ciao! Benvenuto. Ti piace questa voce?',
  },
  {
    label: 'Spanish',
    codes: ['es-ES', 'es-US'],
    text: '¡Hola! Bienvenido. ¿Te gusta esta voz?',
  },
  {
    label: 'Japanese',
    codes: ['ja-JP'],
    text: 'こんにちは！ようこそ。この声はいかがですか？',
  },
  {
    label: 'English',
    codes: ['en-US', 'en-GB'],
    text: 'Hello! Welcome. How do you like this voice?',
  },
]

type GoogleVoice = { name: string; ssmlGender?: string }

const json = (body: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(body), {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })

export async function GET() {
  try {
    const langs = await Promise.all(
      LANGS.map(async ({ label, codes, text }) => {
        const perCode = await Promise.all(
          codes.map(async (code) => {
            const r = await fetch(
              `${BASE}/voices?languageCode=${code}&key=${KEY()}`
            )
            const d = (await r.json()) as {
              voices?: GoogleVoice[]
              error?: { message?: string }
            }
            if (!r.ok) throw new Error(d.error?.message || r.statusText)
            return (d.voices ?? []).map((v) => ({
              code,
              name: v.name,
              gender: (v.ssmlGender ?? '').toLowerCase(),
            }))
          })
        )
        return { label, codes, text, voices: perCode.flat() }
      })
    )
    // Google's voice list changes rarely: let the CDN keep it for a day
    return json(
      { langs },
      { headers: { 'Cache-Control': 's-maxage=86400, stale-while-revalidate' } }
    )
  } catch (e) {
    return json(
      { error: e instanceof Error ? e.message : String(e) },
      { status: 502 }
    )
  }
}

export async function POST(req: Request) {
  const { name } = (await req.json().catch(() => ({}))) as { name?: unknown }
  // "de-DE-Chirp3-HD-Aoede" -> language code "de-DE"
  const code =
    typeof name === 'string' ? name.split('-').slice(0, 2).join('-') : ''
  const lang = LANGS.find((l) => l.codes.includes(code))
  if (!lang || !/^[A-Za-z0-9-]+$/.test(name as string)) {
    return json({ error: 'Unknown voice' }, { status: 400 })
  }
  const r = await fetch(`${BASE}/text:synthesize?key=${KEY()}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      input: { text: lang.text },
      voice: { languageCode: code, name },
      audioConfig: { audioEncoding: 'MP3' },
    }),
  })
  return new Response(await r.text(), {
    status: r.status,
    headers: { 'Content-Type': 'application/json' },
  })
}
