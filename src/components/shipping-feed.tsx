import { GitMerge, Rocket } from "lucide-react"
import { useEffect, useState } from "react"

import { github } from "@/data/profile"

// "What I'm shipping": read live from her GitHub profile README, whose list a daily GitHub
// Action rewrites from her releases and merged pull requests. If GitHub can't be reached the
// block simply doesn't appear.

type Item = { date: string; kind: "release" | "merge"; title: string; href: string; where: string; whereHref?: string }

const LINE =
  /^- \*\*(?<date>[^*]+)\*\* · (?<emoji>\S+) (?:Released|Merged) \[(?<title>[^\]]+)\]\((?<href>[^)]+)\) in (?:\[(?<where>[^\]]+)\]\((?<whereHref>[^)]+)\)|(?<whereText>.+))$/u

/** Pulls the items out of the README's shipping block. */
export function parseShipping(readme: string): Item[] {
  const block = readme.split("<!-- shipping:start -->")[1]?.split("<!-- shipping:end -->")[0] ?? ""
  return block
    .split("\n")
    .map((line) => LINE.exec(line.trim())?.groups)
    .filter((g): g is NonNullable<typeof g> => Boolean(g))
    .map((g) => ({
      date: g.date,
      kind: g.emoji.includes("🚀") ? "release" : "merge",
      title: g.title,
      href: g.href,
      where: g.where ?? g.whereText,
      whereHref: g.whereHref,
    }))
}

export function ShippingFeed() {
  const [items, setItems] = useState<Item[]>([])

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(github.readmeRaw, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.text() : ""))
      .then((text) => setItems(parseShipping(text).slice(0, 5)))
      .catch(() => {})
    return () => ctrl.abort()
  }, [])

  if (items.length === 0) return null

  return (
    <div>
      <h3 className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.15em] text-primary uppercase">
        <span className="relative flex size-2" aria-hidden="true">
          <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
          <span className="relative size-2 rounded-full bg-emerald-400" />
        </span>
        What I&apos;m shipping
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => {
          const Icon = item.kind === "release" ? Rocket : GitMerge
          return (
            <li key={item.href + item.where} className="flex gap-3 text-sm">
              <span className="w-12 shrink-0 pt-px font-mono text-xs text-muted-foreground">{item.date}</span>
              <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="min-w-0 text-pretty text-muted-foreground">
                <a href={item.href} target="_blank" rel="noreferrer" className="text-foreground hover:text-primary">
                  {item.title}
                </a>{" "}
                in{" "}
                {item.whereHref ? (
                  <a href={item.whereHref} target="_blank" rel="noreferrer" className="font-mono text-xs hover:text-primary">
                    {item.where}
                  </a>
                ) : (
                  item.where
                )}
              </span>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground/70">
        Live from my GitHub: a small script updates it every day.
      </p>
    </div>
  )
}
