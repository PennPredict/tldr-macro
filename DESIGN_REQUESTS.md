# Design requests

## 2026-12-19 — Full-width text-only hero

Approved by the user in chat with a screenshot of the current hero. Remove the decorative convergence image from the homepage hero and let the briefing copy use the full available width. Keep desktop headlines on one line when they fit, preserve natural wrapping on narrower screens, and leave all page content, typography families, colors, section order, data, and interactions unchanged.

## 2026-11-26 — Evidence-first layered story depth

Approved by the user in the supplied implementation specification. Reuse existing Today cards and view disclosure tokens while adding a concise “What’s different from last time” line and an Analysis disclosure. Keep new optional strips behind default-off feature flags. Update only the Today and archive baselines whose text structure changes. Do not commit, push, publish, or deploy.

## 2026-11-11 — Progressive-disclosure prose reduction

Approved by the user in chat. Preserve the existing navy/teal brand, typography, logo, data, links, archives, RSS, methodology, accessibility, and mobile behavior while reducing default-visible homepage prose to 700 words or fewer. Collapse theme evidence and release detail, hide explicitly flagged unavailable theme horizons, merge daily-story outlook into significance, render markets as compact sparkline rows, shorten section titles, move the connections caveat into an info popover, and remove the completion tagline. Keep collapsed material in the DOM, add explicit data-availability flags and generation budgets, and report visible prose and overlong sentences at build time.

## 2026-11-11 — Persistent macro-theme editorial hierarchy

Approved by the user in chat. Preserve the existing dark navy and teal identity, typography, logo, responsive behavior, market-data infrastructure, evidence popovers, and source treatment. Replace the volume-led daily hierarchy with five persistent macro-theme cards, a maximum-three “What Actually Changed Today” section, the existing evidence-linked economic connection band, a compact market snapshot, the existing forward calendar, and a two-sentence Bottom Line with a restrained completion message. Remove duplicate Top Stories and TL;DR Global presentation while retaining their verified source material as inputs to the new theme and daily-change components. Long-horizon fields must state when verified trend evidence is unavailable rather than infer a structural change from one session.

## 2026-10-28 — Supplied convergence artwork hero

Approved by the user in chat with the finished “Waves Converging Into Light” artwork. Use the supplied image as the top-right hero visual, preserve the full convergence point with a contained crop at every breakpoint, and reuse it in the dated share image. Keep all other page bands, copy, evidence gates, and interactions unchanged.

## 2026-10-28 — Brand-color hero mark

Approved by the user in chat. Keep the compact converging-lines fallback rather than restoring the duplicated full lockup, but bring it closer to the original logo by assigning its three paths the established sky-blue, mint, and deeper-blue brand colors. Apply the same mark treatment to the dated share image and preserve all existing data gates, sizing, accessibility, and no-effects constraints.

## 2026-10-28 — Verified lead-asset hero visual

Approved by the user through the supplied implementation specification. Limit changes to the right-hand hero visual, its lead-asset data gate and renderer, responsive styles, edition share-image generator, configuration, and tests. Default `hero.visual` to `chart`, but render the standalone converging-lines mark whenever the named lead asset fails any hard series gate. Keep the chart single-series, evidence-linked, keyboard accessible, and free of logos, gradients, glow, shadow, or event markers. Do not commit, push, publish, or deploy.

## 2026-10-28 — Compact evidence-linked connections band

Approved by the user through the supplied implementation specification. Limit changes to the “How Today’s Stories Connect” band, its flow data, configuration, responsive styles, and verification. Replace the mini-card board with one generated three-to-four-node ordered chain, real dashed edge labels, one short legend, focusable evidence popovers, and a vertical phone treatment. Keep `inline_chain` as the production default and expose `node_cards` and `icon_flow` only for local staging comparison. Do not commit, push, publish, or deploy.

## 2026-10-28 — Simplified hero and four-step connections flow

Approved by the user through the supplied implementation specification. Limit changes to the hero and flow bands, their generators, configuration, and tests. Replace the decorative hero chart with the existing transparent full-lockup logo alone on a solid card; generate a six-word-or-fewer factual headline and a 20-word-or-fewer summary; move the detailed one-liner to sticky and distribution metadata; remove the floating timestamp and in-hero navigation/read-time row; reduce the flow to at most four five-word nodes with details in evidence popovers; enforce a combined 70-word budget, duplicate-sentence checks, logo DOM/pixel checks, and four responsive screenshots. Do not modify existing logo assets or commit, push, publish, or deploy.

## 2026-10-28 — Multi-factor, reader-centered Economic Thread

