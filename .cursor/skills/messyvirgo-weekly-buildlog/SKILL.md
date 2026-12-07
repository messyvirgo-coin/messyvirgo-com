---
name: messyvirgo-weekly-buildlog
description: Adds a new monthly build log entry to the Messy Virgo site at the top of the timeline, repositions the Community CTA once, and updates sitemap lastmod. Use when publishing the monthly Build Log, adding a build log month, /messy-add-weekly-buildlog, or editing about/buildlog.html for progress summaries. The folder name is unchanged.
---

# Messy Virgo monthly build log

The skill folder stays `.cursor/skills/messyvirgo-weekly-buildlog/` so existing references keep working. The cadence is monthly.

## Files

- **Build log source**: `about/buildlog.html` (Eleventy `permalink: /buildlog.html`, not a root-level `buildlog.html`).
- **Sitemap**: `sitemap.xml.njk`. Update the `<url>` whose `<loc>` is `https://www.messyvirgo.com/buildlog.html`.
- **Runbook**: `docs/weekly-build-log-runbook.md` (file name kept).

## Month window

As of 7 December 2026, the Build Log is published once a month. One entry covers the previous calendar month (ICT, UTC+7), from the 1st at 00:00 through the last day at 24:00. Publish on the **first Monday** of the following month, in the evening (18:00 to 24:00 ICT). Do not include days from the new month. Do not start the next month early.

The first monthly entry covers **December 2026** and is released on the first Monday of January 2027.

- **Display**: `Month of December 2026`
- **`data-month`**: `Dec 2026` (short month, no comma)
- **Sitemap `lastmod`**: the last day of that month, `YYYY-MM-DD` (example `2026-12-31`)
- Keep the CSS class `buildlog-entry-week` on the label. The class name is for styling. It is not the public label.

A catch-up is still **one `.buildlog-entry` per month**, newest first, not one merged block. The Community CTA sits directly under the newest entry only. Never edit or correct older entries. Only add the new month. Older entries keep their `Week of` labels and `data-week` values byte for byte.

Full inputs, exclusion list, preview commands, and done checks: `docs/weekly-build-log-runbook.md`.

## Input from the user

Prefer this shape (freeform ok if sections are obvious):

1. Month line: `Month of <Month> <YYYY>`.
2. **Marketing**, **Business & Operations**, and, when the month reports on Fund OS, **Founders' project: Fund OS**. Follow the 9 November 2026 quality standard in `docs/weekly-build-log-runbook.md`. Do not restate it differently.

Inventory first: one source per bullet, from go-records, the X post log, the clip plan, merged pull requests in `messyvirgo-coin/messyvirgo-platform`, `messyvirgo-coin/messyvirgo-com`, and `MessyFranco/Dashboard`, product and ops files of the month, and the Fund Update snapshots inside the month. Only verified claims. Do not embellish a pull request title. Verify a product price or scope on the live endpoint.

Every bullet names a concrete change or finding and why it matters to readers or holders. About 26 to 31 words is fine. Substance beats brevity. About four bullets per section is the target, not a quota. Fewer strong bullets beat four weak ones.

Forbidden: activity counts (for example "we posted six" of anything), cleanup notes, single-ticker screening filler, and padding. No em dash. Do not use the name Franco in a new entry. Do not write `pp`.

Marketing is real marketing, including internal process improvements (video format, independent quality checks, the reach method). Business & Operations is product and operations, including the x402 Token Checker and x402 products (Messy Virgo products, not marketing), the website, the Fund Update, and tools. Founders' project: Fund OS is process changes from `messyvirgo-coin/messyvirgo-platform`, described by effect, never performance.

Exclusions, and only these: credentials and keys; server, security, and access details; exact Token Checker scoring logic; Fund OS performance; Raid2Earn; volume bots; wallets; BANG LULU; contract or private legal matters; the name Franco in a new entry; `pp`. Do not be more cautious than that.

Self-check each bullet: "Would a holder find this interesting and does it show real progress?" Replace or drop a failure. Reference example for bullet quality: the entry `Week of November 2&ndash;8, 2026`. Never edit or correct older entries. Only add the new month.

If the month line is missing, use the calendar month that ended before the first Monday of the current month. Still ask when a bullet has no source.

## Ownership

Leave the top notice and this sentence exactly as they are. Do not add a second copy.

> Earlier editions of this Build Log were corrected on 28 October 2026 so that Fund OS is no longer described as work by Messy Virgo.

> Fund OS is developed independently by the founders Franco and Michael. Messy Virgo reports on it and publishes the weekly Fund Update. Messy Virgo did not develop Fund OS and holds no rights to it. A licence for the association has not been decided.

