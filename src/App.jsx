import { Shell, Card, Button, Field, Badge, Table, Modal } from "./components/ui.jsx";
import { useState, useEffect } from "react";
import { inr, suggest, priceFeedback, SuggestionCard, RetailPrompt, ScheduleCard } from "./pricing.jsx";

// All figures MOCK. Retail/age/condition are seller inputs; comps are mock marketplace data.
const MOCK = {
  listings: [
    {
      // Real field-test item: seller's own desk, listed elsewhere at ₹9,750 with zero enquiries.
      // Real inputs: retail, age, condition, bill. Supply figures are MOCK, labelled in the chain.
      id: 1, item: "IKEA TROTTEN desk, 160×80, white/anthracite", price: 9750, listedDaysAgo: 9, viewers: 31,
      retail: 13990, retailFrom: "link", ageMonths: 7, ageYears: 0, condition: 9,
      evidence: ["Bill available", "Photos: 4", "Bought Dec 2025"],
      category: "desks", categoryRetail: [8000, 20000], schedule: null,
      comps: [], // no verified sold TROTTEN comps exist — the chain must say so, not invent them
      supply: { count: 6, lo: 7500, hi: 9500 }, // MOCK competing active listings nearby
      offers: [],
    },
    {
      id: 2, item: "Cane rocking chair", price: 4500, listedDaysAgo: 1, viewers: 6,
      retail: null, retailFrom: null, retailSkipped: false, ageYears: 5, condition: 8,
      category: "cane chairs", categoryRetail: [5000, 9000], schedule: null,
      comps: [], offers: [{ id: "o1", buyer: "Divya R.", amount: 2600, status: "open", counter: null }],
    },
  ],
};

function ListingsScreen({ listings, onOpen }) {
  if (listings.length === 0) return (
    <Card title="No active listings"><p className="text-sm text-ink-muted">Nothing live right now. List an item to get a suggested price and start receiving offers.</p></Card>
  );
  return (
    <Card title="Your listings">
      <Table
        cols={["Item", "Your price", "Listed", "Viewers", "Offers"]}
        rows={listings.map((l) => [l.item, inr(l.price), `${l.listedDaysAgo}d ago`, l.viewers,
          l.offers.filter((o) => o.status !== "declined").length > 0 ? <Badge tone="good">{l.offers.filter((o) => o.status !== "declined").length} offer</Badge> : <Badge tone="neutral">none yet</Badge>])}
        onRow={(_, i) => onOpen(listings[i])}
      />
      <p className="text-xs text-ink-muted mt-2">Select a listing to see its suggested price and offers.</p>
    </Card>
  );
}

function PriceCard({ listing, suggestion, onSet }) {
  const [v, setV] = useState(String(listing.price));
  const n = Number(v);
  const fb = priceFeedback(n, suggestion);
  return (
    <Card title="Your price">
      <Field label="Asking price" value={v} onChange={(e) => setV(e.target.value.replace(/[^0-9]/g, ""))} hint={fb || "Set any price you like — the range is a suggestion, not a rule."} />
      <div className="mt-3"><Button disabled={!n || n === listing.price} onClick={() => onSet(n)}>Update price</Button></div>
    </Card>
  );
}

function OffersCard({ listing, suggestion, onAct }) {
  const open = listing.offers.filter((o) => o.status !== "declined");
  if (open.length === 0) return (
    <Card title="Offers"><p className="text-sm text-ink-muted">No offers yet. Buyers who view your listing can send one at any time.</p></Card>
  );
  const floor = listing.schedule?.floor;
  return (
    <Card title="Offers">
      {open.map((o) => (
        <div key={o.id} className="border border-line rounded-[--radius-card] p-3 mb-2 last:mb-0">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium">{o.buyer}</span>
            <span className="tnum">offers <span className="font-display font-semibold">{inr(o.amount)}</span></span>
            {suggestion && (o.amount < suggestion.lo
              ? <Badge tone="warn">{inr(suggestion.lo - o.amount)} below your suggested range</Badge>
              : <Badge tone="good">within your suggested range</Badge>)}
            {floor != null && <Badge tone={o.amount >= floor ? "good" : "bad"}>{o.amount >= floor ? "above" : "below"} your floor of {inr(floor)}</Badge>}
          </div>
          {o.status === "countered" && <p className="text-xs text-ink-muted mt-1">You countered at {inr(o.counter)}. Waiting on {o.buyer} — you can still accept their {inr(o.amount)} or decline.</p>}
          <div className="mt-2 flex gap-2">
            <Button variant="secondary" onClick={() => onAct("accept", o)}>Accept {inr(o.amount)}</Button>
            {o.status === "open" && <Button variant="secondary" onClick={() => onAct("counter", o)}>Counter</Button>}
            <Button variant="ghost" onClick={() => onAct("decline", o)}>Decline</Button>
          </div>
        </div>
      ))}
    </Card>
  );
}

