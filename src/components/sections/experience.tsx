import { education, experience, type Experience as ExperienceItem } from "@/data/profile"
import { SectionHeading } from "@/components/section-heading"

function TimelineList({
  items,
  showPeriod = true,
}: {
  items: ExperienceItem[]
  showPeriod?: boolean
}) {
  return (
    <ol className="mt-8 space-y-8 border-l border-border">
      {items.map((item) => (
        <li key={`${item.org}-${item.role}`} className="relative pl-6">
          <span className="absolute top-1.5 left-[-4.5px] size-2 rounded-full bg-foreground" />
          <div className="flex items-start gap-3">
            {item.logo ? (
              <img
                src={item.logo}
                alt={`${item.org} logo`}
                className="mt-0.5 size-10 shrink-0 object-contain"
                loading="lazy"
              />
            ) : null}
            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-heading text-base font-medium">
                  {item.role ? `${item.role} · ${item.org}` : item.org}
                </h3>
                {showPeriod ? (
                  <span className="text-sm text-muted-foreground">
                    {item.period}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.description}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-16">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've worked"
        lead="Technical product and program roles at tech companies, a Big Four consulting firm, and startups."
      />
      <TimelineList items={experience} />

      <h3 className="mt-12 font-heading text-base font-medium tracking-tight">
        Education
      </h3>
      <TimelineList items={education} showPeriod={false} />
    </section>
  )
}
