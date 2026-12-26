# WEBSITE_ARCHITECTURE.md

> **Compl ete information architecture, page layouts, wireframes, reusable templates, and design/build plan for the parent company website.**  
> Companion to `DESIGN.md` — Swiss Modernism 2.0.  
> Version: 1.0 · Research baseline: 25 December 2026.

---

## 0. How to use this document

This file answers **what the website contains, how each page is arranged, what each section must communicate, and how the site can grow**. `DESIGN.md` remains the visual and interaction authority for color, typography, grid, spacing, components, motion, accessibility, and visual quality.

Use both files together:

- `DESIGN.md` = visual language and implementation rules.
- `WEBSITE_ARCHITECTURE.md` = site map, page purpose, page sequence, wireframes, content model, and build order.

Before design or implementation:

1. Inspect the current repository and identify its framework, routing, existing pages, assets, brand files, and any Notch product material.
2. Confirm the real company name and the approved Notch description, product status, features, screenshots, pricing/access model, support details, and contact information.
3. Do not invent what Notch does. The architecture deliberately uses content slots where the real product information must be inserted.
4. Do not publish empty sections, fictional products, fake testimonials, fictional customer logos, fabricated metrics, invented team members, or made-up milestones.
5. Keep the existing project architecture when it is sound. This document is a design and information plan, not permission to replace a working stack.

## 1. Strategic direction

### 1.1 What is being designed

A premium, independent technology company website. The company currently has **one product: Notch**. It may introduce more products later, so the company identity, navigation, data model, and product page template must be able to expand without a redesign.

The site has two connected but separate jobs:

**Company experience** — establish the parent brand, communicate its point of view, introduce Notch as its first product, explain who is behind the company, and provide a clear way to make contact.

**Product experience** — explain Notch, demonstrate the actual product, answer product questions, and guide visitors to the correct next action based on its real launch status.

The company website is not the Notch application. Keep the marketing website, product landing page, and logged-in product interface as distinct experiences connected by clear navigation.

### 1.2 The desired impression

The first few seconds should communicate:

- This is a serious, design-conscious technology company.
- The company builds its own products; it is not presenting itself as a generic agency.
- Notch is the first product and deserves a clear, substantial presentation.
- The company is early enough to feel independent and focused, but the website is considered, complete, and credible.
- The parent brand has room to grow beyond Notch.

The premium feeling should come from composition, typography, editing, real product visuals, pacing, and precise interaction—not from decoration piled on top of a template.

### 1.3 Primary visitor journeys

Design the website around these visitor intents:

| Visitor intent | Starting point | Desired route | Successful outcome |
|---|---|---|---|
| Understand the company | Home | Home → About | Understand who the company is and why it exists |
| Discover Notch | Home | Home → Notch | Understand what Notch does and why it matters |
| Evaluate Notch | Search, shared link, or Home | Notch → Features / FAQ / Pricing if real | Make an informed product decision |
| Start using Notch | Notch | Notch → approved product destination | Reach sign-up, download, waitlist, or access flow |
| Contact the company | Any page | Contact | Send a real enquiry successfully |
| Read company thinking | Journal, when active | Journal → Article | Read useful, authentic content |

Do not optimize the homepage for every possible visitor equally. Its primary job is to introduce the company and lead interested visitors to Notch. Secondary jobs are company credibility and contact.

---

## 2. Information architecture and sitemap

### 2.1 Launch-stage sitemap

Keep the first navigation compact. With one product, link directly to **Notch**. Do not create a Products dropdown with one item merely to appear larger.

```text
COMPANY WEBSITE
/
├── /notch                  Notch product landing page
├── /about                  Company story, principles, founders
├── /contact                Contact and business enquiries
├── /journal                Optional; publish only with real articles
│   └── /journal/[slug]     Individual article
├── /privacy                Privacy information
├── /terms                  Terms, when applicable
└── /cookies                Cookie information, when applicable

PRODUCT EXPERIENCE (separate from marketing site)
└── [actual Notch application / sign-in / onboarding destination]
```

### 2.2 Future multi-product sitemap

When a second real product launches, evolve the structure deliberately:

```text
COMPANY WEBSITE
/
├── /products               Product index (introduce when useful)
│   ├── /notch              Existing stable Notch route
│   ├── /[product-two]      New product landing page
│   └── /[product-three]    Future product landing page
├── /about
├── /journal
│   └── /journal/[slug]
├── /contact
├── /privacy
└── /terms
```

Do not move `/notch` just to create `/products/notch`. Stable URLs are valuable. A product directory can link to `/notch` and to future stable product routes.

### 2.3 Navigation evolution

**At launch:**

`[Company wordmark]     Notch   About   Journal*   Contact     [Explore Notch ↗]`

`*` Journal appears only when there is enough real content to justify it. If it is not active, remove the link rather than showing a dead page.

**After a second product launches:**

`[Company wordmark]     Products   About   Journal   Contact     [Explore products ↗]`

The Products menu can be a small, accessible dropdown or a simple index link. Do not build a complex mega-menu until the portfolio actually needs one.

### 2.4 Global page shell

Every company marketing page uses the same structural shell:

```text
┌──────────────────────────────────────────────────────────────┐
│ Utility/announcement strip (only when there is a real update)│
├──────────────────────────────────────────────────────────────┤
│ Header: wordmark | primary navigation | primary CTA           │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                     PAGE-SPECIFIC CONTENT                    │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Shared closing CTA (where useful; not on every legal page)    │
├──────────────────────────────────────────────────────────────┤
│ Footer: company | explore | contact | legal | social          │
└──────────────────────────────────────────────────────────────┘
```

