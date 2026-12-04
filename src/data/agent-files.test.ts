import { describe, expect, test } from "bun:test"

import { jsonLdScript, llmsTxt, profileJsonLd, profileMarkdown } from "./agent-files.ts"
import { codeOnGitHub, experience, testimonials } from "./profile.ts"

const DAY = "2026-12-03"

describe("llms.txt", () => {
  const txt = llmsTxt(DAY)
  test("follows the llms.txt shape: a title, a one-line summary, then sections", () => {
    const lines = txt.split("\n")
    expect(lines[0]).toBe("# Manasa Prathi")
    expect(lines[2].startsWith("> ")).toBe(true)
    expect(txt).toContain("## Links")
  })
  test("names every job and every code sample, and the date", () => {
    for (const job of experience) expect(txt).toContain(job.org)
    for (const repo of codeOnGitHub) expect(txt).toContain(`/${repo.name})`)
    for (const repo of codeOnGitHub) expect(txt).toContain(`Live demo: ${repo.liveUrl}`)
    expect(txt).toContain(DAY)
  })
  test("points people to the contact form, not an email address", () => {
    expect(txt).not.toContain("@gmail")
    expect(txt).toContain("/#contact")
  })
})

describe("index.md", () => {
  const md = profileMarkdown(DAY)
  test("quotes every recommendation word for word", () => {
    for (const t of testimonials) for (const p of t.quote) expect(md).toContain(`> ${p}`)
  })
  test("has no email address", () => expect(md).not.toContain("@gmail"))
})

describe("structured data", () => {
  test("is a ProfilePage about a Person, dated", () => {
    const data = profileJsonLd(DAY) as Record<string, any>
    expect(data["@type"]).toBe("ProfilePage")
    expect(data.mainEntity["@type"]).toBe("Person")
    expect(data.dateModified).toBe(DAY)
    expect(data.hasPart).toHaveLength(codeOnGitHub.length)
  })
  test("cannot break out of its <script> tag", () => {
    const body = jsonLdScript(DAY).slice('<script type="application/ld+json">'.length, -"</script>".length)
    expect(body).not.toContain("<")
  })
})

describe("recommendations", () => {
  test("every pull quote is copied word for word from its recommendation", () => {
    for (const t of testimonials) expect(t.quote.join(" ")).toContain(t.pull)
  })
})