Approved by the user in chat. Replace the single linear Economic Thread with a concise three-stage map: multiple verified daily inputs on the left, the market relationships they put in focus in the center, and multiple practical household or portfolio implications on the right. For the current edition, include oil, equities, and the Federal Reserve as inputs, then connect them to borrowing, housing, retail or fuel costs, and portfolio sensitivity using cautious “can” or “may” language. Keep dashed connectors, primary sources, plain language, accessible reading order, and a collision-free stacked phone layout.

## 2026-10-28 — Move hero logo into the market visual

Approved by the user in chat with a screenshot of the current hero. Remove the full logo from the upper-left top bar and place that same linked brand asset inside the right-side hero visual, while retaining the edition timestamp above. Keep the logo legible but subordinate to the briefing headline, preserve its home link and accessible name, and scale the combined visual cleanly on phones without introducing overlap.

## 2026-10-28 — Collision-free mobile event cards

Approved by the user in chat after reporting overlapping text on phones, especially in Next on TL;DR Macro. At narrow-phone widths, stack each event's date chip above its title and definition, keep both outcome panels in a single column, and allow long labels, annotated terms, and source links to wrap within the card. Preserve the desktop layout, verified copy, scenario balance, source links, and keyboard-accessible definitions.

## 2026-10-27 — Feature-gated v2 mockup redesign

Approved by the user in the supplied specification. Build a local-only `design.v2` implementation, default off, using the supplied mockup only for layout and visual language. The task lifts the design freeze only for the v2 files and the feature-gated integration required to build both versions. Preserve all content, evidence, freshness, security, accessibility, popover, agent-view, section-name, sticky-bar, and section-navigation rules. Do not run `design:approve`; do not commit, push, deploy, or change the production default. Where current registry data fails the new data gates, withhold the affected visualization or row and document the reason rather than inventing or repairing unsupported observations.

## 2026-10-27 — Remove beginner-mode toggle

Approved by the user in chat. Remove the “New to markets?” control, its saved local preference, and the duplicate beginner-only market explanation block. Keep contextual info buttons and term popovers as the single definition system. Preserve section navigation, read-time text, accessibility, and responsive behavior.

## 2026-10-27 — Neutral term links and balanced event outcomes

Approved by the user in chat with a screenshot of the current event cards and the earlier compact-dashboard reference. Replace green dotted term decoration with a quiet neutral solid underline while preserving contextual definitions. Rebuild each Next on TL;DR Macro card as a compact date-and-title overview followed by equal-width orange and green outcome panels with identical spacing, type hierarchy, and prominence. Reduce excess card height and preserve verified copy, sources, keyboard access, responsive behavior, and scenario neutrality.

## 2026-10-27 — Self-contained definitions and collision-free charts

Approved by the user in chat. Remove visible glossary navigation and glossary calls-to-action; keep definitions, synonyms, relevance, and viewpoint explanations inside the existing contextual info and term popovers. Limit rendered prose blocks to no more than three sentences, and move the prior-close chart label into a dedicated legend row so it cannot overlap the sparkline, endpoint, or date labels. Preserve the underlying verified data, sources, accessibility text, keyboard behavior, and responsive design.

## 2026-10-27 — Dense visual briefing hierarchy

Approved by the user in chat with a supplied visual reference. Rework the homepage into a more concise, eye-catching briefing: a compact editorial hero with a non-redundant visual accent; a denser primary-market strip; clearly numbered Top Stories; a compact story-connection diagram directly after Top Stories; and tighter TL;DR Global and Next on TL;DR Macro modules. Preserve verified copy, source links, glossary interactions, accessibility, mobile behavior, and the required relative order of Market Snapshot, Top Stories, TL;DR Global, and Next on TL;DRM. The reference is a structural and visual direction, not branding or copy to reproduce.

## 2026-10-27 — Section-level status labels

Approved by the user in chat. Remove repeated status headers and freshness badges from individual cards when the same idea applies across a section. Show one concise status line in the section heading, retain distinct observation dates inside charts and accessible labels, rename the stale-market disclosure without repeating “updated today,” and show repeated TL;DR Global category labels only on their first occurrence. Preserve source links, evidence dates, and accessibility.

## 2026-10-26 — Compact editorial dashboard

Approved by the user in chat with a supplied visual reference. Make the homepage more efficient and captivating by tightening vertical rhythm; elevating the daily summary into a concise editorial brief; presenting primary market readings as a compact horizontal dashboard; styling Top Stories as clearly numbered key developments with concise significance panels; and grouping the existing Economic Thread, TL;DR Global, and Next on TL;DR Macro content into denser, responsive cards. Preserve TL;DR Macro branding, accessibility, source links, glossary interactions, responsive behavior, the approved section order, and all publication guardrails. The reference image is directional rather than copy to reproduce.

## 2026-10-14 — Raise the Economic Thread

Approved by the user in chat. Move the existing Economic Thread directly below the full header and above Market Snapshot so readers encounter the day’s directional framework before individual charts and stories. Preserve the thread component’s existing visual tokens and all other section order.

