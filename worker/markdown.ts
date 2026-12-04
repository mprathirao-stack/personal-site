/** True when the client prefers Markdown to HTML, e.g. "text/markdown, text/html;q=0.9". */
export function wantsMarkdown(accept: string | null): boolean {
  if (!accept) return false
  const q = (type: string) => {
    for (const part of accept.split(",")) {
      const [name, ...params] = part.trim().split(";")
      if (name.trim().toLowerCase() !== type) continue
      const qParam = params.find((p) => p.trim().startsWith("q="))
      return qParam ? Number(qParam.trim().slice(2)) : 1
    }
    return 0
  }
  const markdown = q("text/markdown")
  return markdown > 0 && markdown >= q("text/html")
}

