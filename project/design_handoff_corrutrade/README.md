# Handoff: Corrutrade — B2B Corrugated Surplus Marketplace + Prime Sourcing

## Overview
Corrutrade is a **two-sided B2B marketplace** for corrugated board. Box plants and converters
sell **overruns, customer returns, seconds and off-cuts**; verified businesses buy that surplus
below mill price. The platform also runs **Corrutrade Prime**, a lead-gen + sourcing flow for
**new / custom / first-quality** board, plus a full **operator back-office** (admin console) and a
**permission-scoped staff workspace** (agent dashboard).

This bundle contains the **design** for the whole product across five surfaces:

| Surface | Entry file | What it is |
|---|---|---|
| Marketplace (buyer + seller app) | `Corrutrade.html` | Landing, browse, product, dashboards, listing/registration/RFQ/checkout flows |
| Prime landing | `Corrutrade Prime.html` | New/custom sourcing pitch + quote-request form |
| Admin console | `Corrutrade Admin.html` | Verification, moderation, orders, disputes, finance, taxonomy, CMS, settings, team |
| Agent (staff) workspace | `Corrutrade Agent.html` | Staff dashboard scoped to admin-granted sections |
| Phone preview | `Corrutrade Phone Preview.html` | The marketplace app rendered in a device frame (demo aid only) |

---

## About the design files (READ FIRST)
The files in this bundle are **design references created in HTML** with inline React (via in-browser
Babel) and a single shared stylesheet. They are **prototypes that show the intended look, layout,
and behavior — they are NOT production code to ship or transpile directly.**

The task is to **recreate these designs in a real codebase** using a proper framework and the
patterns/libraries below. Treat the HTML as the source of truth for *visuals and interactions*, and
the data files as the source of truth for the *domain model and copy*.

### Fidelity: **High-fidelity (hifi)**
Final colors, typography, spacing, component states, and interactions are all specified. Recreate the
UI pixel-faithfully. All design tokens are defined in `corrutrade.css` under `:root` — port these
verbatim.

---

## Recommended architecture (target environment)
No production codebase exists yet, so pick a modern stack. Recommended:

- **Framework:** Next.js (App Router) + TypeScript + React Server Components where sensible
- **Styling:** Tailwind CSS with the design tokens below ported into `tailwind.config` theme
  (or CSS variables + Tailwind `@theme`). Keep the exact token values.
- **Fonts:** Archivo (UI/body), Archivo Expanded (display headings), IBM Plex Mono (data/specs/labels) — via `next/font/google`
- **Data/ORM:** PostgreSQL + Prisma
- **Auth:** NextAuth (email/SSO) with a business-account model + RBAC
- **Payments/escrow:** Stripe Connect (held funds → release on delivery confirmation), platform fee
- **File storage:** S3 (or equivalent) for verification documents & listing photos
- **Freight:** integrate an LTL/FTL rating API (e.g. a 3PL aggregator); design assumes no freight markup
- **Search/filter:** Postgres full-text or a search service for the marketplace filters
- **Charts (admin):** a lightweight lib (Recharts/visx) — the prototype hand-draws SVG sparklines/areas/bars

### Suggested build order
1. **Design system**: port tokens → build the primitive component library (Button, Badge/StatusPill, Icon set, Field/Input/Select/Checkbox/Switch, Card, Tabs, Table, Drawer, Toast, KPI tile, the corrugated "flute" thumbnail).
2. **Marketplace**: Landing → Marketplace (browse + filters) → Product detail → Checkout/freight.
3. **Accounts**: Registration + business verification → Buyer & Seller dashboards → Create-listing flow → RFQ/negotiation.
4. **Admin console**: shell (sidebar/topbar) → each module (verification, members, listings, orders, rfqs, disputes, finance, taxonomy, content/CMS, settings).
5. **Staff RBAC + Agent workspace**: staff table, per-section grants, scoped nav + "my work" queue + no-access guard.
6. **Corrutrade Prime**: landing + quote-request intake (and a "Prime requests" queue in admin/agent if desired).

---

## Design Tokens
All values are from `corrutrade.css` (`:root`). The marketplace ships a **default (charcoal+yellow)**
theme plus alternate themes (`eco`, `navy`, `kraft`) applied via a `data-theme` attribute, and
density/corner variants via `data-density` / `data-corners`.

