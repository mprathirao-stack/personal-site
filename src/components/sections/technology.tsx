import { ArrowUpRight, BadgeCheck } from "lucide-react"

import { GithubIcon } from "@/components/icons"
import { SectionHeading } from "@/components/section-heading"
import { ShippingFeed } from "@/components/shipping-feed"
import { TechChip, TechIcon } from "@/components/tech-icon"
import { codeOnGitHub, github, laurels, profile, technology, toolsILove } from "@/data/profile"

const repoUrl = (name: string) => `https://github.com/${github.login}/${name}`
/** "https://s3.mprathi.com" → "s3.mprathi.com", the address shown on the button. */
const hostOf = (url: string) => new URL(url).host

/** The technical side, after the business case: the tools she uses, then code she has built. */
export function Technology() {
  return (
    <section id="technology" className="mx-auto max-w-4xl px-6 py-16">
      <SectionHeading
        eyebrow="Technology"
        title="The technology behind my work"
        lead="I'm a product manager who codes. Here are the tools I use, what I've shipped lately, and the projects I build to stay hands-on."
      />

      <a
        href={profile.social.github}
        target="_blank"
        rel="noreferrer"
        className="group mt-8 flex items-center gap-4 rounded-3xl border border-border/60 bg-card p-4 pr-5 transition-colors hover:border-primary/30 sm:p-5"
      >
        <span className="relative shrink-0">
          <img
            src={github.avatar_url}
            alt=""
            className="size-14 rounded-full object-cover ring-2 ring-border sm:size-16"
            loading="lazy"
          />
          <span className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full bg-foreground text-background ring-2 ring-card">
            <GithubIcon className="size-3.5" />
          </span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-sm text-foreground">@{github.login}</span>
          <span className="mt-0.5 block text-sm text-muted-foreground text-pretty">
            {github.bio}
          </span>
        </span>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm transition-colors group-hover:border-foreground/30 group-hover:bg-muted sm:inline-flex">
          Follow on GitHub
          <ArrowUpRight className="size-3.5" />
        </span>
      </a>

      <img
        src="/github/banner.svg"
        alt="Three roles drawn as small charts (cloud cost, controls and audit, finance data), and a terminal running my projects: a payment reconciliation in Python and a TypeScript app's tests and API."
        width={1200}
        height={716}
        loading="lazy"
        className="mt-6 w-full"
      />

      <div className="mt-12 grid gap-10 md:grid-cols-[1.15fr_1fr]">
        <div>
          <h3 className="text-[11px] font-semibold tracking-[0.15em] text-primary uppercase">
            Tools I work with
          </h3>
          <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-[7.5rem_1fr]">
            {technology.map((row) => (
              <div key={row.group} className="contents">
                <dt className="pt-1 text-sm text-muted-foreground">{row.group}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {row.items.map((tool) => (
                    <TechChip key={tool} name={tool} link />
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="space-y-10">
          {laurels.certifications.map((cert) => {
            const body = (
              <>
                <img
                  src={cert.badge}
                  alt={`${cert.name} badge`}
                  width={340}
                  height={340}
                  loading="lazy"
                  className="size-24 shrink-0 drop-shadow-lg"
                />
                <span className="min-w-0">
                  <span className="text-[11px] font-semibold tracking-[0.15em] text-primary uppercase">
                    Certified
                  </span>
                  <span className="mt-1 block font-heading text-base font-semibold tracking-tight text-foreground">
                    {cert.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    Issued by {cert.issuer}
                  </span>
                  {cert.verifyUrl ? (
                    <span className="mt-2 inline-flex items-center gap-1 text-sm text-primary">
                      <BadgeCheck className="size-4" />
                      Verify on Credly
                    </span>
                  ) : null}
                </span>
              </>
            )
            const cls = "flex items-center gap-5 rounded-3xl border border-border/60 bg-card p-5"
            return cert.verifyUrl ? (
              <a
                key={cert.name}
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className={`${cls} transition-colors hover:border-primary/30`}
              >
                {body}
              </a>
            ) : (
              <div key={cert.name} className={cls}>
                {body}
              </div>
            )
          })}
          <ShippingFeed />
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-[11px] font-semibold tracking-[0.15em] text-primary uppercase">
          Tools I love, because they make my life easier
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {toolsILove.map((tool) => (
            <li key={tool.name}>
              <a
                href={tool.href}
                target="_blank"
                rel="noreferrer"
                className="block h-full rounded-2xl border border-border/60 bg-card p-4 transition-colors hover:border-primary/30"
              >
                <span className="flex items-center gap-2 font-mono text-sm font-semibold text-foreground">
                  <TechIcon name={tool.name} className="size-4 h-4" />
                  {tool.name}
                </span>
                <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground text-pretty">
                  {tool.why}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div id="code" className="mt-14 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h3 className="font-heading text-2xl font-semibold tracking-tight">
            Projects I&apos;ve built
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
            Small, working projects based on problems I&apos;ve owned: cloud cost, financial-data
            controls, and AI-assisted matching. Each has tests, CI, and a write-up of the decisions
            behind it.
          </p>
        </div>
        <a
          href={profile.social.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-foreground/30 hover:bg-muted"
        >
          <GithubIcon className="size-4" />
          All repositories
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {codeOnGitHub.map((repo) => (
          <article
            key={repo.name}
            className="group flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
          >
            <a
              href={repo.liveUrl}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="overflow-hidden border-b border-border/60"
            >
              <img
                src={`/code/${repo.name}.webp`}
                alt=""
                width={960}
                height={480}
                loading="lazy"
                className="aspect-[2/1] w-full object-cover"
              />
            </a>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-primary uppercase">
                {repo.kind}
              </p>
              <h3 className="font-heading text-lg font-semibold tracking-tight">{repo.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{repo.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {repo.stack.map((tech) => (
                  <TechChip
                    key={tech}
                    name={tech}
                    className="bg-transparent text-[11px] text-muted-foreground"
                  />
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-2 pt-3">
                <a
                  href={repo.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${repo.title}: live demo at ${hostOf(repo.liveUrl)}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  Live demo · {hostOf(repo.liveUrl)}
                  <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href={repoUrl(repo.name)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${repo.title}: code on GitHub`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-foreground/30 hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <GithubIcon className="size-4" />
                  Code on GitHub
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
