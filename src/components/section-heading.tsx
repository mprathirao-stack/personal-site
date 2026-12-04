import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/** One heading style for every section: small blue label, big plain-English title, one short line. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  center = false,
  id,
  className,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  center?: boolean
  id?: string
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      <p className="text-[11px] font-semibold tracking-[0.15em] text-primary uppercase">{eyebrow}</p>
      <h2
        id={id}
        className="mt-2 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">{lead}</p>
      ) : null}
    </div>
  )
}
