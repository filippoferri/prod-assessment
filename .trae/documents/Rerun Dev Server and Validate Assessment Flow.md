## Goal
Rerun the app locally, verify the typeform-style assessment end-to-end, and prepare for Vercel deploy.

## Setup
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Open `http://localhost:3000/`

## Validate Flow
1. Landing: fill first name, last name, email; ensure Start is enabled only when all fields are filled.
2. Assessment (`/assessment`):
   - Full-page, centered content; 1–5 scale buttons.
   - Prev/Next gating: Next enabled only after answering; no skippable questions.
   - Progress bar reflects question index.
3. Results (`/result`):
   - Area cards (Discovery, Metrics, GTM, Execution, PMF) showing sums out of 15.
   - Total score out of 75; banding: Low (0–30), Medium (31–55), High (56–75).
   - CTA button to book the Product Strategy Call.

## Styling Check
- Confirm purple palette mapping: `ff` color scale (700→50) per provided hexes.
- Verify readability (contrast) on dark background.

## Vercel Deploy
1. Build: `npm run build`
2. Push repo and import in Vercel.
3. Set framework: Next.js; no env vars needed.

## Deliverables
- Running local app with verified flow and styling.
- Steps ready to deploy on Vercel.
