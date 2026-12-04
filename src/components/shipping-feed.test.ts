import { describe, expect, test } from "bun:test"

import { parseShipping } from "./shipping-feed"

const README = `intro
<!-- shipping:start -->
- **Dec 3** · 🚀 Released [v1.0.0: rules engine](https://github.com/x/a/releases/tag/v1.0.0) in [ghost-job-detector](https://github.com/x/a)
- **Dec 2** · ✅ Merged [Draw the diagrams](https://github.com/x/b/pull/1) in 9 repos
<!-- shipping:end -->
outro`

describe("shipping feed", () => {
  test("reads releases and merges from the README block", () => {
    const items = parseShipping(README)
    expect(items).toHaveLength(2)
    expect(items[0]).toMatchObject({ date: "Dec 3", kind: "release", where: "ghost-job-detector" })
    expect(items[1]).toMatchObject({ kind: "merge", where: "9 repos", whereHref: undefined })
  })

  test("returns nothing when the block is missing", () => {
    expect(parseShipping("no block here")).toEqual([])
  })
})