Header and footer should be recognizable but not visually dominate the content. Use the page's section compositions to create rhythm; do not repeat identical cards or identical centered sections on every page.

---

## 3. Design canvas and composition standards

Use these as Figma planning frames. The layout must still be fluid between them.

| Frame | Use | Main design check |
|---|---|---|
| 1440 × 1000 | Primary desktop design canvas | Full 12-column composition, hero rhythm, wide product visual |
| 1280 × 900 | Standard laptop | Check headline wrapping and content width |
| 1024 × 900 | Small desktop / large tablet landscape | Navigation and split layouts still work |
| 768 × 1024 | Tablet portrait | Recompose multi-column sections, not just shrink them |
| 390 × 844 | Primary mobile | Clear hierarchy, readable text, usable touch controls |
| 360 × 800 | Narrow mobile | No horizontal overflow or cramped controls |

### 3.1 Global section rhythm

Use a consistent section system but vary the composition:

- Desktop section padding: generally 112–160 px vertically for major story sections.
- Tablet section padding: generally 80–112 px.
- Mobile section padding: generally 64–88 px.
- Small utility sections: 32–64 px, depending on content.
- Keep section spacing large enough to create editorial pacing, but never use blank space to hide missing content.
- Alternate between open canvas, contained product panels, full-bleed imagery, and one or two contrasting dark sections where they strengthen the story.

### 3.2 Layout motifs to reuse

1. **Editorial split:** headline or copy across 5–6 columns; visual across 6–7 columns.
2. **Monumental statement:** one large line or short phrase across the grid; supporting copy and metadata offset below.
3. **Product stage:** large product-interface visual with a narrow text rail and section index.
4. **Numbered index:** rows with number, title, description, and directional arrow.
5. **Full-bleed interlude:** one visual or message across the content width; use sparingly.
6. **Quiet reading column:** narrow measure for About, Journal, legal, and long-form content.

Avoid making every section a rounded rectangle. Use cards only when content is genuinely grouped or interactive.

---

## 4. Homepage blueprint — `/`

### 4.1 Homepage purpose

The homepage is the parent company’s front door. It must answer three questions quickly:

1. What kind of company is this?
2. What is its first product, Notch?
3. Where should I go next?

It should not attempt to explain every Notch feature. That belongs on `/notch`.

### 4.2 Page sequence

Build the homepage in this order:

1. Header
2. Hero — company identity and point of view
3. Featured product — Notch
4. Company statement / philosophy
5. How the company builds — principles or approach
6. About preview — who is behind the company
7. Journal preview — only when real articles exist
8. Closing CTA
9. Footer

A small status strip can be added above the header only for a real product launch, beta opening, event, or important announcement. It must be removable and must not become a permanent decoration.

### 4.3 Desktop wireframe

```text
1440px DESKTOP — HOMEPAGE
┌────────────────────────────────────────────────────────────────────┐
│ WORDMARK        NOTCH     ABOUT     JOURNAL*     CONTACT   [CTA ↗]  │
├────────────────────────────────────────────────────────────────────┤
│ 01 / INDEPENDENT PRODUCT COMPANY                    BASED IN [REAL] │
│                                                                    │
│  We build useful things              ┌───────────────────────────┐ │
│  for a digital world.                 │                           │ │
│                                      │  ART-DIRECTED HERO VISUAL │ │
│  Short, specific company             │  OR REAL NOTCH UI CROP    │ │
│  introduction.                       │                           │ │
│                                      └───────────────────────────┘ │
│  [Discover Notch ↗]  [About us →]                                  │
│                                                                    │
│ 01 — DESIGN / ENGINEERING / PRODUCTS               SCROLL TO EXPLORE│
├────────────────────────────────────────────────────────────────────┤
│ 02 / FIRST PRODUCT                                                 │
│                                                                    │
│  NOTCH                                                              │
│  Product description grounded in the actual product.               │
│  [Explore Notch ↗]                                                  │
│                         ┌────────────────────────────────────────┐  │
│                         │                                        │  │
│                         │       LARGE REAL PRODUCT SCREEN        │  │
│                         │       OR APPROVED DEMONSTRATION        │  │
│                         │                                        │  │
│                         └────────────────────────────────────────┘  │
├────────────────────────────────────────────────────────────────────┤
│ 03 / POINT OF VIEW                                                 │
│                                                                    │
│  A large, memorable company statement.                              │
│  One short paragraph explaining what the company believes.          │
├────────────────────────────────────────────────────────────────────┤
│ 04 / HOW WE BUILD                                                  │
│                                                                    │
│  01  PRINCIPLE       02  PRINCIPLE       03  PRINCIPLE              │
│      Short proof        Short proof          Short proof            │
├────────────────────────────────────────────────────────────────────┤
│ 05 / THE PEOPLE                                                    │
│                                                                    │
│  Founder/company story                 Approved founder image(s)    │
│  [Read about us →]                                                  │
├────────────────────────────────────────────────────────────────────┤
│ 06 / JOURNAL (ONLY IF ACTIVE)                                       │
│  Featured article + two recent entries                              │
├────────────────────────────────────────────────────────────────────┤
│ 07 / CLOSING CTA                                                   │
│  A short invitation to explore Notch or contact the company.        │
├────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                              │
└────────────────────────────────────────────────────────────────────┘
```

### 4.4 Hero composition

