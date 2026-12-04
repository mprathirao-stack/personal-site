import { experience } from "@/data/profile"

// "Feb 2025 - Present" -> "2025–now"; "May 2019 - Jul 2023" -> "2019–23"
function yearsOf(period: string): string {
  const [from, to] = period.split(" - ").map((part) => part.trim())
  const start = from.slice(-4)
  if (to === "Present") return `${start}–now`
  const end = to.slice(-4)
  return end === start ? start : `${start}–${end.slice(2)}`
}

const SHORT: Record<string, string> = { "Seagate Technology": "Seagate", "SAHAVE Inc": "SAHAVE" }

// Each employer once, newest first. public/logos/color/ holds each logo without its white
// tile (black ink turned white), so it sits straight on the dark hero.
const employers = experience
  .filter((job) => job.logo)
  .map((job) => {
    const name = job.org.replace(/,.*$/, "")
    return {
      name,
      short: SHORT[name] ?? name,
      logo: `/logos/color/${(job.logo as string).split("/").pop()}`,
      years: yearsOf(job.period),
    }
  })

/** "Previously at": a logo wall of her employers, in their own colours. */
export function WorkedAt() {
  return (
    <>
      <p className="text-center text-xs font-medium tracking-[0.25em] text-white/50 uppercase">
        Previously at
      </p>
      <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
        {employers.map((employer) => (
          <li
            key={employer.name}
            title={`${employer.name}, ${employer.years}`}
            className="flex items-center justify-center gap-2.5"
          >
            <img src={employer.logo} alt="" className="h-7 w-auto max-w-9 object-contain" loading="lazy" />
            <span className="font-heading text-lg font-semibold tracking-tight text-white/85">
              {employer.short}
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}
