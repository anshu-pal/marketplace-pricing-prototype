import { useState } from "react";
import { Card, Button, Field, Badge, Table } from "./components/ui.jsx";

export const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const r500 = (n) => Math.round(n / 500) * 500;

// MOCK factors. Not real depreciation data — placeholder percentages for the prototype.
const AGE_PCT = { 0: 0, 1: -15, 2: -28, 3: -40, 4: -50, 5: -55 };
const UNDER_YEAR_PCT = -12; // MOCK factor for items under 12 months old
const COND_PCT = { 10: 0, 9: -5, 8: -8, 7: -10, 6: -15, 5: -20, 4: -30, 3: -40, 2: -50, 1: -60 };

// Reasoning chain: retail → age → condition → comparables (when they exist).
// Returns null when retail is neither provided nor explicitly skipped.
export function suggest(l) {
  const steps = [];
  let retail = l.retail;
  let extraSpread = 0;
  if (retail == null) {
    if (!l.retailSkipped) return null;
    retail = (l.categoryRetail[0] + l.categoryRetail[1]) / 2;
    extraSpread = 0.1;
    steps.push({ label: "Original retail: not provided", value: `typical ${l.category} retail ${inr(l.categoryRetail[0])}–${inr(l.categoryRetail[1])}, midpoint used`, source: "marketplace estimate" });
  } else {
    steps.push({ label: "Original retail", value: inr(retail), source: l.retailFrom === "link" ? "product link" : "seller input" });
  }
  const underYear = l.ageMonths != null && l.ageMonths < 12;
  const agePct = underYear ? UNDER_YEAR_PCT : AGE_PCT[Math.min(l.ageYears, 5)];
  steps.push({ label: underYear ? `Age: ${l.ageMonths} months old` : `Age: ${l.ageYears} year${l.ageYears === 1 ? "" : "s"} old`, value: `${agePct}%`, source: "seller input" });
  const condPct = COND_PCT[l.condition];
  steps.push({ label: `Condition: ${l.condition}/10`, value: `${condPct}%`, source: "seller input", chips: l.evidence });
  const base = retail * (1 + agePct / 100) * (1 + condPct / 100);
  const hasComps = l.comps.length > 0;
  if (hasComps) {
    steps.push({ label: `Checked against ${l.comps.length} sold comparables`, value: "range narrowed to what actually sold", source: "sold items (mock)" });
  } else {
    steps.push({ label: "No sold comparables in this category yet", value: "range stays wider; nothing is filled in", source: "marketplace data" });
  }
  const spread = hasComps ? { lo: 0.875, hi: 1.08 } : { lo: 0.75 - extraSpread, hi: 1.25 + extraSpread };
  let lo = r500(base * spread.lo), hi = r500(base * spread.hi);
  // Active listings are different evidence from sold comps: they explain why a price must move.
  if (l.supply) {
    steps.push({ label: `Competing supply: ${l.supply.count} similar items listed nearby`, value: `asking ${inr(l.supply.lo)}–${inr(l.supply.hi)} — above that, yours is the most expensive option`, source: "active listings (mock)" });
    hi = Math.min(hi, r500(l.supply.hi));
    lo = Math.min(lo, hi - 500);
  }
  return { steps, lo, hi, hasComps };
}

export function priceFeedback(price, s) {
  if (!s || !price) return null;
  if (price > s.hi) return "Above the suggested range. That can work — expect fewer enquiries and a longer wait.";
  if (price < s.lo) return "Below the suggested range. Likely to sell fast — you may be leaving money on the table.";
  return "Within the suggested range.";
}