**Purpose:** establish the parent brand, not explain Notch in detail.

Recommended composition on a 12-column grid:

- Top micro-label: `INDEPENDENT PRODUCT COMPANY` or another truthful classification.
- Main headline: spans approximately 7 columns; 2–3 lines maximum at desktop.
- Supporting paragraph: spans approximately 4–5 columns; concise and specific.
- Primary CTA: `Explore Notch` or the approved product action.
- Secondary CTA: `About the company`.
- Visual area: 5–6 columns, positioned to create balance with the headline. It may be an abstract material study, a custom graphic system, or a real Notch interface composition.
- Bottom edge: small section index, discipline label, or scroll cue.

**Visual direction:** one high-quality visual with depth, lighting, and precise framing. Do not use a generic stock photo of people looking at a laptop. Do not use a floating generic dashboard that does not resemble Notch.

**Hero visual decision rule:**

1. If the Notch interface is visually strong and can be shown accurately, use a carefully art-directed product crop or real interface composition.
2. If the product UI is not ready for public display, use an original abstract brand visual that does not imply nonexistent functionality.
3. Do not add a 3D asset merely to fill space. It must reinforce the identity and load efficiently.

### 4.5 Featured Notch section

This is the most important section after the hero because Notch is the only current product.

**Composition:**

- Section marker: `01 / FIRST PRODUCT`.
- Large wordmark: `Notch`.
- One-sentence product explanation based on verified product information.
- One proof point: a real capability, supported workflow, or clear product outcome. If unknown, omit it.
- Main screenshot or visual demonstration: large enough to read as a product, not a tiny thumbnail.
- CTA: `Explore Notch`.
- Optional status label: `In development`, `Beta`, or `Available` only after confirmation.

The screenshot should be a real capture or carefully reconstructed, accurate interface. Never invent charts, activity, metrics, user avatars, or controls for decoration.

### 4.6 Company statement section

Use a visually different composition to reset the page rhythm. Prefer a full-width dark section or a very large typographic statement on the light canvas.

- One concise statement about the company's approach.
- One supporting paragraph.
- Optional small signature graphic or line motif.
- No claims about impact, scale, or customer outcomes unless they can be substantiated.

This section is a brand point of view, not an advertisement. Avoid vague stacked slogans.

### 4.7 Principles / approach section

Use three principles as a simple editorial index, not three generic icon cards.

Each row or column contains:

- Two-digit index.
- Principle title.
- One concise explanation.
- Optional small visual mark or line graphic.

Only include principles the founders genuinely endorse. Examples such as clarity, utility, craft, or thoughtful engineering are placeholders to be approved—not mandatory brand claims.

### 4.8 About preview

- Section label: `THE PEOPLE / THE COMPANY`.
- A short paragraph that leads into the full About page.
- Real founder or workspace photography if approved; otherwise use a strong typographic composition.
- Link: `About the company`.

Do not create a fake team roster or display stock portraits as founders.

### 4.9 Journal preview

Only show this section if at least one meaningful article exists and the team intends to maintain it.

- One featured article with image, category, title, and date.
- Up to two smaller recent articles.
- Link to the archive.
- If no articles are ready, omit this section completely.

### 4.10 Closing CTA

The final homepage section should feel like a confident conclusion, not another sales banner.

- Large one- or two-line invitation.
- One clear next action: explore Notch or contact the company.
- Keep secondary links in the footer.

---

## 5. Notch product landing page — `/notch`

### 5.1 Purpose

This is the dedicated product explanation and conversion page. It should answer:

- What is Notch?
- Who is it for?
- What problem does it address?
- How does it work?
- What can it actually do today?
- What should the visitor do next?

The page must be based on the actual Notch project. Since Notch's product category and features are not defined in this architecture file, every product statement is a verified-content slot.

### 5.2 Product page sequence

1. Product-specific header
2. Product hero
3. Main product demonstration
4. Problem / context
5. Core capabilities
6. How it works
7. Deeper product walkthrough
8. Product status / availability / pricing (only verified information)
9. FAQ (real questions)
10. Final product CTA
11. Product footer with company connection and support links

Not every product needs ten long sections. If Notch is simple, combine sections rather than adding filler. The page should be as long as the amount of useful proof requires.

### 5.3 Product header

At desktop:

`[Company mark / Notch mark]   Features   How it works   FAQ   [Open Notch ↗]`

- The product mark should be clear.
- Add in-page anchors only for sections that exist.
- The right-side CTA must match the actual product state.
- Include a quiet `Back to company` link in the menu or footer.

### 5.4 Product hero composition

Recommended layout:

- Eyebrow: `A PRODUCT BY [COMPANY]`.
- Large headline naming the real outcome Notch provides.
- Supporting paragraph explaining the product in plain language.
- Primary CTA based on launch status.
- Secondary CTA: `See how it works` or another truthful anchor.
- Large product screenshot, interaction, or demo below or beside the copy.

Do not lead with meaningless statements such as “The future starts here” without clearly stating what the product is.

### 5.5 Product demonstration

Give the real interface enough room to communicate. Choose one of these patterns:

- **Single hero capture:** one large, sharp screenshot with callouts for important areas.
- **Guided sequence:** three to five real screens showing a genuine workflow.
- **Short product video:** only if it is clear, captioned, lightweight, and demonstrates the real product.
- **Interactive demo:** only if it works with keyboard, touch, and reduced-motion settings and does not require false data.

Every visual callout must correspond to a real feature or interface element. Avoid a carousel that hides important product information behind arrows.

