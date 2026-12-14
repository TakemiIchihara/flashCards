import { useEffect, useMemo, useRef, useState } from 'react'

// Developer page: every Google TTS voice for the app's languages, each with a
// Play button. /api/voice-samples lists the voices and reads the samples with
// the server's key, so nothing needs to be typed in here.

type Voice = { lang: string; code: string; name: string; gender: string }
type Lang = { label: string; codes: string[]; text: string }
type LangWithVoices = Lang & { voices: Omit<Voice, 'lang'>[] }

const API = '/api/voice-samples'

// "de-DE-Chirp3-HD-Aoede" -> "Chirp3-HD"; "ja-JP-Neural2-B" -> "Neural2"
const voiceType = (name: string) => {
  const parts = name.split('-').slice(2)
  return parts.length > 1 ? parts.slice(0, -1).join('-') : parts[0] || 'Other'
}

const errorText = (e: unknown) => (e instanceof Error ? e.message : String(e))

export function VoiceSamples() {
  const [langs, setLangs] = useState<Lang[]>([])
  const [voices, setVoices] = useState<Voice[]>([])
  const [typeFilter, setTypeFilter] = useState('')
  const [status, setStatus] = useState({ msg: '', error: false })
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null) // voice being fetched
  const [playingId, setPlayingId] = useState<string | null>(null)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const cache = useRef(new Map<string, string>())

  const types = useMemo(
    () => [...new Set(voices.map((v) => voiceType(v.name)))].sort(),
    [voices]
  )

  async function loadVoices() {
    setLoading(true)
    setStatus({ msg: 'Loading voices…', error: false })
    try {
      const r = await fetch(API)
      const d = (await r.json().catch(() => ({}))) as {
        langs?: LangWithVoices[]
        error?: string
      }
      if (!r.ok || !d.langs) {
        throw new Error(
          d.error || (r.ok ? `${API} did not return voice data` : r.statusText)
        )
      }
      setLangs(
        d.langs.map(({ label, codes, text }) => ({ label, codes, text }))
      )
      const all = d.langs.flatMap((l) =>
        l.voices.map((v) => ({ ...v, lang: l.label }))
      )
      setVoices(all)
      setStatus({ msg: `${all.length} voices loaded.`, error: false })
    } catch (e) {
      setStatus({ msg: `Could not load voices: ${errorText(e)}`, error: true })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadVoices()
    return () => audioRef.current?.pause()
  }, [])

  function stop() {
    audioRef.current?.pause()
    audioRef.current = null
    setPlayingId(null)
  }

  async function play(v: Voice) {
    if (playingId === v.name) return stop()
    stop()
    setBusyId(v.name)
    try {
      let b64 = cache.current.get(v.name)
      if (!b64) {
        const r = await fetch(API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: v.name }),
        })
        const d = (await r.json().catch(() => ({}))) as {
          audioContent?: string
          error?: { message?: string } | string
        }
        if (!r.ok || !d.audioContent) {
          const err = typeof d.error === 'string' ? d.error : d.error?.message
          throw new Error(err || r.statusText)
        }
        b64 = d.audioContent
        cache.current.set(v.name, b64)
      }
      const audio = new Audio(`data:audio/mp3;base64,${b64}`)
      audio.onended = () => setPlayingId(null)
      audioRef.current = audio
      setPlayingId(v.name)
      await audio.play()
      setStatus({ msg: '', error: false })
    } catch (e) {
      setPlayingId(null)
      setStatus({ msg: `${v.name}: ${errorText(e)}`, error: true })
    } finally {
      setBusyId(null)
    }
  }

  function exportCsv() {
    const rows = [
      ['language', 'language_code', 'voice_name', 'gender', 'type'],
    ].concat(
      voices.map((v) => [v.lang, v.code, v.name, v.gender, voiceType(v.name)])
    )
    const csv = '﻿' + rows.map((r) => r.join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(
      new Blob([csv], { type: 'text/csv;charset=utf-8' })
    )
    a.download = 'google-tts-voices.csv'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const field =
    'rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto max-w-3xl px-4 pt-6 pb-16">
        <h1 className="text-2xl font-semibold">
          Google Cloud TTS voice tester
        </h1>
        <p className="mb-5 text-slate-600 dark:text-slate-400">
          Press Play to hear each voice read its language's sample sentence.
        </p>

        <div className="flex items-center gap-3">
          <p
            role="status"
            className={`min-h-[1.5rem] text-sm ${status.error ? 'text-red-700 dark:text-red-400' : 'text-slate-600 dark:text-slate-400'}`}
          >
            {status.msg}
          </p>
          {status.error && !loading && voices.length === 0 && (
            <button
              onClick={() => loadVoices()}
              className="rounded-md border border-blue-700 px-3 py-1 text-sm text-blue-700 hover:bg-blue-50 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-blue-400 dark:text-blue-400 dark:hover:bg-slate-800"
            >
              Try again
            </button>
          )}
        </div>

        {voices.length > 0 && (
          <div className="mb-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <label htmlFor="type">Voice type</label>
            <select
              id="type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className={field}
            >
              <option value="">All</option>
              {types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <button
              onClick={exportCsv}
              className="rounded-md border border-blue-700 px-3 py-2 text-blue-700 hover:bg-blue-50 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-blue-400 dark:text-blue-400 dark:hover:bg-slate-800"
            >
              Export CSV
            </button>
          </div>
        )}

        <div className="space-y-3">
          {langs.map((lang, i) => {
            const list = voices.filter(
              (v) =>
                v.lang === lang.label &&
                (!typeFilter || voiceType(v.name) === typeFilter)
            )
            if (!list.length) return null
            return (
              <details
                key={lang.label}
                open={i === 0}
                className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <summary className="cursor-pointer px-4 py-3 font-semibold">
                  {lang.label} ({list.length})
                </summary>
                <div className="px-4 pb-4">
                  <p className="mb-2 text-sm text-slate-600 dark:text-slate-400">
                    {lang.text}
                  </p>
                  <ul>
                    {list.map((v) => (
                      <li
                        key={v.name}
                        className="flex items-center gap-3 border-t border-slate-200 py-2 dark:border-slate-800"
                      >
                        <span className="min-w-0 flex-1 break-words">
                          {v.name}
                        </span>
                        <span className="text-sm whitespace-nowrap text-slate-500 dark:text-slate-400">
                          {v.gender}
                        </span>
                        <button
                          onClick={() => play(v)}
                          disabled={busyId === v.name}
                          className={`w-20 rounded-md border border-blue-700 px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-blue-400 ${
                            playingId === v.name
                              ? 'text-blue-700 dark:text-blue-400'
                              : 'bg-blue-700 text-white dark:bg-blue-400 dark:text-slate-900'
                          }`}
                        >
                          {busyId === v.name
                            ? '…'
                            : playingId === v.name
                              ? 'Stop'
                              : 'Play'}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            )
          })}
        </div>
      </main>
    </div>
  )
}

export default VoiceSamples
