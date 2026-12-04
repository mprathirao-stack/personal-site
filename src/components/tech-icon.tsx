import { Database, ShieldCheck, TestTube2 } from "lucide-react"
import {
  siApacheflink,
  siApachehive,
  siApachespark,
  siBun,
  siCloudflare,
  siDuckdb,
  siGithubactions,
  siHono,
  siMongodb,
  siMysql,
  siPandas,
  siPolars,
  siPostgresql,
  siPresto,
  siPytest,
  siPython,
  siPytorch,
  siReact,
  siSnowflake,
  siSqlite,
  siStreamlit,
  siTailwindcss,
  siTanstack,
  siTypescript,
  siUv,
  siVite,
  type SimpleIcon,
} from "simple-icons"

import { cn } from "@/lib/utils"

// Logos for the tools named on the site. Brand marks come from Simple Icons (CC0); Iceberg,
// marimo and AWS aren't in it, so those are small PNGs from each project's official logo.

const SI: Record<string, SimpleIcon> = {
  Presto: siPresto,
  Hive: siApachehive,
  Spark: siApachespark,
  Flink: siApacheflink,
  Snowflake: siSnowflake,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  DuckDB: siDuckdb,
  SQLite: siSqlite,
  Cloudflare: siCloudflare,
  "Workers AI": siCloudflare,
  Python: siPython,
  TypeScript: siTypescript,
  Polars: siPolars,
  pandas: siPandas,
  PyTorch: siPytorch,
  React: siReact,
  "Tailwind CSS": siTailwindcss,
  Streamlit: siStreamlit,
  pytest: siPytest,
  "GitHub Actions": siGithubactions,
  Bun: siBun,
  TanStack: siTanstack,
  "TanStack Start": siTanstack,
  uv: siUv,
  Hono: siHono,
  Vite: siVite,
}

const IMG: Record<string, string> = {
  Iceberg: "/logos/tech/iceberg.png",
  marimo: "/logos/tech/marimo.png",
  AWS: "/logos/tech/aws.png",
}

/** Each tool's official site. */
export const TOOL_URL: Record<string, string> = {
  SQL: "https://en.wikipedia.org/wiki/SQL",
  Presto: "https://prestodb.io",
  Hive: "https://hive.apache.org",
  Spark: "https://spark.apache.org",
  Flink: "https://flink.apache.org",
  Iceberg: "https://iceberg.apache.org",
  Snowflake: "https://www.snowflake.com",
  PostgreSQL: "https://www.postgresql.org",
  MySQL: "https://www.mysql.com",
  MongoDB: "https://www.mongodb.com",
  DuckDB: "https://duckdb.org",
  SQLite: "https://sqlite.org",
  AWS: "https://aws.amazon.com",
  Cloudflare: "https://www.cloudflare.com/developer-platform/",
  "Workers AI": "https://developers.cloudflare.com/workers-ai/",
  Python: "https://www.python.org",
  TypeScript: "https://www.typescriptlang.org",
  Polars: "https://pola.rs",
  pandas: "https://pandas.pydata.org",
  marimo: "https://marimo.io",
  PyTorch: "https://pytorch.org",
  React: "https://react.dev",
  "TanStack Start": "https://tanstack.com/start",
  TanStack: "https://tanstack.com",
  "Tailwind CSS": "https://tailwindcss.com",
  Streamlit: "https://streamlit.io",
  pytest: "https://pytest.org",
  Playwright: "https://playwright.dev",
  "GitHub Actions": "https://github.com/features/actions",
  Bun: "https://bun.sh",
  uv: "https://docs.astral.sh/uv/",
  Hono: "https://hono.dev",
  Vite: "https://vite.dev",
}

const LUCIDE = { SQL: Database, Playwright: TestTube2, "Explainable rules": ShieldCheck }

/** Very dark brand colors (Bun, SQLite, pandas…) would vanish on the dark page: draw those light. */
function visible(hex: string): string {
  const n = Number.parseInt(hex, 16)
  const lum = (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255
  return lum < 0.35 ? "currentColor" : `#${hex}`
}

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const si = SI[name]
  if (si) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={cn("size-3.5 shrink-0", className)}
        fill={visible(si.hex)}
      >
        <path d={si.path} />
      </svg>
    )
  }
  if (IMG[name]) {
    return (
      <img
        src={IMG[name]}
        alt=""
        className={cn("h-3.5 w-auto shrink-0 object-contain", className)}
      />
    )
  }
  const L = LUCIDE[name as keyof typeof LUCIDE]
  return L ? (
    <L aria-hidden="true" className={cn("size-3.5 shrink-0 text-primary", className)} />
  ) : null
}

/** A tool name in a pill, with its logo. With `link`, the pill opens the tool's site. */
export function TechChip({
  name,
  className,
  link = false,
}: {
  name: string
  className?: string
  link?: boolean
}) {
  const cls = cn(
    "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-xs text-foreground/85",
    className,
  )
  const href = link ? TOOL_URL[name] : undefined
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        title={`${name}: official site`}
        className={cn(cls, "transition-colors hover:border-primary/40 hover:text-foreground")}
      >
        <TechIcon name={name} />
        {name}
      </a>
    )
  }
  return (
    <span className={cls}>
      <TechIcon name={name} />
      {name}
    </span>
  )
}
