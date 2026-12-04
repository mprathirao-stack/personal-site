export function GridBackground() {
  return (
    <div
      aria-hidden
      className="bg-grid pointer-events-none fixed inset-0 -z-20 opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_40%,transparent_100%)]"
    />
  )
}

export function HeroField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent_100%)]">
      <div
        className="animate-blob absolute -top-1/3 left-[-15%] size-[60vw] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--hero-a) 0%, transparent 70%)" }}
      />
      <div
        className="animate-blob absolute top-[5%] right-[-20%] size-[55vw] rounded-full opacity-60 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--hero-b) 0%, transparent 70%)",
          animationDelay: "-5s",
        }}
      />
      <div
        className="animate-blob absolute bottom-[-25%] left-[15%] size-[50vw] rounded-full opacity-50 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--hero-c) 0%, transparent 70%)",
          animationDelay: "-9s",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.12] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}

export function BackgroundGlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="animate-blob absolute -top-20 left-[10%] size-72 rounded-full blur-3xl"
        style={{ background: "var(--glow-1)" }}
      />
      <div
        className="animate-blob absolute top-4 right-[8%] size-80 rounded-full blur-3xl"
        style={{ background: "var(--glow-2)", animationDelay: "-6s" }}
      />
    </div>
  )
}
