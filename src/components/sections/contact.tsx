import { useState, type FormEvent, type ReactNode } from "react"
import { Loader2, Mail, Send } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { profile } from "@/data/profile"
import { SectionHeading } from "@/components/section-heading"

type Status = "idle" | "sending" | "sent" | "error"

/** The "Get in touch" form in a dialog. Opens from any button: pass the button's look and label. */
export function ContactDialog({ className, children }: { className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<Status>("idle")
  const [errorMessage, setErrorMessage] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    }

    setStatus("sending")
    setErrorMessage("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const body = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        throw new Error(body.error ?? "Something went wrong. Please try again.")
      }
      setStatus("sent")
      form.reset()
    } catch (err) {
      setStatus("error")
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      )
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) {
          setStatus("idle")
          setErrorMessage("")
        }
      }}
    >
      <DialogTrigger className={className}>{children}</DialogTrigger>
      <DialogContent>
        <DialogTitle>Get in touch</DialogTitle>
        <DialogDescription>
          Send a message and it'll land straight in my inbox.
        </DialogDescription>

        {status === "sent" ? (
          <p className="mt-6 rounded-lg border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground">
            Thanks for reaching out. I'll get back to you soon.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required maxLength={200} autoComplete="name" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                maxLength={200}
                autoComplete="email"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" required maxLength={5000} rows={5} />
            </div>

            {status === "error" ? (
              <p className="text-sm text-destructive">{errorMessage}</p>
            ) : null}

            <Button type="submit" disabled={status === "sending"} className="w-full">
              {status === "sending" ? (
                <Loader2 data-icon="inline-start" className="animate-spin" />
              ) : (
                <Send data-icon="inline-start" />
              )}
              Send message
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-16">
      <SectionHeading
        eyebrow="Let's talk"
        title="Thanks for visiting"
        lead={
          <>
            I appreciate you taking the time to learn about my work. If you&apos;re hiring a{" "}
            <span className="text-foreground">Technical Product or Program Manager</span> for data
            platforms, cloud cost, or risk and controls, I&apos;d love to talk.
          </>
        }
      />

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <ContactDialog className={cn(buttonVariants({ variant: "default", size: "lg" }), "h-11 px-6 text-base")}>
          <Mail data-icon="inline-start" />
          Message me about a role
        </ContactDialog>
        <a
          href={profile.social.linkedin}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11")}
        >
          <LinkedinIcon className="size-4" data-icon="inline-start" />
          Connect on LinkedIn
        </a>
        <a
          href={profile.social.github}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11")}
        >
          <GithubIcon className="size-4" data-icon="inline-start" />
          Code on GitHub
        </a>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        Messages go straight to my inbox, and I read every one myself.
      </p>
    </section>
  )
}
