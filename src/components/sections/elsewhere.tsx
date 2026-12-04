import { ExternalLink } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { cn } from "@/lib/utils"
import { github, profile } from "@/data/profile"
import { SectionHeading } from "@/components/section-heading"

export function Elsewhere() {
  return (
    <section id="elsewhere" className="mx-auto max-w-4xl px-6 py-16">
      <SectionHeading
        eyebrow="Online"
        title="Find me online"
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card className="ring-border/60">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={github.avatar_url} alt={github.login} />
                <AvatarFallback>
                  <GithubIcon className="size-4" />
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>@{github.login}</CardTitle>
                <p className="text-xs text-muted-foreground">GitHub</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col">
            <p className="text-sm text-muted-foreground">
              Check out my code on GitHub.
            </p>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "mt-auto self-start"
              )}
            >
              <GithubIcon className="size-3.5" data-icon="inline-start" />
              View GitHub profile
              <ExternalLink data-icon="inline-end" className="size-3.5" />
            </a>
          </CardContent>
        </Card>

        <Card className="ring-border/60">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Avatar>
                {profile.linkedinAvatarUrl ? (
                  <AvatarImage src={profile.linkedinAvatarUrl} alt={profile.name} />
                ) : null}
                <AvatarFallback>{profile.initials}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>{profile.name}</CardTitle>
                <p className="text-xs text-muted-foreground">{profile.title}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col">
            <p className="text-sm text-muted-foreground">
              Connect for the full work history, and network.
            </p>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "mt-auto self-start"
              )}
            >
              <LinkedinIcon className="size-3.5" data-icon="inline-start" />
              View LinkedIn profile
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
