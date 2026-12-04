# mprathi.com

**The personal website of a Technical Product Manager.** It's a fast, one-page portfolio, readable by AI assistants, running on a Cloudflare Worker.

**Live:** [mprathi.com](https://mprathi.com)

[![The home page of mprathi.com](docs/screenshot.png)](https://mprathi.com)

![React 19](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0f172a?logo=tailwindcss&logoColor=38bdf8)
![Bun](https://img.shields.io/badge/Bun-000?logo=bun&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-f38020?logo=cloudflare&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green)

## What's on it

- **Hero and "Previously at"**: role, focus areas, and the companies I've worked with.
- **Results I've delivered**: my strongest outcomes, one line each.
- **Experience, recommendations, What I do, How I work**: the story behind the résumé.
- **Technology**: my GitHub projects, a live "What I'm shipping" feed, and the tools I use.
- **Contact form**: messages arrive by email, and no email address appears on the page or in this code.

## What I decided

| Decision | Why |
|---|---|
| **One data file drives everything.** All content lives in [`src/data/profile.ts`](src/data/profile.ts). | Editing the site means editing one file, and the page, the AI files and the structured data can never disagree. |
| **Built for AI readers too.** `llms.txt`, a Markdown copy of the page, and schema.org JSON-LD. | Recruiters increasingly ask an AI assistant about a candidate instead of reading the page. Those assistants should get clean, accurate text. |
| **Pre-rendered HTML.** Every page is rendered at build time, then hydrated. | Text is in the HTML, so search engines and tools that don't run JavaScript still read it, and the first paint is fast. |
| **A contact form instead of an email address.** A Worker route sends mail through Cloudflare Email Routing. | No address to scrape. The recipient is a Worker secret, so it isn't in the repo either. |
| **Static assets plus a small Worker, on the free plan.** | It's fast worldwide, has nothing to patch, and costs nothing to run. |

## Built for AI readers

| What | Where | Why |
|---|---|---|
| `llms.txt` | [`/llms.txt`](https://mprathi.com/llms.txt) | A short guide in the [llms.txt](https://llmstxt.org) format: summary, experience, results, code, links |
| Markdown copy | [`/index.md`](https://mprathi.com/index.md), or `Accept: text/markdown` on `/` | The whole page as Markdown |
| Structured data | JSON-LD in the page | A schema.org `ProfilePage` about a `Person` |
| `robots.txt` | [`/robots.txt`](https://mprathi.com/robots.txt) | Welcomes the AI crawlers by name and points them at the files above |

Try it:

```bash
curl -H "Accept: text/markdown" https://mprathi.com/   # the page as Markdown
curl https://mprathi.com/llms.txt                      # the short guide
```

## Run it in 60 seconds

```bash
bun install
bun run dev      # the site and its Worker together, contact API included
```

Other commands: `bun test` (tests for the AI files and the Markdown check), `bun run lint`, and
`bun run build` (type-check, then build the page and the Worker into `.cloudflare/output/`).

## How it works

```
Browser ──► Cloudflare Worker (worker/index.ts)
              ├─ POST /api/contact     → validates the form, sends an email (SEND_EMAIL binding → CONTACT_TO secret)
              ├─ / with Accept: text/markdown → serves index.md
              └─ everything else       → static assets (ASSETS binding)
```

- `src/`: the React app. Sections are in `src/components/sections/`, and content is in `src/data/profile.ts`.
- `src/data/agent-files.ts`: builds `llms.txt`, `index.md` and the JSON-LD from the profile data (tested).
- `vite.config.ts`: one Vite build for the page and the Worker (Cloudflare's Vite plugin), plus two small plugins: one writes the AI files, the other pre-renders the page into `index.html`.
- `worker/index.ts`: the Worker. It handles the contact route, picks Markdown or HTML from the `Accept` header, and adds `Vary: Accept` so caches keep the two apart.
- `cloudflare.config.ts`: Worker settings: the custom domains, the assets binding, the email binding and the `CONTACT_TO` secret.

## Deploy

One-time setup: verify the destination address under **Email → Email Routing** in the Cloudflare
dashboard, then store it as a secret:

```bash
cf workers secrets update CONTACT_TO --worker mprathi --text <address>
```

After that:

```bash
bun run deploy   # type-check, then cf deploy (builds, uploads the assets and the Worker, attaches the domains)
```

## License

[MIT](LICENSE)
