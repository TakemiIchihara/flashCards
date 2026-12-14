import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync } from 'node:fs'
import path from 'path'

// Runs the Vercel functions in api/ during `npm run dev`, so /api/tts and
// /api/voice-samples work locally too (Vercel runs them when deployed).
// Each file's exported GET/POST gets a standard Request and returns a Response.
function apiFunctions(): Plugin {
  return {
    name: 'api-functions',
    apply: 'serve',
    configureServer(server) {
      // Server-only keys such as GOOGLE_TTS_API_KEY, from .env.local
      const env = loadEnv(server.config.mode, process.cwd(), '')
      for (const [key, value] of Object.entries(env)) process.env[key] ??= value

      server.middlewares.use(async (req, res, next) => {
        const name = req.url?.match(/^\/api\/([\w-]+)(?:[?#]|$)/)?.[1]
        const file = name && path.resolve(import.meta.dirname, `api/${name}.ts`)
        if (!file || !existsSync(file)) return next()
        try {
          const mod = await server.ssrLoadModule(file)
          const handler = mod[req.method ?? 'GET']
          if (typeof handler !== 'function') {
            res.statusCode = 405
            return res.end('Method not allowed')
          }
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)
          const headers = new Headers()
          for (const [key, value] of Object.entries(req.headers)) {
            if (typeof value === 'string') headers.set(key, value)
          }
          const response: Response = await handler(
            new Request(new URL(req.url!, 'http://localhost'), {
              method: req.method,
              headers,
              body: chunks.length ? Buffer.concat(chunks) : undefined,
            })
          )
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (e) {
          next(e)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), apiFunctions()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
})
