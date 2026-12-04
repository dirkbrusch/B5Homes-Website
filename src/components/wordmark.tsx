export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        aria-hidden
        className="grid h-10 w-10 place-items-center rounded-full"
        style={{
          background: light ? "rgba(255,255,255,.14)" : "var(--forest)",
          border: light ? "1px solid rgba(255,255,255,.45)" : "none",
          color: "#fff",
        }}
      >
        <span className="display text-[1.15rem] leading-none" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
          B<em className="not-italic" style={{ color: "var(--honey)" }}>5</em>
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`display text-[1.32rem] ${light ? "text-white" : "text-ink"}`}>B5 Home</span>
        <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.28em] ${light ? "text-white/75" : "text-[var(--moss)]"}`}>
          Greenville · SC
        </span>
      </span>
    </span>
  );
}
