import { SiteFooter } from "@/components/site-footer"
import { GridBackground } from "@/components/graphics"
import { NavMenu } from "@/components/nav-menu"
import { Reveal } from "@/components/reveal"
import { Hero } from "@/components/sections/hero"
import { Results } from "@/components/sections/results"
import { WhatIDo } from "@/components/sections/what-i-do"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Testimonials } from "@/components/sections/testimonials"
import { Technology } from "@/components/sections/technology"
import { Elsewhere } from "@/components/sections/elsewhere"
import { Contact } from "@/components/sections/contact"

function App() {
  return (
    <div className="flex min-h-svh flex-col">
      <GridBackground />
      <NavMenu />
      <main className="flex-1">
        <Hero />
        <Reveal>
          <About />
        </Reveal>
        <Results />
        <Reveal>
          <Experience />
        </Reveal>
        <Reveal>
          <Testimonials />
        </Reveal>
        <Reveal>
          <WhatIDo />
        </Reveal>
        <Reveal>
          <Technology />
        </Reveal>
        <Reveal>
          <Elsewhere />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
