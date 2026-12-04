// The site for AI readers. Builds /llms.txt (a short guide), /index.md (the whole page as
// Markdown) and the page's JSON-LD structured data from the same content the page shows
// (profile.ts), so they can never say something different from the site.
// Used by vite.config.ts at build time and in the dev server.

import {
  about,
  codeOnGitHub,
  education,
  experience,
  github,
  laurels,
  profile,
  testimonials,
  howIWork,
  technology,
  topWins,
  whatIDo,
} from "./profile.ts"

export const SITE = "https://mprathi.com"
const CONTACT = `${SITE}/#contact`
const repoUrl = (name: string) => `https://github.com/${github.login}/${name}`

const current = experience.find((job) => job.period.endsWith("Present"))

/** Phrases for the "knowsAbout" field of the structured data. */
const KNOWS_ABOUT = [
  "Technical Program Management",
  "Product Management",
  "Data Platforms",
  "Data Governance",
  "Artificial Intelligence",
  "Cloud Infrastructure",
  "FinOps",
  "Fraud Detection",
  "Risk Decisioning",
  "Information Security",
  "SQL",
  "Apache Spark",
  "Apache Iceberg",
  "AWS",
]

/** A short guide in the llms.txt format (https://llmstxt.org): a summary, then links. */
export function llmsTxt(updated: string): string {
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.title}. ${profile.tagline}`,
    "",
    about.bio[0],
    "",
    `Last updated: ${updated}. Everything here is also on ${SITE}/ for people.`,
    "",
    "## Experience",
    "",
    ...experience.map(
      (job) => `- ${job.role}, ${job.org} (${job.period}): ${job.description}`,
    ),
    "",
    "## Results",
    "",
    ...topWins.map((w) => `- ${w.where}: ${w.stat} ${w.unit}. ${w.line}`),
    "",
    "## Projects I've built (code on GitHub)",
    "",
    "Small working projects that show hands-on technical fluency.",
    "",
    ...codeOnGitHub.map(
      (r) =>
        `- [${r.title}](${repoUrl(r.name)}): ${r.description} Built with ${r.stack.join(", ")}. Live demo: ${r.liveUrl}`,
    ),
    "",
    "## Education and certification",
    "",
    ...education.map((e) => `- ${e.role.replace(/,$/, "")}, ${e.org} (${e.period})`),
    ...laurels.certifications.map((c) => `- ${c.name} (${c.issuer})`),
    "",
    "## Links",
    "",
    `- [Full profile in Markdown](${SITE}/index.md): about, results, experience, recommendations, what I do, how I work, technology and code from managers and mentors`,
    `- [Contact form](${CONTACT})`,
    `- [LinkedIn](${profile.social.linkedin})`,
    `- [GitHub](${profile.social.github})`,
    "",
  ]
  return lines.join("\n")
}

/** The whole page as Markdown, for AI tools that ask for text/markdown. */
export function profileMarkdown(updated: string): string {
  const out: string[] = [
    `# ${profile.name}`,
    "",
    `**${profile.title}.** ${profile.tagline}`,
    "",
    `Web: ${SITE}/ · LinkedIn: ${profile.social.linkedin} · GitHub: ${profile.social.github} · Contact: ${CONTACT}`,
    "",
    `_Last updated ${updated}. This is the Markdown version of ${SITE}/ for AI assistants; a short guide is at ${SITE}/llms.txt._`,
    "",
    "## About",
    "",
    `Name pronounced ${about.pronunciation}.`,
    "",
    ...about.bio.flatMap((p) => [p, ""]),
    "## What I do",
    "",
    ...whatIDo.flatMap((w) => [
      `### ${w.title}`,
      "",
      w.what,
      "",
      ...w.projects.map((p) => `- **${p.name}** (${p.where}): ${p.line}`),
      "",
    ]),
    "## How I work",
    "",
    ...howIWork.map((rule) => `- **${rule.line}** ${rule.proof}`),
    "",
    "## Results",
    "",
    ...topWins.map((w) => `- **${w.stat} ${w.unit}** (${w.where}). ${w.line}`),
    "",
    "## Experience",
    "",
    ...experience.flatMap((job) => [
      `### ${job.role}, ${job.org}`,
      "",
      `_${job.period}_`,
      "",
      job.description,
      "",
    ]),
    "## Projects I've built (code on GitHub)",
    "",
    ...codeOnGitHub.map(
      (r) =>
        `- [${r.title}](${repoUrl(r.name)}): ${r.description} Built with ${r.stack.join(", ")}. Live demo: ${r.liveUrl}`,
    ),
    "",
    "## Technology",
    "",
    ...technology.map((row) => `- ${row.group}: ${row.items.join(", ")}`),
    "",
    "## Education",
    "",
    ...education.map(
      (e) => `- ${e.role.replace(/,$/, "")}, ${e.org} (${e.period}). ${e.description}`,
    ),
    "",
    "## Certifications",
    "",
    ...laurels.certifications.map((c) => `- ${c.name} (${c.issuer})`),
    "",
    "## Recommendations",
    "",
    "From LinkedIn, quoted in full.",
    "",
    ...testimonials.flatMap((t) => [
      `### ${t.name}${t.title ? `, ${t.title}` : ""}`,
      "",
      `_${t.relationship}_`,
      "",
      ...t.quote.flatMap((p) => [`> ${p}`, ">"]).slice(0, -1),
      "",
    ]),
  ]
  return out.join("\n")
}

/** schema.org ProfilePage with the Person as its main entity (Google's documented shape). */
export function profileJsonLd(updated: string): object {
  const person = `${SITE}/#person`
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE}/#page`,
    url: `${SITE}/`,
    name: `${profile.name} | ${profile.title}`,
    inLanguage: "en",
    dateModified: updated,
    mainEntity: {
      "@type": "Person",
      "@id": person,
      name: profile.name,
      url: `${SITE}/`,
      image: `${SITE}${profile.avatarUrl}`,
      jobTitle: profile.title,
      description: `${profile.name} is a ${profile.title} with 10+ years building enterprise data and governance platforms across finance, risk, and cloud infrastructure.`,
      ...(current ? { worksFor: { "@type": "Organization", name: current.org } } : {}),
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Northern Illinois University" },
        { "@type": "CollegeOrUniversity", name: "JNTU" },
      ],
      hasCredential: laurels.certifications.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        recognizedBy: { "@type": "Organization", name: c.issuer },
      })),
      knowsAbout: KNOWS_ABOUT,
      sameAs: [profile.social.linkedin, profile.social.github],
    },
    hasPart: codeOnGitHub.map((r) => ({
      "@type": "SoftwareSourceCode",
      name: r.name,
      description: r.description,
      codeRepository: repoUrl(r.name),
      url: r.liveUrl,
      author: { "@id": person },
    })),
  }
}

/** The JSON-LD as a <script> tag, safe to put in HTML. */
export function jsonLdScript(updated: string): string {
  const json = JSON.stringify(profileJsonLd(updated), null, 2).replace(/</g, "\\u003c")
  return `<script type="application/ld+json">\n${json}\n</script>`
}
