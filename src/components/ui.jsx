// Greybox UI kit. Small on purpose. Extend via CLAUDE.md rules, not ad-hoc styles.
export function Shell({ title, children, aside }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-card px-6 py-3 flex items-center justify-between">
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-ink-muted">prototype · greybox</div>
      </header>
      <main className="mx-auto max-w-5xl p-6 flex gap-6">
        <div className="flex-1 min-w-0 space-y-4">{children}</div>
        {aside && <aside className="w-72 shrink-0 space-y-4">{aside}</aside>}
      </main>
    </div>
  );
}
export function Card({ title, children, footer }) {
  return (
    <section className="bg-card border border-line rounded-[--radius-card] p-4">
      {title && <h3 className="font-semibold mb-2">{title}</h3>}
      {children}
      {footer && <div className="mt-3 pt-3 border-t border-line">{footer}</div>}
    </section>
  );
}
export function Button({ children, variant = "primary", ...props }) {
  const styles = {
    primary: "bg-accent text-white hover:opacity-90",
    secondary: "bg-card border border-line hover:bg-paper",
    danger: "bg-bad text-white hover:opacity-90",
    ghost: "text-accent hover:underline",
  }[variant];
  return <button className={`px-3.5 py-2 rounded-lg text-sm font-medium ${styles}`} {...props}>{children}</button>;
}
export function Field({ label, hint, ...props }) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <input className="mt-1 w-full border border-line rounded-lg px-3 py-2 bg-card focus:outline-2 focus:outline-accent" {...props} />
      {hint && <span className="text-ink-muted text-xs">{hint}</span>}
    </label>
  );
}
export function Badge({ tone = "neutral", children }) {
  const styles = { neutral: "bg-paper text-ink-muted border-line", good: "bg-green-50 text-good border-green-200", warn: "bg-amber-50 text-warn border-amber-200", bad: "bg-red-50 text-bad border-red-200" }[tone];
  return <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full border ${styles}`}>{children}</span>;
}
export function Table({ cols, rows, onRow }) {
  return (
    <div className="overflow-x-auto border border-line rounded-[--radius-card] bg-card">
      <table className="w-full text-sm">
        <thead><tr className="text-left text-ink-muted border-b border-line">{cols.map(c => <th key={c} className="px-3 py-2 font-medium">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, idx) => (
          <tr key={idx} onClick={() => onRow?.(r, idx)} className={`border-b border-line last:border-0 ${onRow ? "cursor-pointer hover:bg-paper" : ""}`}>
            {r.map((cell, j) => <td key={j} className="px-3 py-2">{cell}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
export function Modal({ open, title, onClose, children, actions }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-6" onClick={onClose}>
      <div className="bg-card rounded-[--radius-card] border border-line max-w-lg w-full p-5" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-3"><h3 className="font-semibold">{title}</h3><button onClick={onClose} aria-label="Close" className="text-ink-muted hover:text-ink">✕</button></div>
        {children}
        {actions && <div className="mt-4 flex gap-2 justify-end">{actions}</div>}
      </div>
    </div>
  );
}
