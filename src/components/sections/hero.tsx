import { motion } from "motion/react"
import { Mail } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { HeroField } from "@/components/graphics"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { cn } from "@/lib/utils"
import { github, profile } from "@/data/profile"
import { ContactDialog } from "@/components/sections/contact"
import { WorkedAt } from "@/components/sections/worked-at"

// The container itself never hides — it only coordinates the stagger timing
// for its *animated* children. The name and tagline render as plain, always-
// visible elements (see below) so they paint immediately instead of waiting
// on JS + a fade-in, which is what the largest-contentful-paint element needs.
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
}

const nameParts = profile.name.split(" ")
const firstName = nameParts[0]
const lastName = nameParts.slice(1).join(" ")

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex w-full flex-col justify-center overflow-hidden text-white"
    >
      <HeroField />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 pt-24 pb-14"
      >
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
          {/* Not animated: the photo is the largest thing on screen, so it shows at once (fast LCP). */}
          <div className="md:order-2">
            <div className="relative mx-auto w-56 sm:w-64 md:w-72">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[3rem] bg-primary/25 blur-3xl"
              />
              <img
                src={profile.photoUrl}
                alt={`Portrait of ${profile.name}`}
                width={576}
                height={720}
                decoding="async"
                fetchPriority="high"
                className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-[50%_25%] shadow-2xl ring-1 ring-white/20"
              />
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 md:order-1">
            <h1 className="font-heading text-[clamp(2.5rem,6.5vw,4.75rem)] leading-[0.95] font-semibold tracking-tight">
              {firstName}
              {lastName ? <span className="text-white/45"> {lastName}</span> : null}
            </h1>

            <div>
              <p className="font-heading text-[clamp(1.4rem,3vw,2rem)] leading-tight font-semibold tracking-tight text-primary">
                {profile.title}
              </p>
              <p className="mt-2 text-sm text-white/65">{profile.focus.join(" · ")}</p>
            </div>

            <motion.div variants={item} className="mt-2 flex flex-wrap items-center gap-3">
              <ContactDialog className={cn(buttonVariants({ variant: "default" }))}>
                <Mail data-icon="inline-start" />
                Contact me
              </ContactDialog>
              {[
                { name: "Connect on LinkedIn", href: profile.social.linkedin, photo: profile.linkedinAvatarUrl, Icon: LinkedinIcon },
                { name: "Code on GitHub", href: profile.social.github, photo: github.avatar_url, Icon: GithubIcon },
              ].map(({ name, href, photo, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-white/20 bg-white/5 py-1 pr-3.5 pl-1 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/15"
                >
                  <span className="relative">
                    <img src={photo} alt="" className="size-7 rounded-full object-cover object-top" />
                    <span className="absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full bg-[#0b1020] ring-1 ring-white/30">
                      <Icon className="size-2.5" />
                    </span>
                  </span>
                  {name}
                </a>
              ))}
            </motion.div>
          </div>
        </div>

        <motion.div variants={item} className="border-t border-white/10 pt-8">
          <WorkedAt />
        </motion.div>
      </motion.div>

    </section>
  )
}
