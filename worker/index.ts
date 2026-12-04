import { EmailMessage } from "cloudflare:email"
import { createMimeMessage } from "mimetext"

import { wantsMarkdown } from "./markdown"

interface Env {
  ASSETS: Fetcher
  SEND_EMAIL: SendEmail
  /** Where contact-form messages go. A Worker secret, so the address never appears in the code. */
  CONTACT_TO: string
}

const CONTACT_FROM = "contact@mprathi.com"

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return new Response("Method Not Allowed", { status: 405 })
      }
      return handleContact(request, env)
    }

    // AI assistants that ask for Markdown (Accept: text/markdown) get the page as Markdown.
    if (url.pathname === "/" || url.pathname === "/index.html") {
      if (wantsMarkdown(request.headers.get("Accept"))) {
        const md = await env.ASSETS.fetch(new URL("/index.md", url))
        return withHeaders(md, "text/markdown; charset=utf-8")
      }
      return withHeaders(await env.ASSETS.fetch(request))
    }
    if (url.pathname === "/index.md") {
      return withHeaders(await env.ASSETS.fetch(request), "text/markdown; charset=utf-8")
    }
    if (url.pathname === "/llms.txt") {
      return withHeaders(await env.ASSETS.fetch(request), "text/plain; charset=utf-8")
    }

    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>

async function handleContact(request: Request, env: Env): Promise<Response> {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 })
  }

  const { name, email, message } = extractFields(body)

  if (!name || !email || !message || !isLikelyEmail(email)) {
    return Response.json(
      { error: "Please fill out all fields with a valid email." },
      { status: 400 }
    )
  }

  const mime = createMimeMessage()
  mime.setSender({ name: "mprathi.com contact form", addr: CONTACT_FROM })
  mime.setRecipient(env.CONTACT_TO)
  mime.setSubject(`Portfolio contact form: ${name}`)
  mime.addMessage({
    contentType: "text/plain",
    data: `From: ${name} <${email}>\n\n${message}`,
  })

  const emailMessage = new EmailMessage(CONTACT_FROM, env.CONTACT_TO, mime.asRaw())

  try {
    await env.SEND_EMAIL.send(emailMessage)
  } catch (err) {
    console.error("Failed to send contact email", err)
    return Response.json(
      { error: "Could not send your message right now. Please try again later." },
      { status: 502 }
    )
  }

  return Response.json({ ok: true })
}

function extractFields(body: unknown) {
  const record = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {}
  return {
    name: typeof record.name === "string" ? record.name.trim().slice(0, 200) : "",
    email: typeof record.email === "string" ? record.email.trim().slice(0, 200) : "",
    message: typeof record.message === "string" ? record.message.trim().slice(0, 5000) : "",
  }
}

function isLikelyEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

/** Same response, varying by Accept so caches keep the HTML and Markdown copies apart. */
function withHeaders(response: Response, contentType?: string): Response {
  const out = new Response(response.body, response)
  if (contentType && response.ok) out.headers.set("Content-Type", contentType)
  out.headers.append("Vary", "Accept")
  return out
}
