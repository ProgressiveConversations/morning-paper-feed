# Homepage refresh note — 2026-12-12

## What was stale

`index.html` was hand-built at the site's Dec 7 launch and never updated by the
daily Morning Paper runs. The runs publish edition pages (`editions/YYYY-MM-DD.html`),
the archive (`editions/index.html`), and story pages (`stories/*.html`) every day,
but nothing touched the homepage, so on Dec 12 it still showed:

- Topbar date: "Monday, December 7, 2026"
- Lead story: the Dec 7 Schmidtknecht inhaler story
- "Posted today" rail: Dec 8 items
- "Latest conversations" cards: newest dated Dec 7
- "Recent editions — exact links": Dec 8 back to Dec 2, all linking out to beehiiv
- "Claims, checked": none of the Dec 12 fact-checks

## What changed (Dec 12, 2026)

All in `index.html` only — design, structure, classes, and voice preserved.
`sitemap.xml` needed no change (the Dec 12 stories and editions were already in it).

1. **Topbar** — date updated to the current day.
2. **Lead story** — replaced with the day's edition lead story (Dec 12: "82 to 14:
   The Senate Passes the Stopgap — Signature Pending at Press Time"), lede drawn
   from the story text in `editions/2026-12-12.html` (#s1), platform links replaced
   with links to the edition page and the archive. The Capitol figure stays.
3. **"In today's paper" rail** (formerly "Posted today") — five items from the
   day's edition, each a one-line summary from the edition text, linking to the
   story anchor inside the edition page (`/editions/YYYY-MM-DD.html#sN`).
4. **Latest conversations** — all six cards replaced with the newest story pages
   (Dec 12: AOC geothermal fact-check, Gill Medicaid fact-check, Ojeda NC-09,
   ABA accreditation, Taylor remigration fact-check, LBJ/Hampton quotes fact-check),
   each with the story page's real headline, date, category (`data-cat` must be one
   of the filter values: `health`, `accountability`, `democracy`), a summary from
   the story page's own dek/body, a checked-detail or verdict line, and a share row
   for the story URL (same markup as the old cards).
5. **Recent editions** — now the five most recent editions (Dec 12, 11, 10, 9, 8)
   linking to the site's own edition pages (`/editions/YYYY-MM-DD.html`) instead of
   beehiiv, same list markup (`ul.editions`, `span.ed-when`).
6. **Claims, checked** — the day's new fact-checks prepended with verdict badges
   (`v-false` / `v-true` / `v-mixed`), one-line summaries from their story pages,
   and a "Read the check →" link to each story page.
7. **Deep Dives** — checked; no newer Deep Dive story page existed, left as-is.

Published via the standard flow (`github push-files`, index.html only), commit
`971fe317fd461567710addb643eb21d361d84bf1` on `main`.

## What the daily morning run must repeat

After publishing the day's edition and story pages, regenerate these homepage
sections in `index.html` from the new edition + newest story pages, then include
`index.html` in the same push:

1. **Topbar date** — set to the edition's day ("Saturday, December 12, 2026 · New York State").
2. **Lead story** (`.lead`) — kicker "Lead story · The Morning Progressive · Dec N" (renamed from The Morning Paper effective the Dec 14, 2026 edition);
   H1 = the edition's #s1 headline; first lede = 2–3 sentences from #s1's text;
   second lede = the standing "full edition lives here" line with the story count;
   links point to `/editions/YYYY-MM-DD.html` and `/editions/`.
3. **Rail** (`aside.rail`) — heading "In today's paper — Dec N"; pick ~5 edition
   stories (lead + a spread of sections), one-line summary each taken from the
   edition text, link to `/editions/YYYY-MM-DD.html#sN`.
4. **Latest conversations** (`#cards`) — replace all cards with the 5–6 newest
   story pages (that day's keeper/fact-check pages first, then the newest edition
   story pages). Headline and summary must come from the story page itself
   (its H1 and dek/first body paragraph). Keep `data-cat` within
   health/accountability/democracy so the filters keep working. Keep the share
   row per card, generated for the story's URL and title.
5. **Recent editions** (`ul.editions` in `#morning-paper`) — the five most recent
   edition dates, newest first, linking to `/editions/YYYY-MM-DD.html` (internal —
   never beehiiv; the internal pages always resolve).
6. **Claims, checked** (`ul.checks` in `#fact-checks`) — prepend the day's new
   fact-checks with their verdict badge class and a one-line summary from the
   story page, plus a "Read the check →" link. Keep the list trimmed to ~10 items.
