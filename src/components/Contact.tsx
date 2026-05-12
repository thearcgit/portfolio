import { useInView } from "../hooks/useInView";

export function Contact() {
  const { ref, visible } = useInView<HTMLElement>();

  return (
    <section id="contact" ref={ref} className="scroll-mt-24 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`reveal relative overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/10 via-surface to-ink p-10 sm:p-14 ${visible ? "reveal-visible" : ""}`}
        >
          <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-size opacity-50" />
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="font-mono text-sm text-accent">05 — Contact</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Building something ambitious?
            </h2>
            <p className="mt-4 text-lg text-muted">
              I am interested in senior backend and platform roles, contract
              API work, and greenfield Node services with a clear path to
              production.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:hello@yourdomain.dev"
                className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-sm font-bold text-ink transition hover:scale-[1.02] hover:bg-white"
              >
                hello@yourdomain.dev
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