### 5.6 Problem and outcome section

Structure:

- The visitor's current situation or pain point.
- What becomes easier with Notch.
- How the product achieves that outcome.

Use specific, evidence-based language. Do not exaggerate the problem to make the product seem essential.

### 5.7 Capability / feature index

For each approved capability:

- Number and feature name.
- One-sentence explanation.
- Real supporting screenshot, diagram, or concise visual.
- Optional link to a deeper explanation.

Use an editorial list or two-column feature layout. Do not default to a grid of six identical cards.

If only two or three capabilities are genuinely ready, show only those. Accuracy is more premium than inflated feature counts.

### 5.8 How it works

Explain the real workflow in three or four steps maximum. Use numbered rows or a horizontal sequence on desktop; stack them vertically on mobile.

Each step should say:

1. What the user does.
2. What Notch does.
3. What the user gets next.

Keep each step understandable without animation.

### 5.9 Pricing and availability rules

Only publish pricing after the pricing model is decided. Only publish availability language after the release status is confirmed.

CTA state mapping:

| Actual state | Primary CTA | Supporting text |
|---|---|---|
| Pre-launch | Join the waitlist | Explain what happens after joining |
| Private beta | Request access | Explain who can request access and how it works |
| Public beta | Try the beta | State any meaningful limitations honestly |
| Launched | Get started / Sign in | Link to the real application destination |
| Paid product | View plans / Get started | Display real prices, billing terms, and plan details |

Never mix “Join waitlist”, “Get started”, and “Request access” as equal primary CTAs. One state, one main action.

### 5.10 FAQ

Use real product questions gathered from actual users or support conversations. Potential topics to validate include:

- What is Notch?
- Who can use it?
- What does it require?
- Is there a free plan or trial?
- How is data handled?
- Where can I get help?

Do not publish answers until the relevant policy and product behavior are confirmed. Link privacy and terms where relevant.

### 5.11 Product page ending

- Repeat the primary action.
- Provide one short statement reinforcing the real product outcome.
- Link to product support, privacy, terms, and the parent company.

---

## 6. About page — `/about`

### 6.1 Purpose

Establish the people, thinking, and reason behind the parent company. This is not a long sales page and not a generic agency services page.

### 6.2 Page structure

1. Editorial About hero.
2. Origin / company story.
3. Point of view or mission.
4. Working principles.
5. Founders.
6. Current focus: building Notch.
7. Closing contact link.

### 6.3 Desktop composition

```text
┌─────────────────────────────────────────────────────────────────┐
│ ABOUT / 01                                                       │
│                                                                  │
│ A clear, confident headline.       One short positioning note.   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│ COMPANY STORY (narrow reading column)  LARGE APPROVED IMAGE      │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│ OUR POINT OF VIEW                                                │
│ Large statement across the grid                                  │
│ Supporting explanation                                           │
├─────────────────────────────────────────────────────────────────┤
│ PRINCIPLES                                                       │
│ 01 / ...       02 / ...       03 / ...                            │
├─────────────────────────────────────────────────────────────────┤
│ THE FOUNDERS                                                     │
│ Approved portraits + real names + concise biographies            │
├─────────────────────────────────────────────────────────────────┤
│ CURRENT FOCUS: NOTCH                                             │
│ Short introduction + link to Notch                               │
├─────────────────────────────────────────────────────────────────┤
│ CONTACT CTA + FOOTER                                             │
└─────────────────────────────────────────────────────────────────┘
```

### 6.4 Founder content

For each founder, use only approved details:

- Name.
- Role or area of responsibility, if agreed.
- Portrait or approved alternative image.
- Short biography focused on relevant work and interests.
- Optional public profile links.

If the founders do not want portraits or personal details online, use a collective company introduction instead. Do not invent credentials.

---

## 7. Contact page — `/contact`

### 7.1 Purpose

Make it easy to reach the company without creating unnecessary steps.

### 7.2 Page layout

Desktop: 12-column editorial split.

- Left 5 columns: large title, short invitation, company email, response expectation only if the team can honor it, and public social links.
- Right 7 columns: concise contact form on the page canvas or a subtle paper surface.
- Small metadata: `GENERAL ENQUIRIES`, `PARTNERSHIPS`, or other categories only if the company actually handles them.

Mobile: title and contact details first, form second. No side-by-side fields that become too narrow.

### 7.3 Form fields

Recommended minimum:

- Name.
- Email.
- Subject or enquiry type (optional unless it is genuinely useful).
- Message.
- Privacy acknowledgement only if legally and operationally required.

Implementation requirements:

- Visible labels, not placeholder-only labels.
- Clear required/optional indicators.
- Inline validation with useful error messages.
- Loading, success, and failure states.
- Server-side validation and spam protection appropriate to the stack.
- Keyboard access and visible focus.
- Do not claim a message was sent until the server confirms success.

### 7.4 Success state

After successful submission, show a calm confirmation with the next relevant action. Do not expose internal server errors or silently clear a failed form.

---

## 8. Journal architecture — `/journal`

### 8.1 Launch rule

The Journal is optional. It is better to omit it at launch than publish an empty archive with placeholder articles. Add it to navigation after the team has real content and a reasonable publishing intention.

### 8.2 Archive layout

- Page title and short editorial introduction.
- One featured article (only if a genuine feature exists).
- Remaining articles in an editorial list or uneven grid.
- Each item: category, title, short excerpt, date, and reading time if calculated accurately.
- Pagination or a “Load more” control when needed.
- Category filters only when there are enough articles to make filtering useful.

