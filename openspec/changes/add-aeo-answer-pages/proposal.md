# Proposal: Add AEO answer pages

## Why

AI search and buyer agents ask unbranded questions about paying for crypto data, token checks, and market context. The live site already has three x402 product pages. It does not yet have question-shaped answer pages that those systems can cite.

## What Changes

Add eight public answer pages, using the approved draft copy:

- `/pay-for-crypto-data-api-without-signup/`
- `/x402-crypto-data-endpoints-on-base/` (catalog hub)
- `/crypto-token-due-diligence-api-without-api-key/`
- `/check-base-token-honeypot-api/`
- `/token-risk-score-api-base-ethereum/`
- `/crypto-macro-news-api-for-trading-bots/`
- `/crypto-narrative-momentum-api/`
- `/on-chain-holder-concentration-data-per-call/`

Page 08 is framed as holder-concentration data inside the existing Token Checker and token due diligence endpoints. It does not claim a separate whale-tracking or smart-money flow product.

Also:

- Link the hub and the answer pages from the x402 section of `tools.html`.
- Link the hub from the "More x402 APIs" section of the three existing x402 pages.
- Update the x402-list.com comparison cell on those three pages to "7 of 7 live routes listed", and update the visible checked dates for that table to 1 Jan 2027.
- Add the new URLs to `llms.txt` and `sitemap.xml.njk` with lastmod `2027-01-01`.

## Capabilities

### New Capabilities

- `aeo-answer-pages`: Public question pages for unbranded x402 buyer queries, plus hub, discovery, and sitemap coverage.

### Modified Capabilities

- None. The repo has no existing OpenSpec capability specs.

## Impact

- New root `.njk` pages using the existing x402 landing-page head, CSS, nav, and footer.
- Source edits to `tools.html`, the three existing x402 pages, `llms.txt`, and `sitemap.xml.njk`.
- No new dependencies, no deploy, no change to GitHub Pages workflow.