6b. **On the calendar** (`.calendar`, in the `#podcast` column) — replace all entries
   with the next 3–4 upcoming dates from the new edition's **Dates to Watch**
   section, soonest first — never a date that has already passed. Same `.cal`
   markup: `.date` (e.g. "Tue, Dec 29"), a short H3, and a one-line summary from
   the edition text. This block went stale once (the Dec 25, 2026 brand scan
   found it listing Dec 11/15/17 as upcoming); pulling it from Dates to Watch
   every morning is what keeps it from happening again. It is the one part of
   the podcast column the refresh updates (see item 8).
7. **Deep Dives** — only touch when a new Deep Dive story page is published;
   prepend it in the same `.dive` markup.
8. **Do not touch** — the masthead tagline (see item 11), "Policy, debated"
   (`#conversations`), newsletter/subscribe blocks, quotes/podcast (except the calendar, item 6b)/about/follow
   sections, footer, `google935d5b4810cbd0d0.html`, `CNAME`.
9. **Sitemap** — check the day's new story/edition URLs are present in
   `sitemap.xml`; add only if missing (no duplicates).
10. **Verify** — after the push, wait 1–3 minutes for the Pages deploy and fetch
    https://progressiveconversations.com/ to confirm the lead and Latest
    conversations show the new date before reporting the run complete.