### Colors (default theme)
```
--ink        #17191D   near-black charcoal (nav, sidebars, dark sections, primary text)
--ink-2      #23262C   raised charcoal
--ink-soft   #3C4047
--steel      #5C636E   secondary text
--steel-2    #8B93A0
--line       #E5E1D8   warm hairline border
--line-2     #D6D1C5
--paper      #F6F3EC   warm off-white page background
--surface    #FFFFFF   cards
--surface-2  #FBF9F4   subtle fills
--accent     #F5C518   safety yellow (primary CTAs, highlights)
--accent-press #E0B30C
--accent-ink #1A1A1A   text on yellow
--accent-soft #FBEFB8
--kraft      #C58A4E   corrugated kraft tone (Prime accent, seller avatars)
--kraft-deep #9C6533
--kraft-soft #EBD9C2
--ok #1F8A5B / --ok-soft #DCF0E6      success / "live" / delivered
--warn #C9781A / --warn-soft #FBE9CF  pending / review
--bad #C8412B / --bad-soft #F8DDD6    flagged / suspended / disputes
--info #2B6CB0 / --info-soft #DBE9F7  in-transit / overrun
```
Condition badge colors: overrun `#2B6CB0`, returns `#8A57C9`, seconds `#C9781A`, off-cuts `#1F8A5B`, new-surplus `#5C636E`.

### Typography
- Display/headings: **Archivo Expanded**, 700–800, letter-spacing −0.02em (hero up to 58–60px desktop)
- UI/body: **Archivo**, 400–700, base 15px (14.5px mobile), line-height 1.5
- Mono (data, specs, labels, IDs, prices): **IBM Plex Mono**, 400–600
- "Eyebrow" label style: IBM Plex Mono, 11.5px, 600, letter-spacing 0.14em, uppercase, color `--steel`

### Radius / Shadow / Layout
```
--r-xs 3 / --r-sm 5 / --r-md 8 / --r-lg 12 / --r-xl 18 (px)
--sh-sm  0 1px 2px rgba(23,25,29,.06), 0 1px 1px rgba(23,25,29,.04)
--sh-md  0 4px 14px rgba(23,25,29,.08), 0 1px 3px rgba(23,25,29,.06)
--sh-lg  0 18px 48px rgba(23,25,29,.16), 0 4px 12px rgba(23,25,29,.08)
--sh-pop 0 12px 36px rgba(23,25,29,.22)
--maxw 1240px   --nav-h 64px (56 mobile)   content pad 24px (16 mobile)
transitions ~.18s cubic-bezier(.4,.05,.2,1)
```

### Signature motif — the "flute" thumbnail
Product images are placeholders rendered as a **corrugated-board texture**: a kraft-colored panel
with `repeating-linear-gradient` vertical flutes and a fluted bottom edge. See `.flute` in
`corrutrade.css`. In production, replace with real listing photography but keep the flute texture as
the empty/placeholder state — it's part of the brand. (`FluteThumb` in `ui.jsx` shows the color-mix derivation.)

---

## Domain model & data
Canonical mock data + the exact field shapes live in `data.jsx` (marketplace), `admin-data.jsx`
(operations), and `staff-data.jsx` (RBAC). Port these into real DB entities:

- **Business** (member): id, name, type (box plant/converter, sheet plant, distributor/broker, end user/brand, recycler), role (buyer/seller/both), location, status (active/pending/suspended), verified, EIN, reseller permit, contact, email, deals, GMV, joined, flags.
- **Listing**: id, title, condition (overrun/returns/seconds/offcuts/new-surplus), flute (A/B/C/E/F/BC/AC), wall (single/double/triple), ECT, burst (Mullen), GSM, dims L×W×D (depth 0 = sheet), printed + print description, qty + unit (boxes/sheets/units/pads/bundles), pallets, MOQ, price, pricing type (fixed/rfq), seller, city/state, posted, notes, photos. Moderation: status (live/review/flagged/paused/removed), flags, reason.
- **Order**: id, listing, buyer, seller, qty/unit, total, status (Processing/Awaiting pickup/In transit/Delivered), date, ETA, freight (LTL/FTL + pallets), tracking, escrow state (held/released), platform fee (default 3%).
- **RFQ**: id, listing, buyer, seller, qty, asked/offered/counter price, freight terms, status (Open/Countered/Accepted), message thread.
- **Dispute**: id, order, type (not as described/freight damage/short shipment/non-delivery), buyer, seller, amount, status (open/reviewing/resolved), escrow state, description, resolution.
- **Verification application**: id, business, EIN + permit (+ match flags), uploaded docs, risk (low/med/high), wants (buy/sell/both), submitted.
- **Finance**: GMV, platform revenue, escrow held, payouts (date/seller/order/amount/status: pending/scheduled/held/paid), fee rate.
- **Taxonomy** (admin-editable): categories, flute profiles, conditions, units — each toggleable active/inactive.
- **Site content** (CMS): hero title lines + sub, announcement banner, homepage stats, featured listing IDs.
- **Settings**: platform name, fee %, listing promo price, verification requirements (EIN/permit/doc/auto-approve), feature flags (rfq/auctions/instantFreight/escrow/sustainability), brand theme.

