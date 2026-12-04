import { about, profile } from "@/data/profile"
import { SectionHeading } from "@/components/section-heading"

const firstName = profile.name.split(" ")[0]
const LOOKING = "I'm looking for my next full-time role"

/** A paragraph with the job-search sentence highlighted, if it has one. */
function Paragraph({ text }: { text: string }) {
  const at = text.indexOf(LOOKING)
  if (at === -1) return <p>{text}</p>
  return (
    <p>
      {text.slice(0, at)}
      <mark className="rounded-md bg-transparent bg-gradient-to-r from-primary/25 to-primary/10 px-1.5 py-0.5 font-semibold text-foreground [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
        {LOOKING}
      </mark>
      {text.slice(at + LOOKING.length)}
    </p>
  )
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-16">
      <SectionHeading eyebrow="About" title="A quick introduction" />
      <p className="mt-6 text-xl leading-relaxed text-foreground text-pretty">
        Hi, I&apos;m {firstName}{" "}
        <span className="text-muted-foreground">(pronounced {about.pronunciation})</span>. Thanks
        for visiting.
      </p>
      <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
        {about.bio.map((paragraph) => (
          <Paragraph key={paragraph.slice(0, 24)} text={paragraph} />
        ))}
      </div>
      {profile.location ? (
        <p className="mt-4 text-sm text-muted-foreground">Based in {profile.location}</p>
      ) : null}
    </section>
  )
}
