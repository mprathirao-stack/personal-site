import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { jsonLdScript, llmsTxt, profileMarkdown } from './src/data/agent-files.ts'

// Files for AI readers, built from src/data/profile.ts: /llms.txt, /index.md and the
// page's JSON-LD (which replaces the <!-- json-ld --> marker in index.html).
function agentFiles(): Plugin {
  const today = () => new Date().toISOString().slice(0, 10)
  const files = {
    '/llms.txt': { type: 'text/plain; charset=utf-8', body: () => llmsTxt(today()) },
    '/index.md': { type: 'text/markdown; charset=utf-8', body: () => profileMarkdown(today()) },
  }
  return {
    name: 'agent-files',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files[(req.url ?? '').split('?')[0] as keyof typeof files]
        if (!file) return next()
        res.setHeader('Content-Type', file.type)
        res.end(file.body())
      })
    },
    transformIndexHtml(html) {
      if (!html.includes('<!-- json-ld -->')) throw new Error('index.html is missing <!-- json-ld -->')
      return html.replace('<!-- json-ld -->', jsonLdScript(today()))
    },
    generateBundle(options) {
      // Only for the browser build, not the server-render build that prerendering uses.
      if (options.dir && !options.dir.endsWith('dist')) return
      for (const [name, file] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName: name.slice(1), source: file.body() })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), agentFiles()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
