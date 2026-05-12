import { useInView } from "../hooks/useInView";

export function About() {
  const { ref, visible } = useInView<HTMLElement>();

  return (
    <section id="about" ref={ref} className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`reveal grid gap-12 lg:grid-cols-2 lg:gap-16 ${visible ? "reveal-visible" : ""}`}
        >
          <div>
            <p className="font-mono text-sm text-accent">01 — About</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Backend engineer with a product mindset
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              I specialize in{" "}
              <strong className="font-medium text-white">Node.js</strong>{" "}
              services: REST and GraphQL APIs, background workers, WebSockets,
              and integrations with payment, auth, and data pipelines.
            </p>
            <p>
              I care about{" "}
              <strong className="font-medium text-white">
                predictable performance
              </strong>
              , structured logging, metrics you can act on, and code that the
              next person — including future me — can navigate without pain.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                "Schema-first APIs",
                "Postgres & Redis",
                "Docker & CI/CD",
                "AWS / GCP basics",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-white/90"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