Prefer an editorial list for a small journal. Do not force a complex card grid onto three articles.

### 8.3 Article detail template

- Breadcrumb: Journal / Category.
- Category and publication date.
- Large headline and standfirst.
- Author only if the author is known and approved.
- Hero image only when it adds meaning.
- Narrow reading column with strong heading hierarchy.
- Inline images, diagrams, or pull quotes when genuinely useful.
- Related articles based on real category or editorial selection.
- Previous / next article navigation where appropriate.
- Share controls only if they work and are useful.

Long-form content must remain easy to read on mobile and keyboard-accessible. Avoid scroll effects that interfere with reading.

---

## 9. Legal and utility pages

### 9.1 Privacy — `/privacy`

A clear reading page with:

- Page title.
- Last-updated date.
- Short summary.
- Table of contents for long policies.
- Readable legal text.
- Contact method for privacy enquiries.

The policy must reflect what the company and Notch actually collect and do. Do not copy a template and leave inaccurate statements.

### 9.2 Terms — `/terms`

Publish when applicable to the product or company. Ensure the terms match real service behavior, billing, account rules, jurisdiction, and company details. Obtain appropriate legal review before relying on them.

### 9.3 Cookies — `/cookies`

Publish a separate cookie page only when it is required or useful for the actual site and tracking setup. Do not introduce a consent banner without a real cookie/analytics basis and an appropriate implementation.

### 9.4 404 page

Create a designed but useful not-found page:

- Clear “Page not found” message.
- One sentence explaining the situation.
- Link back home.
- Link to Notch if relevant.
- Keep the same global type, grid, and footer system.

### 9.5 Loading and error states

Use loading states only when a real asynchronous operation exists. Keep error messages actionable and human-readable. Do not build a theatrical loader that delays access to content.

---

## 10. Future product portfolio system

### 10.1 Build for growth without pretending growth has happened

At launch, the site should feel intentionally focused on Notch. It should not show empty “coming soon” cards or invented product names. Future flexibility belongs in the underlying content model and templates, not in public placeholder content.

### 10.2 Product entity model

Use a structured product content model, even if Notch is initially hardcoded. Suggested fields:

| Field | Type | Purpose |
|---|---|---|
| `name` | string | Public product name |
| `slug` | string | Stable route identifier |
| `shortDescription` | string | One-line product explanation |
| `description` | rich text | Full product summary |
| `status` | enum | `draft`, `private_beta`, `public_beta`, `live`, `retired` |
| `logo` | asset | Product mark |
| `heroVisual` | asset/reference | Approved hero visual |
| `screenshots` | asset list | Real product screenshots |
| `features` | structured list | Verified capabilities |
| `primaryAction` | object | CTA label and destination for current status |
| `supportUrl` | URL | Actual help destination, if available |
| `pricingUrl` or `pricing` | URL / structured data | Only if pricing is public |
| `seo` | object | Title, description, social image |
| `displayOrder` | number | Portfolio ordering |
| `isFeatured` | boolean | Whether to feature on homepage |

A product must remain unpublished until its content is approved. Draft and retired products should not appear in navigation or public lists.

### 10.3 Future product index — `/products`

Introduce the Products index when there are at least two public products or when visitors genuinely need a portfolio overview.

Recommended layout:

1. Editorial header: “Products” plus a concise company statement.
2. Featured product area for the flagship or newest product.
3. Product index with real names, brief descriptions, status, and visuals.
4. Optional company statement or product philosophy.
5. Footer.

Do not use a filter bar until there are enough products or categories to warrant one.

### 10.4 Reusable product page template

Every future product page should share a consistent structure:

- Product-specific hero.
- Product demonstration.
- Problem and outcome.
- Capabilities.
- How it works.
- Pricing / availability where relevant.
- FAQ / support.
- CTA.

The content and art direction can differ, but the global navigation, spacing, grid, accessibility, and quality bar should remain coherent.

### 10.5 Navigation change trigger

Change the top navigation from a direct `Notch` link to `Products` only when:

- A second product is real and publicly available or intentionally announced; and
- The product relationship is meaningful to visitors; and
- The index page offers enough value to justify another navigation level.

Otherwise retain the simpler direct link.

---

## 11. Reusable component and template architecture

This is the structural component plan. Use the project's existing framework and naming conventions; do not create every item as a separate component if it is only used once.

### 11.1 Global shell components

- `SiteHeader`
- `DesktopNavigation`
- `MobileNavigation` / `MobileMenu`
- `SiteFooter`
- `PageContainer`
- `SectionHeader`
- `SectionIndex`
- `PrimaryButton`
- `TextLink`
- `InlineArrow`
- `PageTransition` (only if transitions are lightweight and accessible)
- `AnnouncementBar` (conditional; real updates only)

### 11.2 Editorial components

- `EditorialHero`
- `StatementSection`
- `NumberedPrincipleList`
- `EditorialImage`
- `FounderProfile`
- `JournalListItem`
- `ArticleHeader`
- `ReadingColumn`
- `ClosingCTA`

### 11.3 Product components

- `FeaturedProductSection`
- `ProductHero`
- `ProductPreview`
- `ProductFeatureRow`
- `ProductCapabilityIndex`
- `HowItWorksSteps`
- `AvailabilityCTA`
- `ProductFAQ`
- `ProductCard` (used when a real product index exists)
- `ProductStatusLabel` (only for real states)