11. **Masthead tagline (standing — added Dec 13, 2026, Lindon's words)** — the
    homepage masthead (`header.mast`) carries the tagline as a
    `<p class="tagline"><span>One stop shop for all things progressive.</span></p>`
    directly under the site name block (`.mast-flex`) and above the `.tag`
    paragraph, styled by the `.mast .tagline` rules in the stylesheet (Archivo
    800, navy, yellow underline). It is permanent front-page branding, not daily
    content: never remove, reword, or restyle it during a refresh, and if the
    masthead is ever rebuilt, reproduce it verbatim in the same spot.

## Standing: 'On the calendar' block + About page (added Dec 25, 2026, brand improvement scan)

- **Calendar:** see item 6b in the daily list above — the block is refreshed
  from the current edition's Dates to Watch every morning, so it can never
  again sell past dates as upcoming.
- **About:** the homepage `#about` section is publication-voiced ("About
  Progressive Conversations"). The personal intro ("Hi, I'm Lindon.") lives
  only on `about.html`, per Lindon's Dec 23, 2026 rule — his name on the
  About page only; PC speaks as PC everywhere else. Never re-add personal
  intro copy to the homepage during a refresh. `about.html` is
  hand-maintained and is not part of the daily refresh.

## Standing: Stories index + nav link (added Dec 15, 2026, Lindon's direction)

- **SUPERSEDED Dec 25, 2026 (brand improvement scan, Lindon's call):**
  `stories/index.html` is now a redirect to `claims-checked.html` — the
  hand-maintained index had drifted into a stale copy of Claims, Checked.
  The daily run no longer prepends story entries there and must not rebuild
  it; new fact-checks surface via `claims-checked.html` and the homepage
  feeds. The "Stories" nav links now land on Claims, Checked through the
  redirect. The Dec 15 text below is kept for history only.

- `stories/index.html` is the site's story archive: every story page listed
  newest first with its real headline, a one-line summary, its date, a kind tag
  (Fact-check / Explainer / News & policy), and its direct link. It carries a
  search box and kind filters (small inline script; the full list renders
  without JS). Lindon asked for it Dec 15, 2026: "Make it easy for people to
  find stories on the website. If we can include the direct link."
- **Daily run duty:** when the morning run publishes new story pages, prepend
  each one to `stories/index.html` (same `.story-item` markup, correct
  `data-cat`: `factcheck` / `explainer` / `news`), update the three counts in
  the kicker line and filter buttons, and include `stories/index.html` in the
  same push. Summaries come from the story page itself, same rule as the
  homepage cards.
- **Nav link:** the homepage `nav.main` carries
  `<a href="stories/">Stories</a>` right after "Latest". The daily refresh does
  not rebuild the nav — if it ever is rebuilt, keep that link.
- `links.html` carries a "Read the Stories" entry pointing at `./stories/`,
  right under "Read Today's Edition". Keep it.

## Standing: Comics gallery + nav link (added Dec 18, 2026, Lindon's direction)

- `comics.html` is the permanent comics gallery: every strip, newest first,
  with title, standfirst, and story link. New strips get prepended there and
  embedded in their story page.
- **Nav link:** the homepage `nav.main` carries
  `<a href="comics.html">Comics</a>` right after "Stories", and
  `stories/index.html` carries the Comics link after "Stories" too. The daily
  refresh does not rebuild the nav — if it ever is rebuilt, keep both links.

## Standing: subscribe box on every story page (added Dec 14, 2026)

The funnel is summary → full story in the paper → subscribe. Social replies
land readers on `stories/*.html`, so every story page carries a subscribe box
in TWO places: (1) directly after the `<h1>` title (above the fold), and
(2) at the end of the story, immediately before `</main>`. New story pages
must include it by default — builders mirror an existing story page, and all
live story pages were retrofitted with it on Dec 14, 2026, so any page copied
as a template already carries it. Do not strip it during edits.

CSS (goes in the page `<style>`, before `</style>`):

```css
.subbox{background:var(--navy-deep);border-radius:var(--radius);box-shadow:var(--shadow);padding:22px 24px;margin:22px 0}
.subbox-h{font-family:"Archivo",sans-serif;font-weight:900;font-size:1.3rem;line-height:1.15;letter-spacing:-.01em;color:#fff;margin:0 0 8px}
.subbox-p{color:#d7e1f0;margin:0 0 16px;font-size:1rem;line-height:1.5}
```

Markup (identical in both spots):

```html
<div class="subbox"><p class="subbox-h">Get the full story every morning — free</p><p class="subbox-p">The Morning Progressive: the day's stories, fact-checks and voices, in your inbox at 5 a.m. ET.</p><a class="btn primary" href="https://progressiveconversations-newsletter.beehiiv.com/" target="_blank" rel="noopener">Subscribe free ↗</a></div>
```

The subscribe URL is the site's standing beehiiv publication URL —
`https://progressiveconversations-newsletter.beehiiv.com/` — the same one the
homepage masthead and footers use. Never invent a different subscribe URL.

## Standing: primary-source links inside the verdict box (added Dec 22, 2026, Lindon's direction)

Every fact-check story page opens with a `.verdictbox`. From Dec 22, 2026 the
box also carries the check's key primary sources — the reader should reach the
receipts from the verdict, not only from the Sources list at the bottom.
Builders mirror the newest story page, and the template-of-record
(`stories/vaccine-schedule-how-it-works.html`, Dec 22, 2026) already carries
the element, so copy it from there:

- Markup — the last paragraph inside `.verdictbox`, after the verdict text:

```html
<p class="vsrc"><strong>Primary sources:</strong> <a href="URL" target="_blank" rel="noopener">Source name — what it is</a> · <a href="URL" target="_blank" rel="noopener">…</a></p>
```

- CSS — in the page `<style>`, with the other `.verdictbox` rules:

```css
.verdictbox .vsrc{font-size:.93rem;border-top:1px solid rgba(0,0,0,.14);padding-top:9px}
```

- Rules: 2–4 links, primary sources only (the bill/record itself, the
  official release, the court ruling, the agency page, the dataset) — the
  same sources cited in the page's own Sources section, with their real,
  verified URLs. Labels name the source as cited at the bottom; add no new
  claims. Retrofitted Dec 22, 2026 onto the vaccine-schedule,
  Slotkin-court-term-limits, and Mukhtar Mai checks; older pages are NOT
  retrofitted — the standard applies to new checks as they publish.

## Standing: Topic hubs, Claims Checked, Series, New York, Start Here (added Dec 18, 2026, Lindon's "Do them all")

- **Topic hubs** — `topics/<slug>.html` for the six core topics
  (democracy, voting-rights, healthcare, workers-rights, housing,
  government-accountability) plus the five wider-ring topics
  (economic-inequality, taxation, corporate-influence,
  government-transparency, social-justice — added Dec 22, 2026,
  Lindon's direction, so all eleven rotation topics have a page),
  plus a landing page at `topics/`. Each hub
  is a curated shelf of existing stories (real headlines and links from
  the stories index), the topic's comics from the gallery, and a short
  standing intro. When the daily core-topic rotation publishes a piece,
  add it to its topic hub in the same push. Housing's shelf is
  intentionally thin until the rotation's housing pieces land — never
  pad a hub with off-topic pieces.
- **Claims, Checked** — `claims-checked.html`: every fact-check with a
  live story, verdict first, searchable and filterable by verdict
  (same mechanics as the stories index). When the morning run publishes
  a new fact-check story page, prepend its card here too (claim =
  the story's headline, verdict text from the story's own verdict box,
  badge class v-false / v-true / v-mixed by the verdict's lead), and
  update the four chip counts.
- **Series pages** — `series/<slug>.html` for the nine adopted series
  plus a landing page at `series/`. When a piece ships in a series'
  branding (its story page kicker names the series), add it to that
  series page in the same push. Fact Check Friday stays reserved until
  Lindon starts it.
- **New York hub** — `new-york.html`: PC's New York coverage (NYC +
  Albany stories), the editions' New York section, Find Help's Capital
  Region section, and Contact Your Reps. Add new New York stories here
  as they publish.
- **Start Here** — `start-here.html`: the new-reader page. Tagline
  verbatim ("One stop shop for all things progressive"), newsletter
  ask first, best Deep Dives, how fact-checks work, Find Help. Touch
  it only when the Deep Dive shelf changes materially.
- **Nav links:** the homepage `nav.main` carries Topics, Claims
  Checked, Series, New York, and Start Here right after "Comics", and
  `stories/index.html` carries the same five links after "Comics" in
  its nav. The daily refresh does not rebuild the navs — if either is
  ever rebuilt, keep these links alongside Stories and Comics.
- All five sections are in `sitemap.xml` (added Dec 18, 2026).

## Standing: 2026-12-22 redesign — CNN structure, NPR cleanliness (Lindon's direction)

Lindon approved a hybrid redesign Dec 22, 2026: CNN's front-page structure
(dominant lead, ruled section fronts, latest rail) with NPR's cleanliness
(white space, hairlines instead of boxes/shadows), in PC identity only.

- **Palette (exact):** navy `#051E47`, yellow `#F5E642`, white. The old
  `#16345f` navy and `#f2b705` gold-yellow are retired on the redesigned
  pages. No CNN red, no black-red breaking styling, no CNN/NPR trade dress.
  The only non-palette colors left are the semantic verdict badges
  (`.v-false` red / `.v-true` green), which are data, shared site-wide.
- **How it was applied:** no markup changed. Each redesigned page got ONE
  appended override block at the end of its existing `<style>`, marked
  `/* ===== 2026-12-22 redesign — CNN structure, NPR cleanliness ===== */`.
  It redefines the `:root` tokens (`--navy`, `--navy-deep`, `--yellow`,
  `--yellow-ink`, `--gold`, `--line`, `--bg2`, `--shadow:none`,
  `--radius:3px`, plus a dark-mode `:root`) and restyles components:
  masthead/nav rules in navy, `.lead` headline larger, `.rail` as a ruled
  list (no box), `.sec-head` with a 3px navy top rule, `.card`s de-boxed
  (image + headline + hairline, 3-across on wide screens), `.checks` /
  `.series` / `.follow-list` / `.editions a` as ruled rows, `.dive` with a
  navy top rule, square corners throughout.
- **Daily refresh impact: none.** Every anchor the refresh procedure above
  relies on is unchanged — `.topbar` date, `.lead`, `aside.rail`, `#cards`
  (+ `data-cat`), `ul.editions`, `ul.checks`, `.dive`, `nav.main`, and the
  masthead tagline markup. Refresh content exactly as before; do not remove
  the override block, and if a page is ever rebuilt, re-append it.
- **Pages redesigned:** `index.html`; the hub family that shares one
  stylesheet (`new-york.html`, `start-here.html`, `stories/index.html`,
  `topics/` all, `series/` all); `claims-checked.html`; `comics.html`.
- **Second pass (not yet done):** `stories/*.html` and `editions/*.html`
  still carry the old palette — they are built by mirroring recent pages,
  so restyle the newest story page and the newest edition page as the new
  templates when Lindon calls for it, plus `movement.html`, `find-help.html`,
  `narrative-scoreboard.html` and the small utility pages.

## Standing: narrative-lookup pointer + three signup CTAs on the homepage (added Dec 22, 2026, Lindon's direction)

- **Lookup pointer.** The `#fact-checks` section of `index.html` carries a
  `.lookup-pointer` paragraph between the `.sec-sub` line and `ul.checks`:

  ```html
  <p class="lookup-pointer">Seen a claim going around? <a href="narrative-scoreboard.html#lookup">Look up the narrative →</a> — the storylines we’re tracking, checked against the record. Don’t see the one you heard? <a href="submit-a-narrative.html">Submit a narrative →</a></p>
  ```

  It sits OUTSIDE `ul.checks`, so the daily refresh (which only prepends
  into `ul.checks`) never overwrites it. Do not remove it during a refresh;
  if the fact-checks section is ever rebuilt, reinsert it verbatim in the
  same spot. Its CSS rule lives in the 2026-12-22 redesign override block
  (`.lookup-pointer` + `.lookup-pointer a`) — keep it with the block.
- **Exactly three signup CTAs.** The homepage's beehiiv signup asks are:
  (1) the nav Subscribe button, (2) the lead's "Get The Morning Progressive"
  button, (3) the `#morning-paper` section's "Subscribe on beehiiv" button.
  The Follow-list "Newsletter" row and the footer's "Subscribe to The
  Morning Progressive" link were removed Dec 22, 2026 as duplicates — do
  not re-add them, and do not add further signup CTAs to the homepage.
  (Story pages keep their own two subscribe boxes per the standing rule
  above; this count is homepage-only.)

## Standing: PWA — installable web app (added Dec 22, 2026, Lindon's direction)

The site is an installable web app (PWA). The pieces, all at the site root:

- `manifest.webmanifest` — name "Progressive Conversations", short_name
  "Progressive Conv.", tagline as the description, `display: standalone`,
  theme `#051E47`, background white.
- `sw.js` — service worker. Pages are NETWORK-FIRST (a reader must never be
  served a stale paper as today's; cache is only the offline fallback),
  static assets are stale-while-revalidate out of versioned caches
  (`pc-shell/pc-pages/pc-assets-v1`). To force a clean reset on a future
  deploy, bump the `VERSION` constant in `sw.js` — old caches are deleted
  on activate. Nothing in the daily pipeline touches `sw.js`.
- `offline.html` — the offline fallback page (navy/yellow/white, tagline
  verbatim, retry button, 988 / 2-1-1 help line).
- Icons — `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`,
  `apple-touch-icon.png`, generated from the square profile logo
  (`~/workspace/progressive-conversations/logo/pc-logo-square.png`,
  1600×1600 master; the maskable is the logo at 80% centered on `#051E47`).
  If the logo ever changes, regenerate all four at the same sizes.
  NOTE: push-files is text-only — icon PNGs upload through the GitHub web
  UI in a browser task, same as og images.

Every page must carry these THREE head tags plus the registration script
so the app stays installable and the worker registers wherever a reader
lands. Head (before `</head>`):

```html
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#051E47">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="Progressive Conv.">
```

Script (before `</body>`):

```html
<script>if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){})})}</script>
```

Wired Dec 22, 2026 into: the homepage, links, start-here, find-help,
movement, narrative-scoreboard, claims-checked, comics, new-york, both
submit pages, `stories/index.html`, the editions archive + newest edition,
all of `topics/` and `series/`, and the template-of-record story page
(`stories/vaccine-schedule-how-it-works.html`) plus the newest story page.
New story/edition pages inherit the snippet by mirroring recent pages —
builders: do not strip it, and if a mirrored page predates the PWA, add
the snippet. The tags sit in `<head>` and before `</body>` — outside every
region the daily refresh regenerates (topbar, `.lead`, rail, `#cards`,
editions/checks lists, `.dive`) — so refreshes neither remove nor
duplicate them. `links.html` also carries the "Put Progressive
Conversations on your home screen" install instructions block; keep it.

## Standing: og share previews (added Dec 18, 2026)

Every new story page ships with a generated 1200×630 og image and the
og-<slug> meta from the start. Full flow:
`morning-newspaper/STANDING-og-share-previews.md`; generator:
`share-previews/generate_og.py`. PNG uploads go through the GitHub web
UI in a browser task (push-files is text-only) — never push a page
whose og image does not resolve yet.

## Standing: IndexNow (added Dec 22, 2026)

The site is wired into IndexNow so Bing/Yandex hear about new pages at
publish time. After any publish that adds or changes pages (morning run,
standalone story pushes), submit the live URLs with
`~/workspace/progressive-conversations/indexnow/submit.sh <urls>` —
200/202 = accepted. The key file
(`0c56a8983a87728c664059c5f1e99261f562c445f0f7ed6671b1e91a27650466.txt` at
the site root) must never be deleted or renamed; full details in
`~/workspace/progressive-conversations/indexnow/README.md`.

## Standing: canonical hub nav + "The one stop shop" homepage section (added Dec 25, 2026, Lindon's "switch on the plumbing" pass)

- **Canonical nav.** Every hub/template page (root hubs, `topics/`, `series/`,
  `stories/index.html`, `editions/index.html`) now carries the SAME
  `nav.main` — the absolute-URL pattern first used on the Dec 23–25 pages:
  Home · Stories · Comics · Topics · Claims, Checked · Scoreboard ·
  Who's Pushing This? · Series · New York · Start Here · The Movement ·
  Directory · Media Directory · Act · Vote · Know Your Rights ·
  Legislation · Toolkits · Find Help · Search · Subscribe ↗ (21 links).
  The homepage keeps its own relative-link nav (same destinations plus its
  in-page anchors). The standalone mini-pages (vote, movement, both submit
  pages, links, corrections, editorial standards, our sources, who funds us)
  carry a compact `.hubnav` strip in their own style with the same
  destinations. If a nav is ever rebuilt, reproduce the canonical set —
  a reader must be able to reach every hub from any hub.
- **"The one stop shop" section** (`#one-stop-shop` on `index.html`,
  between `#fact-checks` and `#about`): one `.dive` card per hub — Act,
  Vote, Know Your Rights, Legislation, Toolkits, Find Help, Contact Your
  Reps, Movement Directory, Media Directory, The Movement, Scoreboard,
  Who's Pushing This?, Claims Checked, Submit a Narrative, Submit a
  Fact-Check, Stories, Edition Archive, Start Here, All Links. It is
  STATIC — the daily refresh does not regenerate it. Touch it only when a
  hub is added, renamed, or retired; then update the canonical nav and
  `sitemap.xml` in the same push.
- **Community showcase bands (added Dec 25, 2026, same pass):** two more
  STATIC homepage sections the daily refresh does not regenerate —
  `#the-movement` (between the front lead/rail block and `#latest`): four
  front doors — Movement Directory, Movement Tracker, Act Calendar,
  Submit Your Story (`submit-an-issue.html`); and `#community-voices`
  (between `#quotes` and `#one-stop-shop`): the Progressive Media
  Directory and the Voices card (links to `editions/`). Touch them only
  when a linked hub changes, in the same push as the change.

## Addendum — Dec 25, 2026 (evening): mobile declutter pass

Lindon approved all five fixes from the mobile clutter audit
(`~/workspace/proactivity/mobile-clutter-audit-2026-12-25.md`). What changed,
and what the daily refresh must preserve:

- **Mobile nav collapse (all 49 `nav.main` pages).** The nav now opens with a
  `.mnav-bar` (brand + Subscribe + Menu button) and wraps the links in
  `.mnav-links` (id `mnavLinks`), plus a small vanilla toggle script before
  `</body>` and a `/* Mobile nav collapse */` CSS block at the end of the main
  `<style>`. Desktop is unchanged (`.mnav-links{display:contents}`). If a nav
  is ever rebuilt, reproduce this wrapper too — do not ship a bare link list.
- **Homepage section order is now:** front (lead + rail) → `#latest` →
  `#morning-paper` → `#the-movement` (merged community band) → `#deep-dives`
  → `#fact-checks` → `#quotes` → `#one-stop-shop` → `#about`. The standalone
  search band under the nav is GONE (the nav keeps its Search link) — do not
  re-add it.
- **The two community bands are merged.** `#the-movement` now sits directly
  after `#morning-paper` and contains BOTH sets of cards: the four Movement
  front doors, then a "Community voices" sub-head with the Media Directory
  and Voices cards, plus an empty `#community-voices` anchor span so the old
  anchor still resolves. There is no longer a separate `#community-voices`
  section. Still STATIC — the refresh does not regenerate it.
- **One Stop Shop on mobile** is a compact two-column link list via CSS only
  (`#one-stop-shop` rules at the end of the homepage `<style>`); the 20 cards
  and their text are unchanged on desktop.
- **Claims, Checked:** "How we rate" is now a closed-by-default
  `<details class="explainer rate-accordion">`; the search + verdict chips sit
  in a sticky `.shelf-tools` bar on mobile.
- **Both directories:** on mobile the `.searchbox` is a slim sticky toolbar
  (top offset 56px, under the collapsed nav) and `.chips` is a single
  horizontally scrollable row.