Never describe Fund OS, the platform, the CLI, the Regime Engine, the Fund Engine, the screener, or the stack as Messy Virgo work. Do not say Messy Virgo built, shipped, developed, ran, financed, or owns them. Reporting is allowed only in the third person, for example "the founders' Fund OS". Messy Virgo may record that it published the weekly Fund Update or posted about it.

Do not add a Product Development section. Fund OS process changes go in a block headed exactly `Founders' project: Fund OS`, in the third person, described by effect, never performance. x402 products go under Business & Operations. Internal marketing process improvements go under Marketing. Filters: `docs/weekly-build-log-runbook.md`.

If a public fund snapshot's meeting total does not equal the sum of its outcome counts, publish only the total, or omit the figures. Do not invent the missing outcomes. Do not fill gaps in a numbered card series.

## Section order inside each entry

Always this order (reorder user bullets if they paste sections out of order):

1. Marketing: `text-pink-400` heading, `mb-6` wrapper unless it is the last section.
2. Business & Operations: `text-orange-400`, `Business &amp; Operations` in the heading. The last section uses `<div>` without `mb-6`.

There is no Product Development section. If the month reports on Fund OS, add `Founders' project: Fund OS` with class `text-founders` after the Messy Virgo sections. Copy structure from the **current newest** `.buildlog-entry`. Do not invent new markup.

## Public prose for bullets

Follow `.cursor/rules/16-messyvirgo-public-prose.mdc` for every build log bullet, including the Founders' block:

- Prefer periods/commas/colons over `&mdash;` clause separators in `<li>` text.
- New labels are `Month of December 2026` (no dash).
- Do not change older week labels. They keep the en dash HTML convention (`Week of July 21&ndash;27, 2026`).

## HTML snippet pattern

Each month is one `.buildlog-entry`:

- Root: `<div class="buildlog-entry fade-in" data-month="Dec 2026">`
- Card: `<div class="mv-card buildlog-entry-card">` → header (`buildlog-entry-week`) → `buildlog-entry-content` → `buildlog-entry-body`
- Label text: `Month of December 2026`
- Each section: `<div class="mb-6">` or final section plain `<div>`, `<h4 class="...">`, `<ul><li>...</li></ul>`
- Escape `&` in copy as `&amp;` where needed (e.g. “Liquidity &amp; Market-Making”).

## Community CTA placement

- Marker: `<!-- Community CTA Section -->` through closing `</section>` of `buildlog-hero`.
- There must be **exactly one** CTA in the timeline.
- Order inside `<div class="buildlog-timeline text-left">`:
  1. Newest `.buildlog-entry`
  2. CTA `section`
  3. All older `.buildlog-entry` blocks (newest-first)

**Do not** change CTA inner content when moving it. Only change its position.

## Insert workflow (avoid dropping a month)

1. Open `about/buildlog.html`, find `      <div class="buildlog-timeline text-left">`.
2. **Preferred**: Insert the new complete `.buildlog-entry` **immediately after** the opening timeline div, then move the CTA to sit **between** the new entry and the **former** top entry.
3. **Or** replace only the former top entry’s opening tag through its closing `</div>` with: `new entry` + `CTA` + `same former top entry`. Never edit or correct older entries. Only add the new month.
4. Confirm with search: `Community CTA Section` count is **1**.
5. Confirm order: first `.buildlog-entry` is the newest month; the entry after `</section>` is the next entry down. On a multi-month catch-up that is the previous new month, not the old top of the log.

## Sitemap

In `sitemap.xml.njk`, set `<lastmod>` for the buildlog URL to the **last day of the newest month** in `YYYY-MM-DD`. When several months are inserted together, `lastmod` is the last day of the newest month only. Set `<changefreq>` to `monthly`.

## Done criteria

- [ ] First `.buildlog-entry` in the timeline is the new month.
- [ ] CTA directly follows that entry; no duplicate CTA.
- [ ] `data-month` and the visible label match this skill. The label is `Month of December 2026`.
- [ ] Older `Week of` entries and their `data-week` values are byte-identical.
- [ ] Build log `lastmod` in `sitemap.xml.njk` matches the last day of the newest month. `changefreq` is `monthly`.
- [ ] Bullet text is past tense, sourced inside that calendar month, and has no em dash. Each bullet names a change or finding and why it matters. About 26 to 31 words is fine. About four per section is the target, not a quota. No activity counts, cleanup notes, or single-ticker screening filler. No Product Development section. Fund OS is the founders' independent work, never Messy Virgo work. The 9 November 2026 quality standard: `docs/weekly-build-log-runbook.md`.
- [ ] Inventory first, one source per bullet. Self-check: "Would a holder find this interesting and does it show real progress?" Reference entry for bullet quality: `Week of November 2&ndash;8, 2026`. Never edit or correct older entries. Only add the new month.