---

## RBAC / permissions model (important)
Staff ("agents") are created by admins and granted access to specific **sections**. The agent
dashboard's navigation and pages are filtered to the granted set; ungranted routes show an
"Access required" guard. See `staff-data.jsx` (`SECTION_CATALOG`, `STAFF_DEFAULTS`) and
`agent-app.jsx`.

Grantable sections: `verification, members, listings, orders, rfqs, disputes, finance, taxonomy,
content, settings`. In production model this as `Role`/`Permission` tables (or a JSON `access[]` on a
StaffUser), enforced **server-side** on every admin/agent route and mutation — the prototype only
enforces it in the UI. Consider extending to per-action tiers (view / edit / approve) as a next step.

---

## Per-surface screen notes
(Visual/layout/copy detail is in the HTML; this is the map. All screens are responsive — desktop
multi-column collapses to single column; sidebars/filters become slide-in drawers; tables get
horizontal scroll wrappers; the product page gains a sticky bottom buy-bar on mobile.)

### Marketplace (`Corrutrade.html` → `screens-*.jsx`, `app.jsx`)
- **Top nav** (`app.jsx`): charcoal bar, logo, links, search, **Buy/Sell role toggle**, saved-count, account menu (links to dashboards + Admin console). Mobile = logo + search + hamburger drawer.
- **Landing** (`screens-landing.jsx`): dark hero w/ search + stacked flute cards, stat strip, category grid, "just listed" featured grid, two-sided "how it works", **Corrutrade Prime promo band** (links to `Corrutrade Prime.html`), trust row, yellow CTA.
- **Marketplace** (`screens-market.jsx`): left filter sidebar (condition/flute/wall/pricing/print/price slider) → drawer on mobile; grid/list results; sort; active-filter chips. `ListingCard` is the shared product card.
- **Product detail** (`screens-product.jsx`): flute gallery + thumbnails, spec pills, tabs (Specifications/Description/Logistics & freight/About seller), right **buy box** (qty stepper, est. total, Buy now vs Request quote), seller card, related lots.
- **Create listing** (`screens-flow.jsx`): 5-step wizard (category & condition → specs → qty & price → photos & freight → review) with live `ListingCard` preview.
- **Registration** (`screens-flow.jsx`): split-screen, role choice → business details → EIN/permit/doc verification → verified success.
- **RFQ / negotiate** (`screens-deal.jsx`): chat thread + offer builder (qty/target price/freight), seller auto-reply, convert-to-order.
- **Checkout** (`screens-deal.jsx`): review → freight selection (LTL/FTL/pickup) → payment (net terms/card/wire) → confirmed; plus **order tracking** (5-stage tracker, escrow release).
- **Dashboards** (`screens-dash.jsx`): Seller (listings, orders, offers, payouts) and Buyer (orders, saved, RFQs, sourcing alerts), each with KPI tiles + tables.

### Corrutrade Prime (`Corrutrade Prime.html` → `prime-app.jsx`)
Hero ("Source quality board, built to spec.") + stat strip → **Why Prime** (6 advantage cards) →
**How it works** (4 steps) → **Capabilities** (6 product types) → **Request-a-quote form**
(company/contact/email/phone, product type, flute, dimensions, qty, target date, print, certifications,
notes → validates required fields → "Request received" confirmation) → footer. Links both ways with the surplus marketplace.

