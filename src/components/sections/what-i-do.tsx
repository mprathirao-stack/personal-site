import { SectionHeading } from "@/components/section-heading"
import { howIWork, whatIDo } from "@/data/profile"

/** The business case: three problems she solves, the projects she led for each, and how she works. */
export function WhatIDo() {
  return (
    <section id="what-i-do" className="mx-auto max-w-4xl px-6 py-16">
      <SectionHeading
        eyebrow="What I do"
        title="The problems I solve"
        lead="Three kinds of work I've led for years, and the projects behind each."
      />

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {whatIDo.map((area) => (
          <article
            key={area.title}
            className="flex flex-col rounded-3xl border border-border/60 bg-card p-6"
          >
            <h3 className="font-heading text-lg font-semibold tracking-tight">{area.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground/90 text-pretty">{area.what}</p>
            <p className="mt-5 text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              Projects I led
            </p>
            <ul className="mt-3 space-y-4">
              {area.projects.map((project) => (
                <li key={project.name} className="flex gap-2.5">
                  <img
                    src={project.logo}
                    alt={project.where}
                    title={project.where}
                    className="mt-0.5 size-4 shrink-0 object-contain"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">{project.name}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground text-pretty">
                      {project.line}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <SectionHeading
        id="how-i-work"
        eyebrow="Principles"
        title="How I work"
        lead="Five rules I lead by, and where I've put each one to work."
        className="mt-20"
      />
      <div className="mt-8">
        <ol className="divide-y divide-border/60">
          {howIWork.map((rule, i) => (
            <li key={rule.line} className="flex items-baseline gap-6 py-5 first:pt-0 last:pb-0">
              <span className="w-7 shrink-0 font-mono text-sm text-primary tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block font-heading text-2xl leading-snug font-medium tracking-tight text-foreground text-balance sm:text-[1.7rem]">
                  {rule.line}
                </span>
                <span className="mt-1.5 block text-[15px] leading-relaxed text-muted-foreground text-pretty">
                  {rule.proof}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>

    </section>
  )
}
