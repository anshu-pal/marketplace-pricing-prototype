# Whiteboard prototyping scaffold

Live-session prototyping scaffold. Vite + React + Tailwind v4. Dev server: `npm run dev` (already running during the session).

## What this is for
Building 1–2 key user flows to "working" in ~20 minutes, greybox fidelity. Working flow > pretty screen. Do not gold-plate.

## Hard rules
- Use ONLY the components in `src/components/ui.jsx` (Shell, Card, Button, Field, Badge, Table, Modal). Extend a component there if genuinely needed; never inline one-off styled divs for things the kit covers.
- Use ONLY the tokens in `src/index.css` (@theme). One accent colour. Semantic good/warn/bad for state only. No new colours, no gradients, no shadows.
- All state in React useState/useReducer with plausible mock data defined at the top of App.jsx as `const MOCK = ...`. No fetches, no backends, no routers — switch "screens" with a state variable.
- Every flow must show: the happy path, ONE failure/edge state, and an empty state if a list is involved.
- Keep everything in App.jsx (screens as small components in the same file) unless it exceeds ~250 lines.
- Copy: plain, honest microcopy. Say what the system knows; never promise what it can't verify.
- No emoji, no lorem ipsum — realistic domain copy.

## Brief format (every build instruction follows this)
CONTEXT: [user, product, the flow]
POLICY: [plain-English rules the flow must obey]
ACCEPTANCE: [3–5 observable behaviours to verify]
DO NOT INVENT: [fields/states/copy not specified]

## After generating
Self-check against ACCEPTANCE list, confirm the dev server compiles, list what you did NOT build.
