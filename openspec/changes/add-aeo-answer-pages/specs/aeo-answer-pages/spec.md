# Spec Delta

## Purpose

Publish question-shaped answer pages so agents and AI search can cite how Messy Virgo sells crypto data and token checks over x402, using only approved public facts.

## ADDED Requirements

### Requirement: Eight answer pages exist
The site MUST publish these indexable pages, each with a self canonical under `https://www.messyvirgo.com/`:

- `https://www.messyvirgo.com/pay-for-crypto-data-api-without-signup/`
- `https://www.messyvirgo.com/x402-crypto-data-endpoints-on-base/`
- `https://www.messyvirgo.com/crypto-token-due-diligence-api-without-api-key/`
- `https://www.messyvirgo.com/check-base-token-honeypot-api/`
- `https://www.messyvirgo.com/token-risk-score-api-base-ethereum/`
- `https://www.messyvirgo.com/crypto-macro-news-api-for-trading-bots/`
- `https://www.messyvirgo.com/crypto-narrative-momentum-api/`
- `https://www.messyvirgo.com/on-chain-holder-concentration-data-per-call/`

#### Scenario: Built site contains the pages
- **WHEN** the site is built
- **THEN** `_site` contains an `index.html` for each of the eight URLs
- **AND** each page has robots `index, follow`, exactly one H1, and parseable JSON-LD

### Requirement: Answer page structure
Each answer page MUST use the existing x402 landing-page shell and this visible order: breadcrumb, H1 question, direct answer, optional key facts from the draft, body sections, FAQ, related links, disclaimer.

#### Scenario: Shared chrome
- **WHEN** a visitor opens an answer page
- **THEN** the page includes the shared head, nav, and footer
- **AND** it uses `/css/x402-api.css` and the existing x402 classes
- **AND** tables remain usable at 360 px

### Requirement: JSON-LD matches the page
FAQPage entries MUST match the visible FAQ text. BreadcrumbList MUST be Home (`https://www.messyvirgo.com/`) then Tools (`https://www.messyvirgo.com/tools.html`) then the page. Offer prices MUST be strings with two decimals and `priceCurrency` USD.

#### Scenario: FAQ parity
- **WHEN** a crawler reads FAQPage JSON-LD
- **THEN** each question and answer matches the visible FAQ word for word

### Requirement: Holder concentration page stays within live products
The holder-concentration page MUST describe holder KPIs delivered by Token Checker (`GET /api/v1/paid/token-security/compact`, $0.10) and token due diligence (scorecard $0.10, compact $0.15, report $0.50). It MUST NOT claim a separate whale-tracking or smart-money flow endpoint. The words "whale" MUST NOT appear in the title, H1, meta description, slug, or headings. The FAQ question heading MUST be "Does Messy Virgo sell a separate endpoint for tracking large holders?". The page MUST NOT list or link holder wallet addresses.

#### Scenario: Honest product boundary
- **WHEN** a reader opens `/on-chain-holder-concentration-data-per-call/`
- **THEN** the page states that Messy Virgo does not sell a separate whale-tracking or smart-money flow endpoint
- **AND** it points to holder KPIs in the existing token checks

### Requirement: Hub, tools, llms.txt, and sitemap
`tools.html` MUST link the hub and the eight answer pages after the three existing x402 API page links. The three existing x402 pages MUST link the hub. `llms.txt` MUST list the hub and the eight answer pages after the existing x402 API pages section. The sitemap MUST include the eight URLs with lastmod `2027-01-01`.

#### Scenario: Discovery surfaces
- **WHEN** the site is built
- **THEN** `_site/llms.txt` and `_site/sitemap.xml` contain the eight answer-page URLs
- **AND** `tools.html` links to the hub and the other answer pages

## MODIFIED Requirements

### Requirement: x402-list.com route count on product pages
The comparison-table cell "x402 routes listed on x402-list.com" on the three existing x402 pages MUST read "7 of 7 live routes listed". Visible checked dates for that table MUST be 1 Jan 2027.

#### Scenario: Listing cell update
- **WHEN** a visitor opens an existing x402 product page
- **THEN** the Messy Virgo x402-list.com cell says "7 of 7 live routes listed"
- **AND** the table checked date is 1 Jan 2027
