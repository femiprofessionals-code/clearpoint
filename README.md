# ClearPoints

Award flight deal platform. Turn credit card points into business and first class flights.
This is the Phase 1 build: the full experience running on a mock data provider, no external
services required.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## What works

- **Home** — hero, interactive points-value comparison (cash back vs portal vs transfer), an
  onboarding panel for home airports and points programs, and matched/ranked deals.
- **Search** — filter by origin, destination, cabin. Results show points, taxes, value per
  point, percent fewer points than a portal, your transfer path, and booking steps.
- **Top Deals** — every deal ranked by value with cabin filters.
- **Points 101** — the value explainer and pricing plans.
- **Free / Premium toggle** (top nav) — the tier gate. On Free, business, first, and anything
  past 90 days lock behind an upgrade overlay. On Premium, everything opens.

All numbers (value, savings, transfer path) are computed from data, never hardcoded.

## Architecture

| Path | Role |
| --- | --- |
| `lib/award-data/provider.ts` (types) | The `AwardDataProvider` interface every feature consumes. |
| `lib/award-data/mock-provider.ts` | Seeded sample inventory powering the prototype. |
| `lib/award-data/seatsaero-provider.ts` | Stub for the live source. Implement and select via env. |
| `lib/award-data/index.ts` | `getProvider()` — chooses source by `AWARD_PROVIDER`. |
| `lib/pricing.ts` | Pure logic: cents-per-point, savings, transfer matching, the gate. |
| `lib/reference/*` | Programs, airlines, transfer map, cities. |
| `context/AppState.tsx` | Tier, selected programs, home airports. |
| `components/*` | Nav, DealCard, Comparison, Onboarding, view clients. |
| `app/*` | Server pages that fetch via the provider and render client views. |

## Swapping in live data

1. Implement `SeatsAeroProvider` against the seats.aero Partner API (mapping documented in the
   stub file).
2. Set `AWARD_PROVIDER=seatsaero` and `SEATS_AERO_API_KEY` in `.env.local`.

No feature code changes. The whole app reads through `getProvider()`.

## Not yet built (later phases)

Auth (Supabase), Premium billing (Stripe), deal digest email (Resend + Inngest), Flight Alerts
(SMS via Twilio + 10DLC), the credit card affiliate marketplace, and concierge. Tier gating is
already enforced so those layers slot in cleanly.

## Notes

This is a prototype. Inventory is illustrative sample data, not live award space. Point values
are estimates for demonstration.
