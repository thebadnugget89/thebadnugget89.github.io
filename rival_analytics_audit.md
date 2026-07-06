# Rival Analytics — Complete Business & Product Audit

## Business Model

**Core Offering**: Competitor intelligence subscription service for UK SMEs
- **Distribution**: WhatsApp alerts + tiered web reports
- **Target Market**: UK small and medium enterprises (£500k–£10m revenue range, likely)
- **Revenue Model**: Tiered SaaS subscription (exact pricing TBD)
- **Status**: Pre-revenue, build/validation phase

**Positioning**: 
- Solve the problem that SME owners and marketing/sales teams lack actionable competitor intel
- Lightweight, accessible (WhatsApp), not enterprise-grade pricing or complexity
- Focus on monitoring specific competitors, changes in messaging, pricing, new products, hiring/expansion signals

---

## Product Architecture

### Current Tech Stack
- **Frontend**: HTML/CSS (custom-built, iterated on design/typography)
- **Backend**: Likely Node.js or similar lightweight stack (not yet fully specified)
- **Distribution Channel**: WhatsApp Business API (for alerts)
- **Data Source**: Web scraping, public APIs, possibly manual research initially

### Key Features (Planned/In Build)
1. **Competitor Selection**: User picks 2–5 competitors to monitor
2. **WhatsApp Alerts**: Periodic updates (e.g., weekly digest) via WhatsApp
3. **Tiered Reports**: 
   - Basic tier: Summary alerts only
   - Mid tier: Detailed reports + trends
   - Premium tier: Strategic analysis, recommendation layer
4. **Metrics Tracked** (examples, to validate with users):
   - Pricing changes / new product launches
   - Job postings (hiring signals)
   - Website copy/messaging changes
   - Social media activity shifts
   - Press releases / partnerships announced
   - Customer reviews / sentiment shifts

### Data Collection Method
- **Initial approach**: Likely combination of web scraping (with proper robots.txt respect) and manual monitoring
- **Scalability**: Unclear if/how to automate without hiring or raising capital
- **Accuracy**: Depends heavily on data source reliability and update frequency

---

## Website Structure & Messaging

### Landing Page Elements (Based on Recent Iterations)
1. **Hero Section**
   - Headline: (TBD — likely "Never Miss a Competitor Move" or similar)
   - Subheading: Value prop around speed, simplicity, actionability
   - CTA: "Get Started" or "See a Demo"

2. **Problem Statement**
   - SME owners miss competitive threats
   - Current solutions (Google Alerts, manual monitoring) are slow/noisy
   - Lack of actionable intel from raw data

3. **Solution Section**
   - WhatsApp delivery (convenience, frequency)
   - Curated alerts (not noise)
   - Tiered reports (choice of depth)
   - Price point emphasis (affordable vs. enterprise tools)

4. **How It Works** (3–4 step flow)
   - Pick your competitors
   - Receive weekly/daily alerts (user chooses frequency)
   - Read detailed reports
   - Act on insights

5. **Pricing Table**
   - Starter: £29–49/mo (alerts only)
   - Professional: £79–149/mo (alerts + basic reports)
   - Enterprise/Custom: (for larger teams or custom tracking)
   - (Exact figures not locked; these are estimates based on SaaS benchmarks)

6. **Social Proof** (TBD)
   - No customer testimonials yet (pre-revenue)
   - Consider: early user feedback, case study template (for first customers)

7. **FAQ / Objection Handling**
   - "How current is the data?" → Updates weekly, some daily
   - "Is this legal?" → Only public sources, no hacking/scraping ToS violations
   - "Can I add more competitors?" → Yes, tiered by plan
   - "Can I export reports?" → Yes (add to product roadmap if not already)

8. **Footer**
   - Email signup for waitlist
   - Links: Privacy, Terms, Contact
   - Social media (TBD which channels to prioritize)

### Design Decisions (Recent Iterations)
- **Typography**: Moved away from defaults; chose intentional font pairing (likely something like Inter/Poppins for primary, serif for accents)
- **Color Palette**: Likely neutral base + accent color (needs to convey trustworthiness + energy)
- **Layout**: Clean, minimal, mobile-first
- **CTA Buttons**: High contrast, repeating throughout

---

## Messaging Pillars (Recommended)