export function SuggestionCard({ listing, loading, onOpenComp }) {
  const [open, setOpen] = useState(false);
  const s = suggest(listing);
  if (loading) return (
    <Card title="Suggested price">
      <div className="animate-pulse space-y-2">
        <div className="h-8 w-44 rounded-lg bg-paper" />
        <p className="text-sm text-ink-muted">Working out a range from this listing's details…</p>
      </div>
    </Card>
  );
  if (!s) return null;
  return (
    <Card title="Suggested price" footer={<Button variant="ghost" onClick={() => setOpen(!open)}>{open ? "Hide the working" : "How we got here"}</Button>}>
      <div className="font-display font-bold text-3xl tracking-tight whitespace-nowrap">{inr(s.lo)}–{inr(s.hi)}</div>
      <div className="mt-2">
        {s.hasComps
          ? <Badge tone="accent">checked against sold items</Badge>
          : <Badge tone="warn">low confidence — based on retail and condition only</Badge>}
      </div>
      {!s.hasComps && <p className="text-[13px] text-ink-muted mt-2 leading-snug">No similar sold items in this category yet, so the range is wider. We never fill the gap with made-up sales.</p>}
      {open && (
        <div className="mt-4">
          <ol className="space-y-0">
            {s.steps.map((st, i) => (
              <li key={i} className="grid grid-cols-[1.75rem_1fr] gap-x-3 py-2.5 border-b border-line last:border-0 text-sm">
                <span className="font-display font-semibold text-ink-muted tnum mt-px" aria-hidden>{i + 1}</span>
                <div className="min-w-0">
                  <div className="font-medium">{st.label}</div>
                  <div className="text-ink-muted tnum">{st.value}</div>
                  <div className="flex flex-wrap gap-1.5 mt-1.5 items-center">
                    {st.chips?.map((c) => <Badge key={c} tone="good">{c}</Badge>)}
                    <span className="text-[11px] uppercase tracking-wider text-ink-muted">{st.source}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          {s.hasComps && (
            <div className="mt-3">
              <Table cols={["Sold comparable", "Condition", "Sold for", "When", ""]}
                rows={listing.comps.map((c) => [c.item, c.cond, inr(c.sold), c.when,
                  <Button variant="ghost" onClick={() => onOpenComp(c)}>View</Button>])} />
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

export function RetailPrompt({ onSave, onSkip }) {
  const [v, setV] = useState("");
  const n = Number(v);
  return (
    <Card title="What did this cost new?">
      <p className="text-sm text-ink-muted mb-2">The suggested range starts from the original retail price. Add it, or skip if you don't know.</p>
      <Field label="Original retail price" hint="From a product link or memory — an estimate is fine" value={v} onChange={(e) => setV(e.target.value.replace(/[^0-9]/g, ""))} />
      <div className="mt-3 flex gap-2">
        <Button disabled={!n} onClick={() => onSave(n)}>Save</Button>
        <Button variant="secondary" onClick={onSkip}>Skip — I don't know</Button>
      </div>
      <p className="text-xs text-ink-muted mt-2">Skipping widens the suggested range, because we'd be starting from a typical retail estimate instead of your item's actual price.</p>
    </Card>
  );
}

export function ScheduleCard({ listing, suggestion, onChange }) {
  const sch = listing.schedule;
  const [start, setStart] = useState(String(listing.price));
  const [floor, setFloor] = useState(suggestion ? String(suggestion.lo) : "");
  const [pace, setPace] = useState("5");
  if (!sch) {
    return (
      <Card title="Price drop schedule" footer={<Button variant="secondary" onClick={() => onChange({ editing: true })}>Set up a schedule</Button>}>
        <p className="text-sm text-ink-muted">Optional. Set a starting price, a floor, and a weekly drop. It runs on its own — no reprice reminders from us afterwards.</p>
      </Card>
    );
  }
  if (sch.editing) {
    const s = Number(start), f = Number(floor), p = Number(pace);
    const valid = s > 0 && f > 0 && f < s && p >= 1 && p <= 25;
    const rows = [];
    let cur = s;
    for (let w = 0; w <= 12 && cur > f; w++) { rows.push([`Week ${w}`, inr(Math.max(f, cur))]); cur = cur * (1 - p / 100); }
    if (rows.length <= 12) rows.push([`Floor`, inr(f)]);
    return (
      <Card title="Price drop schedule">
        <div className="space-y-2">
          <Field label="Starting price" value={start} onChange={(e) => setStart(e.target.value.replace(/[^0-9]/g, ""))} />
          <Field label="Floor — it never drops below this" value={floor} onChange={(e) => setFloor(e.target.value.replace(/[^0-9]/g, ""))} hint={f >= s && f > 0 ? "Floor must be below the starting price" : undefined} />
          <Field label="Drop per week (%)" value={pace} onChange={(e) => setPace(e.target.value.replace(/[^0-9]/g, ""))} hint="1–25" />
        </div>
        {valid && <div className="mt-3"><Table cols={["", "Price"]} rows={rows} /></div>}
        <div className="mt-3 flex gap-2">
          <Button disabled={!valid} onClick={() => onChange({ start: s, floor: f, pace: p })}>Start schedule</Button>
          <Button variant="secondary" onClick={() => onChange(null)}>Cancel</Button>
        </div>
      </Card>
    );
  }
  return (
    <Card title="Price drop schedule" footer={<Button variant="ghost" onClick={() => onChange(null)}>Turn off</Button>}>
      <p className="text-sm">Running: {inr(sch.start)} dropping {sch.pace}% weekly, floor {inr(sch.floor)}.</p>
      <p className="text-xs text-ink-muted mt-1">You wrote these rules; the schedule follows them. No further reminders.</p>
    </Card>
  );
}
