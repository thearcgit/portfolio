export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-sm text-muted sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} — Crafted with Node & React.</p>
        <p className="font-mono text-xs text-white/40">
          npm run build && npm run start
        </p>
      </div>
    </footer>
  );
}