### 11.4 Form and system components

- `ContactForm`
- `FormField`
- `FormStatus`
- `CookieNotice` (only if required by actual implementation)
- `NotFoundState`
- `ErrorMessage`
- `LoadingState`

### 11.5 Component rules

- Components must take content through clear props or the project's content layer; do not duplicate page markup for each product.
- A reusable component must not force every page into the same layout. Reuse the system, vary the composition.
- Product components must render accurately from the product content model.
- Hide or omit optional content when it is absent. Do not render empty headings or blank panels.
- Use semantic HTML elements and correct heading order.
- Interactive components must work with keyboard, touch, and pointer.

---

## 12. Suggested project structure

Adapt this to the existing framework. It is an example for a component-based application, not a mandate to migrate.

```text
src/
├── app-or-pages/
│   ├── page                 # Homepage
│   ├── notch/               # Notch product landing page
│   ├── about/               # Company story
│   ├── contact/             # Contact page
│   ├── journal/             # Optional journal archive
│   ├── privacy/              # Privacy page
│   ├── terms/                # Terms page, when applicable
│   └── products/             # Add when portfolio has multiple products
├── components/
│   ├── layout/               # Header, navigation, footer, containers
│   ├── editorial/            # Statements, lists, image compositions
│   ├── products/             # Product-specific reusable building blocks
│   ├── forms/                # Contact form and fields
│   └── ui/                   # Buttons, links, labels, accessible primitives
├── content/
│   ├── company               # Approved company content
│   ├── products               # Notch and future product records
│   └── journal               # Real articles only
├── styles/                   # Global tokens and base styles
└── lib/                      # Utilities, validation, content helpers

public/
├── brand/                    # Approved company and Notch brand assets
├── products/notch/           # Notch screenshots and product media
├── company/                  # Approved company photography
└── journal/                  # Article imagery

DESIGN.md
WEBSITE_ARCHITECTURE.md
```

Keep `DESIGN.md` and `WEBSITE_ARCHITECTURE.md` in the repository root so coding agents can find both.

---

## 13. Responsive layout behavior

### 13.1 Desktop

- Use the full 12-column grid.
- Let large type and large imagery create the main visual moments.
- Use split layouts, intentional offsets, and varied section structures.
- Keep paragraphs narrow enough to read.
- Avoid putting the entire page into a centered 900px column.

### 13.2 Tablet

- Shift to an 8-column grid.
- Recalculate the split layouts; do not merely reduce widths.
- Hero visual may move below the headline if the composition becomes crowded.
- Product screenshots should retain enough width to remain meaningful.
- Navigation can collapse when its items no longer fit comfortably.

### 13.3 Mobile

- Use a 4-column grid and a clear single-column reading flow.
- Preserve semantic reading order; do not rely on visual reordering that creates confusing keyboard order.
- Stack hero copy, CTA, and visual in the order that best explains the company.
- Avoid side-by-side tiny text columns.
- Use full-width product visuals with carefully chosen crops.
- Convert horizontal principle rows into vertical numbered rows.
- Use an accessible menu button and a simple mobile navigation panel.
- Keep CTA buttons comfortable to tap and prevent controls from touching each other.
- Do not use hover-only information; all critical content must be visible or available by tap/focus.

### 13.4 Responsive design acceptance

Test every page at the Figma frames in Section 3 and at intermediate widths. Check for:

- No horizontal scrolling caused by layout overflow.
- No clipped headings or missing text.
- No awkward single-word heading lines where a better wrap is possible.
- No unreadably small product screenshots.
- No mobile navigation overlap.
- No sticky elements covering anchors or content.
- No essential interaction that requires a mouse hover.

---

## 14. Interaction and motion choreography

Use `DESIGN.md` for the detailed motion tokens. The architecture defines where motion belongs.

| Page area | Motion purpose | Suggested treatment |
|---|---|---|
| Header | Signal a polished, stable interface | Subtle background/border change on scroll |
| Homepage hero | Establish visual hierarchy | Headline line reveal; visual moves gently into place |
| Featured Notch | Direct attention to product | Screenshot reveal or a restrained interface sequence |
| Statement section | Give a clear editorial pause | Minimal text reveal; avoid a dramatic delay |
| Principles | Help scan the content | Small stagger or line reveal |
| About | Support the narrative | Image mask reveal; short text entrance |
| Journal | Clarify interaction | Underline and arrow transition on hover/focus |
| Contact | Communicate form state | Clear focus, validation, success, and error feedback |
| Product page | Explain a real workflow | Optional step-based demo with manual controls |

### Motion safeguards

- Motion must never block reading, scrolling, form use, or navigation.
- Do not hide meaningful text until a scroll trigger runs; content must remain accessible if scripts fail.
- Provide reduced-motion alternatives.
- Do not rely on parallax or scroll-jacking for layout.
- Animate `transform` and `opacity` where possible; avoid constant layout-changing animations.
- Keep hero animation short and allow the visitor to reach the content immediately.
- Avoid continuous motion in every section. Choose one or two signature moments per page.
- Do not make mobile depend on hover or pointer tracking.

---

## 15. Content system and writing architecture

### 15.1 Content hierarchy

For each page, write content in this order:

1. Page purpose — what the visitor should understand or do.
2. Main headline — one central idea.
3. Supporting explanation — plain language, specific and truthful.
4. Evidence — real product UI, process, details, or approved facts.
5. Action — one clear next step.

### 15.2 Company voice

