// Product-theme UI kit. One accent; semantic good/warn/bad for state only.
export function Shell({ title, children, aside }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-card px-4 sm:px-6 py-3.5 flex items-center justify-between">
        <div className="font-display font-bold text-[17px] tracking-tight">{title}</div>
        <div className="text-xs text-ink-muted">prototype</div>
      </header>
      <main className="mx-auto max-w-5xl p-4 sm:p-6 flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0 space-y-5">{children}</div>
        {aside && <aside className="w-full lg:w-72 shrink-0 space-y-5">{aside}</aside>}
      </main>
    </div>
  );
}
export function Card({ title, children, footer }) {
  return (
    <section className="bg-card border border-line rounded-[--radius-card] p-4 sm:p-5 shadow-[0_1px_2px_oklch(0.24_0.014_262/0.05)]">
      {title && <h3 className="font-display font-semibold text-[15px] mb-3">{title}</h3>}
      {children}
      {footer && <div className="mt-4 pt-3.5 border-t border-line">{footer}</div>}
    </section>
  );
}
export function Button({ children, variant = "primary", ...props }) {
  const styles = {
    primary: "bg-accent text-[--color-accent-ink] hover:opacity-92 shadow-[0_1px_2px_oklch(0.5_0.19_262/0.35)] disabled:opacity-45 disabled:shadow-none",
    secondary: "bg-card border border-line hover:bg-paper disabled:opacity-45",
    danger: "bg-bad text-white hover:opacity-92 disabled:opacity-45",
    ghost: "text-accent hover:underline underline-offset-2 disabled:opacity-45",
  }[variant];
  return <button className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-[opacity,transform] duration-100 active:translate-y-px ${styles}`} {...props}>{children}</button>;
}
export function Field({ label, hint, ...props }) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <input className="tnum mt-1.5 w-full border border-line rounded-lg px-3.5 py-2.5 bg-card text-[15px] placeholder:text-ink-muted/60" {...props} />
      {hint && <span className="block mt-1.5 text-ink-muted text-[13px] leading-snug">{hint}</span>}
    </label>
  );
}
export function Badge({ tone = "neutral", children }) {
  const styles = {
    neutral: "bg-paper text-ink-muted border-line",
    good: "tint-good text-good",
    warn: "tint-warn text-warn",
    bad: "tint-bad text-bad",
    accent: "tint-accent text-accent",
  }[tone];
  return <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full border ${styles}`}>{children}</span>;
}
export function Table({ cols, rows, onRow }) {
  return (
    <div className="overflow-x-auto border border-line rounded-xl bg-card">
      <table className="w-full text-sm tnum">
        <thead><tr className="text-left text-ink-muted border-b border-line">{cols.map(c => <th key={c} className="px-3 py-2.5 font-medium text-[13px]">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, idx) => (
          <tr key={idx} onClick={() => onRow?.(r, idx)} className={`border-b border-line last:border-0 ${onRow ? "cursor-pointer hover:bg-paper active:bg-paper" : ""}`}>
            {r.map((cell, j) => <td key={j} className={`px-3 py-3 ${j === 0 ? "font-medium" : ""}`}>{cell}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
export function Modal({ open, title, onClose, children, actions }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-[oklch(0.24_0.014_262/0.45)] flex items-end sm:items-center justify-center p-0 sm:p-6 z-10" onClick={onClose}>
      <div className="bg-card rounded-t-2xl sm:rounded-[--radius-card] border border-line max-w-lg w-full p-5 shadow-[0_12px_32px_oklch(0.24_0.014_262/0.18)]" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-3"><h3 className="font-display font-semibold text-[16px]">{title}</h3><button onClick={onClose} aria-label="Close" className="text-ink-muted hover:text-ink px-1">✕</button></div>
        {children}
        {actions && <div className="mt-5 flex gap-2 justify-end">{actions}</div>}
      </div>
    </div>
  );
}
