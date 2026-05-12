export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-28 pb-16">
      <div
        className="pointer-events-none absolute inset-0 bg-grid bg-grid-size opacity-100"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-glow"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-1/4 h-72 w-72 rounded-full bg-electric/10 blur-[100px]"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-electric">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to backend roles
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            I build{" "}
            <span className="text-gradient">reliable systems</span>
            <br />
            on Node.js.
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted">
            APIs, realtime services, and cloud-native backends — designed for
            clarity, observability, and scale. TypeScript-first, pragmatic about
            tradeoffs.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-accent hover:text-ink"
            >
              View work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-accent/50 hover:bg-white/5"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="relative w-full max-w-md lg:max-w-lg">
          <div className="animate-float relative rounded-2xl border border-white/10 bg-surface/80 p-1 shadow-2xl backdrop-blur-sm border-glow">
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-accent/80" />
              <span className="ml-2 font-mono text-xs text-muted">
                server.ts
              </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
              <code>
                <span className="text-muted">{"// "}Production-ready handler</span>
                {"\n"}
                <span className="text-electric">import</span>
                <span className="text-white"> express, {"{ "}json{" } "}</span>
                <span className="text-electric">from</span>
                <span className="text-warn"> &apos;express&apos;</span>
                {"\n\n"}
                <span className="text-electric">const</span>
                <span className="text-white"> app = </span>
                <span className="text-accent">express</span>
                <span className="text-white">()</span>
                {"\n"}
                <span className="text-white">app.</span>
                <span className="text-accent">use</span>
                <span className="text-white">(json())</span>
                {"\n\n"}
                <span className="text-white">app.</span>
                <span className="text-accent">get</span>
                <span className="text-white">(</span>
                <span className="text-warn">&apos;/health&apos;</span>
                <span className="text-white">, (_req, res) =&gt; {"{\n"}</span>
                <span className="text-white">  res.json({"{ "}ok: </span>
                <span className="text-warn">true</span>
                <span className="text-white"> {"}"})</span>
                {"\n"}
                <span className="text-white">{"}"})</span>
              </code>
            </pre>
          </div>
          <div className="absolute -bottom-4 -right-4 hidden rounded-xl border border-accent/20 bg-ink/90 px-4 py-3 font-mono text-xs text-accent shadow-xl sm:block">
            node --enable-source-maps dist/index.js
          </div>
        </div>
      </div>
    </section>
  );
}