export default function App() {
  const [listings, setListings] = useState(MOCK.listings);
  const [openId, setOpenId] = useState(null);
  const [calc, setCalc] = useState(false);
  const [comp, setComp] = useState(null);
  const [modal, setModal] = useState(null); // {type:'accept'|'counter', offer}
  const [counterV, setCounterV] = useState("");
  const [toast, setToast] = useState(null);

  const listing = listings.find((l) => l.id === openId);
  const suggestion = listing ? suggest(listing) : null;

  useEffect(() => {
    if (openId != null) { setCalc(true); const t = setTimeout(() => setCalc(false), 700); return () => clearTimeout(t); }
  }, [openId]);

  const patch = (fn) => setListings((ls) => ls.map((l) => (l.id === openId ? fn(l) : l)));

  const act = (kind, offer) => {
    if (kind === "accept") setModal({ type: "accept", offer });
    if (kind === "decline") { patch((l) => ({ ...l, offers: l.offers.map((o) => o.id === offer.id ? { ...o, status: "declined" } : o) })); setToast(`Offer from ${offer.buyer} declined.`); }
    if (kind === "counter") { setCounterV(suggestion ? String(suggestion.lo) : String(listing.price)); setModal({ type: "counter", offer }); }
  };

  return (
    <Shell title="Marketplace — Seller" aside={
      <Card title="How the suggestion works">
        <p className="text-sm text-ink-muted">The range is worked out step by step from what this listing cost new, its age, its condition, and — where they exist — similar items that actually sold. Every step is shown with its source. It is a suggestion; the price is always yours to set.</p>
      </Card>
    }>
      {toast && <Card><div className="flex items-center justify-between"><p className="text-sm">{toast}</p><Button variant="ghost" onClick={() => setToast(null)}>Dismiss</Button></div></Card>}

      {!listing && <ListingsScreen listings={listings} onOpen={(l) => { setOpenId(l.id); setToast(null); }} />}

      {listing && (
        <>
          <Card title={listing.item} footer={<Button variant="ghost" onClick={() => setOpenId(null)}>Back to listings</Button>}>
            <p className="text-sm text-ink-muted tnum">
              Listed at <span className="font-medium text-ink">{inr(listing.price)}</span>
              <span className="mx-1.5" aria-hidden>·</span>{listing.viewers} viewers
              <span className="mx-1.5" aria-hidden>·</span>{listing.listedDaysAgo} days live
            </p>
          </Card>

          {listing.retail == null && !listing.retailSkipped && (
            <RetailPrompt
              onSave={(n) => { patch((l) => ({ ...l, retail: n, retailFrom: "manual" })); setToast(`Retail price saved. The suggested range now starts from ${inr(n)}.`); }}
              onSkip={() => { patch((l) => ({ ...l, retailSkipped: true })); setToast("Skipped. The range below is wider because it starts from a typical retail estimate."); }}
            />
          )}

          <SuggestionCard listing={listing} loading={calc} onOpenComp={setComp} />
          {suggestion && !calc && <PriceCard key={listing.price} listing={listing} suggestion={suggestion} onSet={(n) => { patch((l) => ({ ...l, price: n })); setToast(`Price updated to ${inr(n)}.`); }} />}
          {!calc && <ScheduleCard key={openId} listing={listing} suggestion={suggestion} onChange={(sch) => patch((l) => ({ ...l, schedule: sch }))} />}
          {!calc && <OffersCard listing={listing} suggestion={suggestion} onAct={act} />}
        </>
      )}

      <Modal open={!!comp} title="Sold comparable" onClose={() => setComp(null)}
        actions={<Button variant="secondary" onClick={() => setComp(null)}>Close</Button>}>
        {comp && <div className="text-sm space-y-1">
          <p className="font-medium">{comp.item}</p>
          <p>Condition: {comp.cond}</p>
          <p>Sold for {inr(comp.sold)}, {comp.when}.</p>
          <p className="text-ink-muted text-xs">Mock sold item shown for the prototype.</p>
        </div>}
      </Modal>

      <Modal open={modal?.type === "accept"} title="Accept this offer?" onClose={() => setModal(null)}
        actions={<>
          <Button variant="secondary" onClick={() => setModal(null)}>Not yet</Button>
          <Button onClick={() => { setToast(`Offer accepted. We've connected you with ${modal.offer.buyer} to arrange pickup and payment.`); setListings((ls) => ls.filter((l) => l.id !== openId)); setModal(null); setOpenId(null); }}>Accept {modal && inr(modal.offer.amount)}</Button>
        </>}>
        {modal?.offer && <p className="text-sm">{modal.offer.buyer} offered {inr(modal.offer.amount)} against your asking price of {inr(listing?.price ?? 0)}. Accepting closes the listing.</p>}
      </Modal>

      <Modal open={modal?.type === "counter"} title="Send a counter-offer" onClose={() => setModal(null)}
        actions={<>
          <Button variant="secondary" onClick={() => setModal(null)}>Cancel</Button>
          <Button disabled={!Number(counterV) || Number(counterV) <= (modal?.offer.amount ?? 0)} onClick={() => {
            const n = Number(counterV);
            patch((l) => ({ ...l, offers: l.offers.map((o) => o.id === modal.offer.id ? { ...o, status: "countered", counter: n } : o) }));
            setToast(`Counter of ${inr(n)} sent to ${modal.offer.buyer}. You can counter once per offer.`);
            setModal(null);
          }}>Send counter</Button>
        </>}>
        {modal?.offer && <div className="text-sm space-y-2">
          <p>{modal.offer.buyer} offered {inr(modal.offer.amount)}. You can counter once.</p>
          <Field label="Your counter" value={counterV} onChange={(e) => setCounterV(e.target.value.replace(/[^0-9]/g, ""))}
            hint={Number(counterV) <= modal.offer.amount ? "Counter must be above their offer" : suggestion ? `Your suggested range starts at ${inr(suggestion.lo)}` : undefined} />
        </div>}
      </Modal>
    </Shell>
  );
}
