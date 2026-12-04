import path from 'node:path'
import { createServer, defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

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
    generateBundle() {
      // Only for the browser build (the static assets), not the Worker build.
      if (this.environment.name !== 'client') return
      for (const [name, file] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName: name.slice(1), source: file.body() })
      }
    },
  }
}

// Pre-render the page into index.html at build time, so the text is in the HTML for search engines
// and tools that don't run JavaScript. The browser then hydrates it (src/main.tsx).
function prerender(): Plugin {
  return {
    name: 'prerender',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      async handler(html) {
        const mount = '<div id="root"></div>'
        if (!html.includes(mount)) throw new Error('prerender: index.html is missing an empty #root')
        // A throwaway Vite server, only to load the React app in Node and render it to a string.
        const server = await createServer({
          configFile: false,
          logLevel: 'error',
          appType: 'custom',
          server: { middlewareMode: true, hmr: false, ws: false },
          plugins: [react()],
          resolve: { alias: { '@': path.resolve(__dirname, './src') } },
        })
        try {
          const { render } = await server.ssrLoadModule('/src/entry-server.tsx')
          return html.replace(mount, `<div id="root">${render()}</div>`)
        } finally {
          await server.close()
        }
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), agentFiles(), prerender(), cloudflare()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