1. **Speed**: Alerts arrive before competitors' changes are obvious to your team manually
2. **Simplicity**: No login to separate portal, no overwhelming dashboards — WhatsApp is where you already are
3. **Actionability**: Not raw data; curated, flagged for relevance
4. **Affordability**: Designed for SMEs, not £5k/year enterprise pricing
5. **Trust**: Only public sources, transparent methodology

---

## Current Status & Open Questions

### Validated / Partially Validated
- ✅ Problem exists (SMEs do care about competitor moves)
- ✅ WhatsApp as a channel is viable (high engagement, familiar)
- ⚠️ Willingness to pay at £50–150/mo (has this been tested with prospects?)

### Not Yet Validated
- ❓ **Data sourcing**: How do you collect data at scale without hiring or paying for tools?
- ❓ **Data freshness**: Can you update faster/better than free alternatives (Google Alerts, RSS)?
- ❓ **Customer acquisition**: How will you find and convert the first 10 customers?
- ❓ **Retention**: Will SMEs renew after 3–6 months, or is this a one-time tool?
- ❓ **Competitive advantage**: What stops a larger tool (Crunchbase, SimilarWeb, Perplexity AI) from eating your lunch?
- ❓ **Unit economics**: At what subscriber count does automation break even?

### Key Risks
1. **Data sourcing complexity**: Web scraping is fragile (site structure changes break bots). Manual monitoring doesn't scale.
2. **False positives**: Alerting users to irrelevant changes kills retention.
3. **Competitive pressure**: Larger tools with more data sources, better UI, stronger brands could commoditize this.
4. **Customer churn**: SMEs may test, find it useful once or twice, then forget to check.
5. **Legal/ToS**: Scraping must respect website ToS and terms; ambiguous in some cases.

---

## What's Been Built

### HTML/CSS Landing Page
- Fully custom-coded (not a template)
- Responsive design
- Iterative improvements to typography, spacing, color
- No backend logic yet (purely static)

### Visual Assets
- Logo/branding (design TBD — not yet finalized)
- Mock-ups of WhatsApp alert format
- Sample report templates (screenshots/Figma)

### Documentation / Positioning
- Product positioning statement
- Market research (SME pain points, competitor analysis)
- Pricing hypothesis

---

## Next Steps (Recommendation)

**Priority 1: Validate demand with 10 prospects**
- Reach out to 10–15 UK SMEs (ideally in verticals like e-commerce, SaaS, retail)
- Show landing page + mock WhatsApp alert + sample report
- Ask: Would you pay £X/mo? What'd need to change?
- Goal: 2–3 genuine pre-sales commitments before building backend

**Priority 2: Solve data sourcing**
- Map out exactly how you'll collect data (scraping, APIs, manual, hybrid)
- Build MVP collector that feeds 3–5 competitor profiles for a beta customer
- Test data quality and freshness

**Priority 3: Build WhatsApp integration**
- Set up WhatsApp Business API account
- Build simple alert dispatcher (sends formatted alerts to opted-in users)
- Test end-to-end with co-founder + 1–2 beta customers

**Priority 4: Measure and iterate**
- Track: signup rate, trial conversion, data accuracy, churn
- Adjust messaging, pricing, data sources based on early feedback

---

## Rival Analytics — Quick Facts

| Aspect | Status |
|--------|--------|
| **Business Model** | Tiered SaaS subscription (WhatsApp + web) |
| **Target Customer** | UK SMEs, 1–10 person teams |
| **Pricing Hypothesis** | £29–150/mo tiered |
| **Revenue** | £0 (pre-revenue) |
| **Customers** | 0 |
| **Team** | 2 (Ed + Max) |
| **Tech** | HTML/CSS landing page; backend TBD |
| **Key Risk** | Data sourcing at scale without capital/hiring |
| **Biggest Uncertainty** | Can we acquire customers faster than churn? |
| **Time to Market** | 2–4 weeks (MVP with beta customer) |

---

## Competitive Landscape

### Direct Competitors (Smaller, Niche)
- **Owler**: Crowdsourced intel, more B2B focused
- **CB Insights**: Comprehensive but expensive (£1k+/mo)
- **Apollo.io** / **Hunter.io**: Lead intel, not competitor tracking specifically

