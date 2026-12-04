import { Bot, Mail } from "lucide-react"

import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { profile } from "@/data/profile"
import { siClaude } from "simple-icons"

// "Ask an AI about me": opens ChatGPT or Claude with a question that points it at /llms.txt.
const AI_PROMPT =
  "Read https://mprathi.com/llms.txt and give me a short summary of Manasa Prathi's experience, results, and the kinds of technical program and product roles she fits."
const askAi = [
  {
    name: "ChatGPT",
    href: `https://chatgpt.com/?q=${encodeURIComponent(AI_PROMPT)}`,
    logo: <img src="/logos/ai/chatgpt.svg" alt="" className="size-4 rounded-[4px]" />,
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${encodeURIComponent(AI_PROMPT)}`,
    logo: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill={`#${siClaude.hex}`}>
        <path d={siClaude.path} />
      </svg>
    ),
  },
]
const linkClass =
  "underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground/40"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>
          © {year} {profile.name}
        </p>
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            aria-label="Contact"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:bg-muted hover:text-foreground"
          >
            <Mail className="size-4" />
          </a>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:bg-muted hover:text-foreground"
          >
            <GithubIcon className="size-4" />
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:bg-muted hover:text-foreground"
          >
            <LinkedinIcon className="size-4" />
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-6 pb-10">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-border/60 px-4 py-3 text-xs text-muted-foreground">
          <Bot className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="font-medium text-foreground">Built for AI assistants too.</span>
          <span>
            <a href="/llms.txt" className={linkClass}>llms.txt</a>
            {" · "}
            <a href="/index.md" className={linkClass}>Markdown</a>
            {" · "}
            <a
              href="https://search.google.com/test/rich-results?url=https%3A%2F%2Fmprathi.com%2F"
              target="_blank"
              rel="noreferrer"
              title="See the structured data Google reads from this page"
              className={linkClass}
            >
              schema.org data
            </a>
          </span>
          <span className="whitespace-nowrap sm:ml-auto">
            Ask an AI about me:{" "}
            {askAi.map((ai, i) => (
              <span key={ai.name}>
                {i > 0 ? " · " : null}
                <a
                  href={ai.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkClass} inline-flex items-center gap-1.5 align-middle`}
                >
                  {ai.logo}
                  {ai.name}
                </a>
              </span>
            ))}
          </span>
        </p>
      </div>
    </footer>
  )
}
