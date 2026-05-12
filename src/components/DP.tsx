import { useCallback, useState } from "react";
import { useInView } from "../hooks/useInView";

/** Put your headshot at `public/profile.jpg` (or .png — update the path below). */
const PRIMARY_SRC = "/profile.jpg";
const FALLBACK_SRC = "/profile.svg";

export function DP() {
  const { ref, visible } = useInView<HTMLElement>();
  const [imgSrc, setImgSrc] = useState(PRIMARY_SRC);

  const onImgError = useCallback(() => {
    setImgSrc((current) =>
      current === PRIMARY_SRC ? FALLBACK_SRC : current
    );
  }, []);

  return (
    <section id="dp" ref={ref} className="scroll-mt-24 border-y border-white/5 bg-surface/30 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`reveal mb-12 max-w-2xl ${visible ? "reveal-visible" : ""}`}
        >
          <p className="font-mono text-sm text-accent">03 — DP</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Display picture
          </h2>
          <p className="mt-4 text-muted">
            Add your headshot as{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-electric">
              public/profile.jpg
            </code>
            . Until then, the SVG placeholder is shown.
          </p>
        </div>

        <div
          className={`reveal flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-16 ${visible ? "reveal-visible" : ""}`}
          style={{ transitionDelay: visible ? "100ms" : undefined }}
        >
          <div className="relative shrink-0">
            <div
              className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-electric/15 blur-xl"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-ink p-1 shadow-2xl ring-1 ring-accent/20">
              <img
                src={imgSrc}
                alt="Profile"
                width={400}
                height={400}
                className="aspect-square w-[min(100%,320px)] rounded-[1.35rem] object-cover sm:w-[360px] lg:w-[400px]"
                onError={onImgError}
              />
            </div>
          </div>

          <div className="max-w-xl space-y-4 text-center lg:pt-4 lg:text-left">
            <p className="font-display text-2xl font-semibold text-white">
              Hi — this is me.
            </p>
            <p className="text-lg leading-relaxed text-muted">
              A clear, well-lit photo reads best in the rounded frame above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