## 2026-10-14 — Plain-language Economic Thread

Approved by the user in the supplied specification. Keep the existing diagram geometry and visual tokens, but replace technical layer labels and node copy with plain-first wording, move the shared takeaway above the diagram, show structured three-part explanations in existing popovers, and use a breakpoint-specific reading order on mobile. Layer icons remain disabled by default.

## 2026-10-14 — Economic Thread and permanent More Markets cards

Approved by the user in chat. Add a responsive branch diagram connecting the daily stories into a broader economic picture. Keep every configured More Markets instrument visible; when a current reading is unavailable, show an explicit verification state rather than removing the card. Add gold and silver to the commodities inventory.

## 2026-10-14 — Directed Economic Thread revision

Approved by the user in the supplied specification. Add neutral arrowheads, a fourth mechanism row, a fixed label column, compact row geometry, glossary popovers inside nodes, and the existing dashed-edge treatment. No visual changes outside the thread.

## 2026-10-14 — Multi-factor Economic Thread revision

Approved by the user in the supplied specification. Inside the thread only, add a fifth existing-style row for attributed “Also cited” factors, compact “Next:” popover links, a legend popover, and a staging-only Big picture strip. The optional segmented composition bar remains disabled behind `features.thread_composition_bar`; if later enabled, it will use existing tokens and only sourced or explicitly estimated percentage-point contributions.

## 2026-10-14 — Simplified approval-gated thread

Approved by the user in the supplied specification. Within the Economic Thread only, replace the 10-node composition with a maximum six-node, five-edge layout; move components into a node sub-line; use existing node and arrow tokens; add a small calendar pointer; and provide a breakpoint-specific vertical list. No new colors or page-wide styles are introduced.
## 2026-11-11 — Compact theme and market polish

Approved by the user in chat. Keep glossary terms inline inside theme questions; standardize theme-card footers; hide default status tags; group compact market rows by asset class; add accessible five-day point tooltips; tighten the hero image; and use a horizontal scroll-snap theme rail below 640px. Preserve the existing navy/teal identity, verified data gates, source links, progressive disclosure, and responsive behavior.
## 2026-11-11 — Simplified footer navigation

Approved by the user in chat. Remove the visible About & methodology and RSS links from production and feature-gated footers while retaining the underlying routes and preserving Archive, the disclaimer, and the brand link.

## 2026-11-11 — Evidence-first persistent Themes

Approved by the user in the supplied specification. Replace the compact theme summaries with five evidence-first cards, deterministic state chips, one-open accessible detail panels, responsive 5/3/accordion layouts, indicator sparklines, dated developments, catalysts, and progressive structural context. Preserve existing tokens and update only the Themes, Today, Connections, Markets, Next, hero-copy, and Bottom Line bands named in the request.

## 2026-11-18 — Render all verified daily market snapshots

Approved by the user's repeated requests to include many market snapshots and specifically retain gold and silver. Correct the existing compact Markets grouping so its identifiers match the verified daily dataset and all seven approved rows render. Preserve the established row design, asset-class order, responsive behavior, and data gates.
## 2026-12-19 — Dedicated LinkedIn sharing card

Approved by the user in chat. Add a dedicated 1200×630 social-sharing image using the existing navy, teal, blue, logo, and editorial typography; make “TL;DR Macro” and “Market intelligence, for everyone” prominent with minimal visual clutter. Change only server-rendered Open Graph and Twitter metadata and the social-image generator. Do not change the visible website.

Follow-up approval: remove the redundant decorative logo mark from the card’s upper-right corner while retaining the primary left-aligned logo.

Second follow-up approval: simplify the social card to the logo and project name only. Remove the slogan, supporting copy, date, and website label from the image.

## 2026-12-19 — Restore original portfolio-edition UI

Approved by the user in the supplied specification and definitive reference image. Restore the homepage to the original editorial hierarchy: branded header, two-column photographic brief, six market cards, four development cards, horizontal connections band, four secondary updates, two-column calendar and bottom line. Preserve the navy/teal brand and existing data infrastructure while serving a fixed, verified December 4, 2026 sample edition that automated daily refreshes cannot overwrite.

Follow-up approval: remove the three-paragraph summary beneath the portfolio hero headline while retaining its source-backed text in the edition data.

Second follow-up approval: replace the NYSE facade photograph with the user-approved blue-hour Lower Manhattan cover image featuring a restrained teal market-line motif.

Third follow-up approval: remove the date badge overlaid on the hero image; retain the edition date in the page header.

Fourth follow-up approval: remove the TL;DR Macro logo from the page header, keep the edition metadata right-aligned, and retain the TL;DR Macro name in the footer.

Fifth follow-up approval: remove the visible arrow symbols beside What to Watch Next items and preserve their sources by linking the event titles.
