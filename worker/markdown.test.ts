import { expect, test } from "bun:test"

import { wantsMarkdown } from "./markdown"

test("browsers get HTML", () => {
  expect(wantsMarkdown(null)).toBe(false)
  expect(wantsMarkdown("text/html,application/xhtml+xml,*/*;q=0.8")).toBe(false)
  expect(wantsMarkdown("*/*")).toBe(false)
})

test("AI tools that ask for Markdown get it", () => {
  expect(wantsMarkdown("text/markdown")).toBe(true)
  expect(wantsMarkdown("text/markdown, text/html;q=0.9")).toBe(true)
  expect(wantsMarkdown("text/html, text/markdown")).toBe(true) // equal preference: Markdown
})

test("a lower q for Markdown means HTML", () => {
  expect(wantsMarkdown("text/html, text/markdown;q=0.5")).toBe(false)
  expect(wantsMarkdown("text/markdown;q=0")).toBe(false)
})
