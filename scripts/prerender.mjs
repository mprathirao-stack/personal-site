import { readFileSync, writeFileSync } from "node:fs"

const { render } = await import("../dist-ssr/entry-server.js")

const templatePath = "dist/index.html"
const template = readFileSync(templatePath, "utf-8")
const appHtml = render()

if (!template.includes('<div id="root"></div>')) {
  throw new Error("prerender: could not find the empty #root mount point in dist/index.html")
}

const finalHtml = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
writeFileSync(templatePath, finalHtml)

console.log(`Prerendered ${appHtml.length} chars into ${templatePath}`)
