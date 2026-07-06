# Rival Analytics — website

Premium, white-dominant SaaS-style marketing site for Rival Analytics
(competitive intelligence subscription service). Static HTML/CSS/JS — no
build step, no dependencies.

## Run it

```
npx serve -l 4517 .
```

Open http://localhost:4517 (also available as the `rival-analytics` config in
`.claude/launch.json`).

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero + live-monitor mockup, reviews, pricing, comparison table, how-it-works, monitor grid, sample report, differentiators, industries, FAQ, CTA |
| `pricing.html` | Plans, 14-row comparison table, report contents, billing FAQ |
| `services.html` | Intelligence cycle, 14 monitoring streams, report anatomy |
| `reports.html` | Full sample-briefing mockup (partially blurred), cadence |
| `industries.html` | 12 industry cards |
| `about.html` | Positioning, values, method, ethics |
| `contact.html` | Form (mailto handoff — no backend) + contact details |
| `css/style.css` | Full design system |
| `js/main.js` | Nav, reveal-on-scroll, accordion, form handler |

## Design system

- Colours: white `#FFFFFF` / light grey `#F8F8F8`, ink `#161616`, secondary
  `#6E6E6E`, hairline borders `#E5E5E5`, accent orange `#FF7A00` (buttons,
  ticks, highlights only).
- Type: **Ranade** (headings, Fontshare CDN) + **Inter** (body, Google Fonts).
- 5px radius, thin borders everywhere ("intelligence report" aesthetic),
  subtle hover lifts and fade-in reveals (fully disabled under
  `prefers-reduced-motion`).

## Pricing (locked)

Local £29 / Professional £79 (featured) / Strategic £149, with the 14-row
feature comparison table. Do not change without asking.

## Previous versions

- `_cinematic/` — the dark cinematic scroll-scrubbed site (2026-07-04 build),
  fully working: `npx serve` from inside that folder. Its own README covers
  the frame pipeline and the Seedance clip-swap path.
- `_legacy/` — the original lime-green landing page. Do not delete.
