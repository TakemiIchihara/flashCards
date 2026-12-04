const VOICES = {
  DE: { languageCode: 'de-DE', name: 'de-DE-Chirp3-HD-Algieba' },
  CN: { languageCode: 'cmn-CN', name: 'cmn-CN-Chirp3-HD-Iapetus' },
  IT: { languageCode: 'it-IT', name: 'it-IT-Chirp3-HD-Iapetus' },
  KR: { languageCode: 'ko-KR', name: 'ko-KR-Chirp3-HD-Iapetus' },
  JP: { languageCode: 'ja-JP', name: 'ja-JP-Chirp3-HD-Alnilam' },
} as const

export async function POST(req: Request) {
  const { text, lang } = (await req.json()) as { text?: unknown; lang?: string }
  const voice = VOICES[lang as keyof typeof VOICES]
  //turn down off requests so strangers cannot use this as free TTS
  if (!voice || typeof text != 'string' || text.length > 200) {
    return new Response('Bad request', { status: 400 })
  }
  const r = await fetch(
    `https://texttospeech.googleapis.com/v1/text:synthesize?key=${process.env.GOOGLE_TTS_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text },
        voice,
        audioConfig: { audioEncoding: 'MP3', speakingRate: 0.9 },
      }),
    }
  )
  return new Response(await r.text(), { status: r.status })
}
