import { useInView } from "../hooks/useInView";

const skills = [
  { name: "Node.js", detail: "Event loop, streams, clustering" },
  { name: "TypeScript", detail: "Strict mode, shared types across services" },
  { name: "Express / Fastify", detail: "Middleware, validation, plugins" },
  { name: "NestJS", detail: "Modules, DI, CQRS-style handlers" },
  { name: "PostgreSQL", detail: "Migrations, indexing, query tuning" },
  { name: "Prisma / Drizzle", detail: "Type-safe data access" },
  { name: "Redis", detail: "Cache, rate limits, pub/sub" },
  { name: "WebSockets", detail: "Socket.io, scaling with adapters" },
  { name: "Jest / Vitest", detail: "Unit & integration tests" },
  { name: "Docker", detail: "Multi-stage images, compose stacks" },
];

export function Skills() {
  const { ref, visible } = useInView<HTMLElement>();

  return (
    <section id="skills" ref={ref} className="scroll-mt-24 border-y border-white/5 bg-surface/40 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`reveal mb-14 max-w-2xl ${visible ? "reveal-visible" : ""}`}
        >
          <p className="font-mono text-sm text-accent">02 — Stack</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Tools I reach for every day
          </h2>
          <p className="mt-4 text-muted">
            A pragmatic Node-first toolkit — boring technology where it counts,
            sharp edges only when they earn their keep.
          </p>
        </div>
        <div
          className={`reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${visible ? "reveal-visible" : ""}`}
          style={{ transitionDelay: visible ? "120ms" : undefined }}
        >
          {skills.map((s) => (
            <article
              key={s.name}
              className="group rounded-2xl border border-white/10 bg-ink/60 p-6 transition hover:border-accent/30 hover:bg-white/[0.03]"
            >
              <h3 className="font-display text-lg font-semibold text-white group-hover:text-accent">
                {s.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {s.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