- Clear, direct, calm, and confident.
- Intelligent but not filled with jargon.
- Ambitious without making unsupported claims.
- Short, purposeful sentences.
- Avoid generic phrases such as “revolutionizing the future,” “cutting-edge solutions,” or “unlock limitless potential.”
- Avoid calling the company an agency, studio, lab, or platform unless that classification is genuinely accurate and approved.

### 15.3 Notch copy requirements

Before writing the product landing page, collect:

- What Notch is in one sentence.
- Who it is designed for.
- The problem it addresses.
- The primary user outcome.
- The actual core workflows.
- The features that are implemented and safe to announce.
- Current product status.
- Correct primary CTA and destination.
- Current pricing, if any.
- Support and privacy details.

If a fact is unknown, mark it in the working draft as `[CONFIRM: ...]` and do not publish the placeholder.

---

## 16. SEO, sharing, and discoverability

Every public page needs:

- A unique, accurate page title.
- A concise meta description.
- A canonical URL where appropriate.
- A social sharing image with correct brand treatment.
- Descriptive image alternative text where the image conveys information.
- Descriptive link labels (avoid “click here”).
- A meaningful heading hierarchy.
- Internal links between the company and Notch pages.

For product pages, describe what Notch actually is in the title and description once the product category is confirmed. Do not keyword-stuff or claim categories/features that do not apply.

For Journal articles, provide article titles, descriptions, publication dates, and structured metadata only when those values are real and maintained.

---

## 17. Analytics and conversion measurement

Add analytics only with an appropriate privacy approach and only for events that the company will use.

Useful high-level events:

- `notch_cta_clicked` — user selected the primary Notch action.
- `notch_demo_started` / `notch_demo_completed` — only if an actual demo exists.
- `contact_form_submitted` — only after successful server confirmation.
- `journal_article_opened` — if Journal is active.

Do not track unnecessary personal information. Never place form contents, emails, names, or sensitive user data in analytics event payloads.

Measure outcomes with context; raw click counts alone do not prove that the website is effective.

---

## 18. Performance and accessibility acceptance criteria

The site should feel premium because it responds quickly and predictably.

### Performance targets

Use current Core Web Vitals guidance as the measurement baseline:

- LCP: aim for 2.5 seconds or less.
- INP: aim for 200 milliseconds or less.
- CLS: aim for 0.1 or less.

Measure real user experience at the 75th percentile where field data is available, and segment mobile and desktop. Optimize the actual largest image and fonts first. Do not add large videos, 3D scenes, or animation libraries without a clear purpose.

### Accessibility requirements

- Semantic page landmarks and heading hierarchy.
- Full keyboard navigation.
- Visible focus indicators.
- Correct labels and error messaging for forms.
- Sufficient text and control contrast.
- Alternative text for meaningful images; decorative imagery should not create redundant announcements.
- Captions or transcripts for meaningful video/audio.
- Reduced-motion support.
- Touch targets that meet WCAG 2.2 AA requirements; use at least 24 × 24 CSS pixels where applicable and prefer larger, comfortable controls for primary actions.
- Do not convey information by color alone.

Do not treat accessibility as a final visual audit. Include it while designing the components and interactions.

---

## 19. Figma and design-file organization

Create one design file with pages in this order:

```text
00 — Cover & Project Notes
01 — Foundations
02 — Components
03 — Company / Homepage
04 — Product / Notch
05 — About & Contact
06 — Journal & Legal (if active)
07 — Responsive / Mobile
08 — Prototype Flows
09 — Archive / Exploration
```

### 19.1 Foundations page

Include:

- Approved color tokens.
- Type styles and text hierarchy.
- Desktop, tablet, and mobile grid examples.
- Spacing scale.
- Border and corner styles.
- Image treatment.
- Motion behavior notes.

These values should match `DESIGN.md`. Do not create a competing set of tokens in Figma.

### 19.2 Components page

Create reusable variants for:

- Header / mobile menu.
- Footer.
- Primary, secondary, and text buttons.
- Section index and label.
- Product preview.
- Product feature row.
- Numbered principle row.
- Article list item.
- Form field and form states.
- CTA section.

Show default, hover, focus, active, disabled, and error states where appropriate.

### 19.3 Page design frames

For every page, design:

- Desktop 1440px.
- Mobile 390px.
- Tablet 768px where the layout materially differs.

Do not wait until the end to make mobile. Design the mobile composition at the same time as the desktop composition.

### 19.4 Prototype flows

At minimum prototype these journeys:

1. Homepage → Notch → product primary CTA.
2. Homepage → About → Contact.
3. Mobile menu → Notch → back to company.
4. Contact form → validation → success state.

---

## 20. Recommended design and implementation sequence

Follow this sequence to avoid polishing low-priority pages before the core structure is settled.

### Phase 1 — Content and facts

- Confirm company name, logo, company description, and contact details.
- Confirm exactly what Notch does.
- Confirm Notch status and primary CTA.
- Collect real product screenshots and approved company imagery.
- List verified features and unanswered content questions.

**Exit condition:** no critical product copy depends on guessing.

### Phase 2 — Architecture and low-fidelity wireframes

Design in this order:

1. Homepage.
2. Notch landing page.
3. About.
4. Contact.
5. Footer, legal, and optional Journal templates.

Use grayscale wireframes first. Confirm content order, visual hierarchy, and conversion paths before fine styling.

**Exit condition:** every page has a clear purpose, section sequence, and next action.

### Phase 3 — Visual direction and hero exploration