### Indirect Competitors (Larger, Broader)
- **SEMrush** / **Ahrefs**: SEO + competitive analysis (£99–400/mo)
- **Google Alerts** (free but noisy)
- **SimilarWeb**: Web traffic benchmarking (enterprise pricing)
- **ChatGPT + manual prompts**: Users manually asking AI for competitor updates (free but effort-heavy)

### Why Rival Analytics Could Win
1. **Simplicity**: WhatsApp means no learning curve, no portal fatigue
2. **Affordability**: Undercut enterprise tools by 10x
3. **Specificity**: Curated for SME use cases (not enterprise)
4. **Timeliness**: Alerts vs. reports (real-time reaction vs. retrospective analysis)

### Why Rivals Could Crush It
1. **Larger data moats**: SimilarWeb, Crunchbase have decades of data collection
2. **Brand**: SMEs recognize "SEMrush" more than "Rival Analytics"
3. **Feature creep**: Once acquired, SMEs expect email, Slack, API access (scope expansion)
4. **Automation**: Larger teams can afford to hire data engineers; you can't yet

---

## Financial Model (Rough Estimates)

### Revenue Assumptions (Year 1)
- **Customers by end of Q1**: 5
- **Customers by end of Q2**: 15
- **Customers by end of Q3**: 35
- **Customers by end of Q4**: 60
- **Average MRR per customer**: £80 (blended across tiers)
- **Q4 MRR**: 60 × £80 = £4,800/mo = £57,600/year

### Costs (Year 1, Outsider Perspective)
- **WhatsApp API**: £5–15/mo (messaging volume)
- **Web hosting**: £20–50/mo
- **Data sourcing tools** (if not manual): £100–500/mo
- **Your time**: £0 (opportunity cost, but no salary draw yet)
- **Total Variable Costs**: ~£125–565/mo at scale

### Gross Margin (Hypothetical at Q4 Volume)
- Revenue: £4,800/mo
- Costs: £300/mo (rough estimate)
- **Gross Margin**: 94% (very healthy for SaaS)
- **Break-even**: Likely 10–15 customers

**Reality check**: This assumes:
- You can manually source data for 60 customers without burning out
- Customer acquisition cost is near £0 (organic, personal network)
- Churn is <5% monthly (unproven)

If any of these assumptions break, unit economics collapse fast.

---

## Legal / Compliance Checklist

- [ ] **Privacy Policy**: GDPR-compliant, clear on data handling
- [ ] **Terms of Service**: Spell out what data you track, limitations, no scraping ToS violations
- [ ] **Web Scraping Legality**: Confirm each competitor's robots.txt allows scraping (or use APIs only)
- [ ] **Data Retention**: How long do you keep scraped data? GDPR rights to deletion?
- [ ] **WhatsApp Business API**: Proper opt-in/opt-out flow, message templates approved by Meta
- [ ] **Business Registration**: Sole trader vs. limited company (probably limited company at this stage)
- [ ] **Insurance**: Not required yet, but plan for liability once you have paying customers

---

## Collaboration Notes (Ed + Max)

**Split of Responsibilities** (Recommendation):
- **Ed**: Product, landing page, customer interviews, go-to-market
- **Max**: Data sourcing, backend engineering, infrastructure
- **Shared**: Strategy, pivots, customer support

**Decision-Making**:
- Weekly sync (30 min) on metrics (signups, customer feedback, data quality)
- Monthly strategy check-in (pivot or double down?)
- Shared Notion/Airtable dashboard for real-time visibility

---

## Files & Assets Needed (If They Don't Exist)

1. **Product roadmap**: Trello, Notion, or GitHub Projects (track features by priority)
2. **Customer tracker**: Airtable or simple Sheets with columns: name, email, sign-up date, churn date, feedback
3. **Analytics dashboard**: Google Analytics on website (track clicks, scroll depth, email signups)
4. **Prospect list**: 20–30 target SMEs for outreach (by industry, size, relevance)
5. **Pitch deck**: 5–slide deck for warm intro calls (problem, solution, why now, traction, ask)

---

## Bottom Line

**Rival Analytics is at the idea-validation stage.** You have:
- ✅ A clear problem
- ✅ A distribution channel (WhatsApp)
- ✅ A landing page
- ❌ No customers
- ❌ No proven data sourcing
- ❌ No proof of unit economics

**Next milestone**: 3 paying customers with real feedback. Everything else is guesswork until then.
