import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { profile } from "@/data/profile"

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Recommendations" },
  { href: "#what-i-do", label: "What I do" },
  { href: "#technology", label: "Technology" },
  { href: "#contact", label: "Contact" },
]

export function NavMenu() {
  const [open, setOpen] = useState(false)
  const [activeHref, setActiveHref] = useState("")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border/60 bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-heading text-sm font-semibold tracking-tight text-white transition-opacity hover:opacity-80"
        >
          <img src="/logo.svg" alt="" width={24} height={24} className="size-6" />
          {profile.name}
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeHref === link.href ? "true" : undefined}
              className={cn(
                "rounded-full px-3 py-1.5 text-[13px] transition-colors",
                activeHref === link.href
                  ? "bg-white/10 text-white"
                  : "text-white/65 hover:bg-white/5 hover:text-white"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            aria-label="Open navigation menu"
            className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition-colors hover:bg-black/50 md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </PopoverTrigger>
          <PopoverContent>
            <nav className="flex flex-col">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm transition-colors",
                    activeHref === link.href
                      ? "bg-primary/10 text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  )
}