Create 2–3 genuinely different hero compositions within the same Swiss Modernism 2.0 system. Explore type scale, visual placement, asymmetry, and screenshot treatment. Select one direction and apply it to the homepage and Notch page before styling every secondary page.

**Exit condition:** the parent company and Notch are related but clearly distinguishable.

### Phase 4 — Foundations and component library

Set up the tokens and shared components from `DESIGN.md`. Build desktop and mobile variants and interaction states.

**Exit condition:** new sections can be composed without inventing ad-hoc styling.

### Phase 5 — High-fidelity page design

Complete desktop, tablet, and mobile designs. Add motion notes to the prototype. Verify every visual uses real or clearly marked temporary assets.

**Exit condition:** all launch pages and key interaction states are approved.

### Phase 6 — Implementation

Implement in this order:

1. Shared layout, header, footer, tokens.
2. Homepage.
3. Notch landing page.
4. About and Contact.
5. Legal pages that are required for launch.
6. Journal only if it is active.
7. 404, loading, and error states.

Keep the Notch application separate and link to its real destination.

### Phase 7 — QA and launch

- Test the key visitor journeys.
- Test keyboard and touch navigation.
- Check mobile layouts at narrow widths.
- Test reduced motion.
- Check image quality, loading, and layout shift.
- Verify metadata, social preview, and links.
- Submit the contact form and verify server-side success/failure states.
- Remove all placeholders and unpublished future product content.

---

## 21. Launch checklist

### Brand and content

- [ ] Company name, wordmark, and contact information are approved.
- [ ] Notch description is accurate and approved.
- [ ] Product status and CTA are accurate.
- [ ] Every screenshot shows the real product.
- [ ] Founder details and images are approved, or omitted.
- [ ] No invented metrics, testimonials, clients, awards, or future products.

### Architecture

- [ ] Homepage introduces the company and leads to Notch.
- [ ] Notch page explains the actual product.
- [ ] About page describes the real company.
- [ ] Contact works end to end.
- [ ] Journal is hidden until real articles exist.
- [ ] Legal pages are accurate and applicable.
- [ ] Navigation is compact and correct for the one-product stage.
- [ ] Future product routes can be added without moving `/notch`.

### Design and interaction

- [ ] All pages follow `DESIGN.md`.
- [ ] Grid and typography are consistent.
- [ ] Sections have varied, intentional compositions.
- [ ] Motion supports content rather than delaying it.
- [ ] Mobile is designed intentionally, not merely compressed.
- [ ] Buttons, links, menus, and forms have complete states.

### Technical quality

- [ ] No horizontal overflow at mobile widths.
- [ ] No broken links or dead CTAs.
- [ ] Images are responsive and optimized.
- [ ] Font loading does not cause avoidable layout shifts.
- [ ] Reduced-motion preference is respected.
- [ ] Keyboard focus is visible and logical.
- [ ] Contact errors and success states are handled correctly.
- [ ] Core Web Vitals are measured and reviewed.

---

## 22. Final art-direction instruction

Create a company website that feels **quietly distinctive, highly composed, and exceptionally deliberate**.

The homepage should feel like the opening spread of a contemporary Swiss design publication translated into a digital product-company experience. It should have a strong typographic hero, one memorable visual, and a substantial Notch feature—not a wall of generic service cards.

The Notch page should shift from company storytelling to product clarity. Show the real interface, explain the real workflows, and make the next action obvious.

The About page should feel human and credible. The Contact page should feel calm and effortless. The Journal should feel editorial, but only exist when the company has something worth publishing.

Most importantly: **design for one real product today and a scalable product system tomorrow.** Do not make the public site look like a multi-product company before it becomes one. Build the flexibility into the architecture, not into fake content.

---

## 23. Research and reference sources

These references inform the information architecture, Swiss-inspired web composition, responsive approach, accessibility, and performance standards. They are starting points for study—not templates to copy.

### Information architecture and navigation

- Nielsen Norman Group — [Information Architecture vs. Sitemaps](https://www.nngroup.com/articles/information-architecture-sitemaps/). Defines the relationship between content organization, navigation, and sitemap planning.

### Swiss-inspired digital design

- Swiss Themes — [8 Swiss-Style Website Examples and What Makes Them Work](https://swissthemes.design/insights/swiss-style-website-examples). Contemporary examples covering grids, typography, whitespace, and motion.
- Webflow — [Timestate website template](https://webflow.com/templates/html/timestate-website-template). A reference for a Swiss-inspired 12-column grid, editorial imagery, reusable pages, and restrained interactions.
- UI Skills — [Swiss Editorial Grid Playbook](https://uiskills.design/playbooks/swiss-editorial-grid). A practical reference for monumental typography and disciplined grid composition.

### Responsive web design

- MDN — [Responsive web design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design). Fluid layouts, responsive images, and designing for different viewport sizes.
- MDN — [CSS media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries). Viewport and device capability adaptation.

### Accessibility and motion

- W3C — [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/wcag/). Accessibility success criteria, including focus, interaction, and target size.
- MDN — [Using media queries for accessibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility). `prefers-reduced-motion` and user preference support.

### Performance

- web.dev — [Core Web Vitals](https://web.dev/articles/vitals). Current field-measured loading, responsiveness, and visual stability metrics.
- web.dev — [Largest Contentful Paint](https://web.dev/articles/lcp). Guidance on perceived loading performance and the main visible content.

---

**End of document.** Use this architecture with `DESIGN.md`; neither file replaces confirmation of the real company and Notch content.