### Admin console (`Corrutrade Admin.html` → `admin-*.jsx`)
Dark sidebar (grouped nav + count badges) + topbar + content. Modules: **Overview** (KPIs, GMV area
chart, category-mix bars, activity feed, "needs attention"), **Verification** (queue + approve/reject
drawer with doc + identity checks), **Members**, **Listings** (moderation), **Orders & escrow**
(refund/release), **RFQs**, **Disputes** (resolution), **Finance** (revenue, fee control, payouts),
**Taxonomy**, **Site content (CMS)**, **Settings**, **Team & permissions** (add staff, toggle section
grants — persists to the shared store the agent app reads).

### Agent workspace (`Corrutrade Agent.html` → `agent-app.jsx`)
Same shell, but nav + pages filtered to the agent's granted sections. **"My work" home**: greeting,
KPIs, a prioritized queue auto-built from the agent's permitted domains, an "your access / no access"
panel. Topbar **"view as" switcher** demos different permission sets. Reuses the admin module
components for each permitted section.

---

## Interactions & behavior
- Navigation is state-based (no real router in the prototype); persisted to `localStorage` (`ct_route`, `ct_admin_route`, `ct_agent_id`, `ct_staff_v1`). In production use real routes.
- Save/favorite (heart) toggles persist in-session; cart drives checkout.
- Drawers slide in from the side over a scrim; toasts auto-dismiss ~2.6s.
- Entrance: `.screen-in` fade/slide on screen change; hover lifts on cards.
- Forms validate required fields before enabling submit; wizards gate Continue per step.
- The marketplace exposes a **Tweaks panel** (color theme/density/corners/font) — that's a prototyping aid; in production these map to the theme tokens, not a user-facing panel.

---

## Files in this bundle
**Entry HTML (visual reference, open in a browser):**
`Corrutrade.html`, `Corrutrade Prime.html`, `Corrutrade Admin.html`, `Corrutrade Agent.html`, `Corrutrade Phone Preview.html`

**Styles / tokens:** `corrutrade.css`

**Marketplace React sources:** `app.jsx`, `ui.jsx`, `data.jsx`, `screens-landing.jsx`, `screens-market.jsx`, `screens-product.jsx`, `screens-dash.jsx`, `screens-flow.jsx`, `screens-deal.jsx`, `tweaks-panel.jsx`

**Prime:** `prime-app.jsx`

**Admin:** `admin-app.jsx`, `admin-ui.jsx`, `admin-data.jsx`, `admin-modules-1.jsx`, `admin-modules-2.jsx`, `admin-team.jsx`

**Staff/RBAC + Agent:** `staff-data.jsx`, `agent-app.jsx`

> Note: the `.jsx` files use in-browser Babel and share scope via `window` globals (a prototype
> technique). Do **not** carry this pattern into production — use real modules/imports. The component
> structure and styling are what to reproduce.

---

## Kickoff prompts for Claude Code
Paste these in order (adjust to your stack):

1. *"Scaffold a Next.js + TypeScript + Tailwind app. Port the design tokens from `corrutrade.css`
   (`:root`) into the Tailwind theme as CSS variables, load Archivo / Archivo Expanded / IBM Plex
   Mono via next/font, and build the primitive component library described in the handoff README
   (Button, StatusPill/Badge, Icon set, Field/Input/Select/Checkbox/Switch, Card, Tabs, DataTable,
   Drawer, Toast, KPI tile, FluteThumb). Match the hifi visuals exactly."*
2. *"Implement the marketplace: Landing, Marketplace (browse + filters), Product detail, and Checkout,
   using the components from step 1 and the Listing/Order shapes in the README. Reference
   `Corrutrade.html` for layout and copy."*
3. *"Add Prisma models for Business, Listing, Order, RFQ, Dispute, Verification, Payout, Staff and the
   taxonomy/content/settings tables per the README, with seed data adapted from `data.jsx` / `admin-data.jsx`."*
4. *"Build the admin console shell + modules, then the staff RBAC (section grants) and the
   access-filtered agent workspace, enforcing permissions server-side on every route/mutation."*
5. *"Build the Corrutrade Prime landing + quote-request intake, and add a Prime-requests queue to the
   admin/agent dashboards."*
```
```
```
```
