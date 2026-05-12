import { useInView } from "../hooks/useInView";

const projects = [
  {
    title: "Realtime billing API",
    desc: "Stripe webhooks with idempotency, outbox pattern, and reconciled ledger writes.",
    tags: ["Node", "Postgres", "Redis"],
  },
  {
    title: "Auth gateway",
    desc: "JWT rotation, OAuth2 providers, and centralized session invalidation.",
    tags: ["Express", "TypeScript", "Docker"],
  },
  {
    title: "Ops dashboard backend",
    desc: "Aggregated metrics from Prometheus, role-based access, audit trails.",
    tags: ["NestJS", "GraphQL", "K8s"],
  },
];

export function Projects() {
  const { ref, visible } = useInView<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`reveal mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end ${visible ? "reveal-visible" : ""}`}
        >
          <div className="max-w-xl">
            <p className="font-mono text-sm text-accent">04 — Projects</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Selected backend work
            </h2>
            <p className="mt-4 text-muted">
              Representative problems: money on the line, security boundaries,
              and systems that cannot afford silent failure.
            </p>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 font-mono text-sm text-electric underline-offset-4 hover:underline"
          >
            github.com/yourhandle →
          </a>
        </div>
        <div className="space-y-6">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={`reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-surface to-ink p-8 transition hover:border-accent/25 ${visible ? "reveal-visible" : ""}`}
              style={{
                transitionDelay: visible ? `${80 + i * 100}ms` : undefined,
              }}
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/5 blur-3xl transition group-hover:bg-accent/10" />
              <div className="relative flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-muted">{p.desc}</p>
                </div>
                <ul className="flex flex-wrap gap-2 lg:justify-end">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-electric"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
