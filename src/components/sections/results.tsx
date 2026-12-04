import { SectionHeading } from "@/components/section-heading"
import { topWins } from "@/data/profile"

/** "Results I've delivered": company logo, big number, one plain line (like Front's and Loom's results rows). */
export function Results() {
  return (
    <section id="results" aria-labelledby="results-title" className="mx-auto max-w-4xl px-6 py-16">
      <SectionHeading id="results-title" eyebrow="Results" title="Results I've delivered" center />
      <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border/60">
        {topWins.map((win) => (
          <li key={win.where} className="flex flex-col items-center px-6 text-center">
            <span className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <img src={win.logo} alt="" className="h-5 w-auto max-w-6 object-contain" loading="lazy" />
              {win.where}
            </span>
            <p
              className={`mt-5 flex h-12 items-end font-heading font-semibold tracking-tight whitespace-nowrap text-foreground tabular-nums ${
                win.stat.length > 4 ? "text-4xl" : "text-5xl"
              }`}
            >
              {win.stat}
            </p>
            <p className="mt-1 text-sm font-medium text-primary">{win.unit}</p>
            <p className="mt-4 max-w-[17rem] text-sm leading-relaxed text-muted-foreground text-pretty">
              {win.line}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
