import { ArrowUpRight } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { SectionHeading } from "@/components/section-heading"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { testimonials, type Testimonial } from "@/data/profile"

// Recommendations from LinkedIn. Each card leads with one line copied word for word from the
// recommendation (like Charma's and Going's testimonials); clicking anywhere on the card
// opens the full text in a dialog, so every card stays the same size.

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")

/** The pull line in quotes, with "…" where it stops mid-sentence. */
function Pull({ text, className }: { text: string; className: string }) {
  const ends = /[.!?]$/.test(text)
  return (
    <blockquote className={className}>
      &ldquo;{text}
      {ends ? "" : "…"}&rdquo;
    </blockquote>
  )
}

function Person({ item }: { item: Testimonial }) {
  return (
    <div className="flex items-center gap-3">
      <span className="relative inline-flex shrink-0">
        <Avatar className="size-10">
          <AvatarImage src={item.avatar} alt={item.name} />
          <AvatarFallback>{initials(item.name)}</AvatarFallback>
        </Avatar>
        {item.companyLogo ? (
          <img
            src={item.companyLogo}
            alt=""
            className="absolute -right-1 -bottom-1 size-4 rounded-full bg-white object-cover ring-2 ring-background"
            loading="lazy"
          />
        ) : null}
      </span>
      <div className="min-w-0">
        <p className="font-heading text-sm font-medium">{item.name}</p>
        {item.title ? <p className="text-xs text-muted-foreground">{item.title}</p> : null}
        <p className="text-xs text-muted-foreground/70">{item.relationship}</p>
      </div>
    </div>
  )
}

function FullText({ item }: { item: Testimonial }) {
  return (
    <Dialog>
      <DialogTrigger className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-primary transition-colors group-hover:text-primary/80 focus-visible:outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-primary">
        Read full recommendation
        <ArrowUpRight className="size-4" />
      </DialogTrigger>
      <DialogContent className="max-h-[85svh] max-w-xl overflow-y-auto">
        <DialogTitle className="pr-8">
          <Person item={item} />
        </DialogTitle>
        <DialogDescription className="sr-only">Full recommendation from {item.name}</DialogDescription>
        <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-foreground/85 text-pretty">
          {item.quote.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">From LinkedIn, quoted in full.</p>
      </DialogContent>
    </Dialog>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-4xl px-6 py-16">
      <SectionHeading
        eyebrow="Recommendations"
        title="What people say about me"
        lead="From managers, mentors, and colleagues, on LinkedIn."
      />

      <div className="mt-8 grid auto-rows-fr gap-5 sm:grid-cols-2">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="group relative flex cursor-pointer flex-col rounded-3xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/30"
          >
            <Pull
              text={item.pull}
              className="font-heading text-lg leading-snug font-medium tracking-tight text-foreground text-pretty"
            />
            <div className="mt-auto pt-5">
              <Person item={item} />
              <div className="mt-5 border-t border-border/60 pt-4">
                <FullText item={item} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
