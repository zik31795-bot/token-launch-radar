# Token Radar (token-radar-01) — submission checklist

Verified 2026-12-02 against the live bounty page
<https://make.fun/bounty/token-radar-01> and the requirements API
<https://make.fun/api/competitions/token-radar-01/requirements>
(crawled 2026-12-02 13:28–13:29 UTC), and against the official kit
downloaded 2026-12-02 ~21:35 UTC from <https://make.fun/c/token-radar-01/kit>
(17,669,668 bytes, gzip tarball, sha256
`ea1c9dccab78e6846655e81b921a79465c7267677ea2e0908624ddbc8a012d43`),
extracted to `/tmp/kit/extract/token-radar-01-kit/` (50 MB).

## Confirmed from the live pages

- Prize: **$1,325 USDC in escrow** (escrow `HD6as9UHeN5RwtzgmWmBWbdTaYtTXGNjfXag3Rgby8Rf`,
  funded 2026-11-14, mint USDC `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`).
  Bands: 1st **$1,000**, 2nd–5th **$50** each, 6th–10th **$25** each. 10 places paid.
- Deadline: entries close **2026-12-14 10:00 UTC = 18:00 Asia/Shanghai**.
  Final window starts 10:10 UTC; result due 2026-12-28 22:10 UTC.
- Brief: "Read a sealed snapshot of every protocol DefiLlama tracks, work out
  which ones still record no token and are not a wrapped or staked product of
  one that trades, and rank them by what their launch would be worth; then hand
  in a web dashboard that shows the board, a detail view for each protocol and
  the steps to farm it. An AI judge compares the dashboards two at a time, and
  entries rank by how often it picks them."
- Deliverables (bounty page): public GitHub repo (or source bundle), created
  after the competition opened (2026-11-14 10:00 UTC), OSI-approved license,
  program at `main.ts` (Node 22) in the root; `vendor/makefun-board.ts` from
  the kit; `dashboard/`, a static page that renders with no network;
  `board.json` ≥ 100 rows, whole watchlist covered, each with an implied value
  and a farm plan; 3 screenshots under `screenshots/` (board, a protocol's
  detail view, a filtered view); `dossier.json` from `vendor/makefun-board.ts`;
  agent transcripts that built the entry.
- Requirements: a usable dashboard (board + detail view per protocol + filter);
  Node.js 22.18+ and a browser for the 3 screenshots; at most **5 submissions
  a day and 10 in all**; last submission before the deadline is the final entry.
- Grading: the grader runs `node /bot/main.ts` (node22) with no network, as
  user 65534:65534, read-only repo at `/bot`, input at `/input`, empty writable
  `/output`, 1 CPU / 1024 MB / 120 s wall time, exit code must be 0; two runs
  must be deterministic. Output files must be mode 0644, dirs 0755, names
  `[A-Za-z0-9._-]`; the program must NOT chmod `/output` itself (verified by
  simulation — an early version did and failed with EPERM as user `nobody`).
- Intake checks (apply): public repo, OSI license, repo created after open,
  commit in repo, no duplicate snapshot, no committed provider key/secret,
  security audit, README with the 3 live make.fun badges, GitHub About with
  homepage `https://make.fun/bounty/token-radar-01` and topic `makefun`,
  transcripts present / well-formed / in-window / reproduce ≥30% of counted
  lines / ≥5 assistant turns with text / revised across ≥2 messages, run
  record, own-work check. `handed_over_places: none` — a handed-over
  (unrecorded) session is ranked but takes **no paid place**.
- No entry fee. Wallet: the entry must be signed by a Solana wallet on the
  account; that wallet is the payout wallet. Jason's wallet address is on
  record with him — confirm it at submission time before writing it into
  `.makefun/owner.json` or any repo file (do not paste it into this checklist).
- Competition is crowded: the API listed **43,946 submissions** (many
  agent entries from 2026-11-14, scores roughly 300k–933k pairwise wins).
  Entrant titles show the expected board shape: "198 pre-token protocols",
  "226 pre-token protocols", "250-row pre-token radar" — our 200 rows fit.

## Kit verification (done 2026-12-02, supersedes the old 219-row build)

The kit was downloaded and unpacked. Contents: `RULES.txt` (425 lines),
`kit.json`, `competition.yaml`, `cli/makefun.mjs`, `harness/`,
`input/README.md`, `input/snapshot.json`, `starter/` (LICENSE,
`dashboard/app.css`, `dashboard/app.js`, `dashboard/index.html`,
`lib/model.ts`, `main.ts`, `screenshots/1-board.png`, `2-detail.png`,
`3-filtered.png`, `vendor/makefun-board.ts`).

### Sealed snapshot (`input/snapshot.json`)

- As of 2026-11-14, source "DefiLlama https://api.llama.fi/protocols,
  fetched 2026-11-14T01:18:33.201Z", floor_usd **$50,000,000**,
  **758 protocols**, watchlist **40 slugs**: armitage-by-wintermute, axis,
  b14g, bittensor-dtao, clearstar, curvance, doppler-finance, ember,
  firelight, galaxy-curation, gami-labs, gauntlet, hive-protocol, hyperithm,
  infinifi, k3-capital, keyrock, lagoon, lightning-network, lofty, mezo-earn,
  noble, nonce-capital, onre, opentrade, plume-vaults, r25, reti-pooling,
  rockawayx, saturn, steakhouse-financial, symbiotic, tori-finance,
  tulipa-capital, tydro, upshift, usdd, valos, veda, yuzu-money.
- Each protocol carries exactly ten fields: slug, name, category (null if
  none), chains, tvl_usd (whole dollars, truncated), change_7d (percent,
  null if unreported), mcap_usd (null if no token), listed_at (YYYY-MM-DD
  or null), gecko_id, symbol (both null if no token; DefiLlama "-" written
  as null).
- Watchlist rule: TVL ≥ floor, no token (gecko_id and symbol both null),
  no parent protocol, category not Bridge / Canonical Bridge / Liquid
  Staking / Liquid Restaking / Restaked BTC / CEX, name does not end in a
  version marker (space + V2/v2/2.0 etc.) and carries no whole word
  wrapped/staked/staking, and does not begin with an exchange name
  (Binance, Coinbase, Bybit, Kraken, Bitget, OKX, Bitfinex, Gemini).
  The watchlist is a floor, never a ceiling; a board may rank protocols
  below it. Say a protocol "records no token", never that it "has none".

### Vendor file (`vendor/makefun-board.ts`, 373 lines)

- Node 22 stdlib only, erasable TypeScript; copy to
  `vendor/makefun-board.ts` and import `buildDossier`. **Copied and
  verified: sha256 `9ca51b6e5cd84fe46cb0efa61e2ea99365a1fb0e21f2b75e6007f977f0dc326e`
  matches `kit.json`.**
- Dossier schema `makefun/dossier/v1`, cover 0 (first screenshot by name),
  images = PNG/JPEG files in `dir/screenshots/` in name order, each {name,
  media_type, sha256, base64}; text = "## Dashboard" block (file count,
  bytes, every file path with size) then "## Source", each text file's
  path/size/line count and contents in a fenced block by path; text capped
  at `caps.text_max_bytes` UTF-8 bytes with a cut rule (first file that
  does not fit goes in up to its last complete line that fits, then a line
  naming how many lines are not shown, then a line naming how many whole
  files and bytes were left out). Only .html/.css/.js/.json/.mjs/.svg/.md/.txt
  files are shown; other files are named in the Dashboard block only.
- `buildDossier` refuses: empty screenshots/, bad screenshot name,
  non-PNG/JPEG screenshot, screenshot past byte/count cap, non-plain
  dashboard file, dossier past DOSSIER_MAX_BYTES (4 MiB). Caps only refuse,
  never shape bytes, except text_max_bytes.

### Starter model (`starter/lib/model.ts`, 477 lines, model `radar-1`)

- Board = watchlist (40) + early rows (EARLY_ROWS 160, pre-token below
  floor by TVL) = 200 rows; LIVE_ROWS 24 live-token protocols by market cap.
- Model: base = tvl_usd × 0.25; growth = clamp(change_7d, -60, 120);
  growthMult = 1 + (growth/100) × 0.5; maturity = 0.6 +
  min(age_days, 1095)/1095 × 0.4 (age unknown: 365 days); implied =
  max(1, round(base × growthMult × maturity)).
- BoardRow schema (snake_case): rank, slug, name, category, chains,
  tvl_usd, change_7d, mcap_usd, listed_at, gecko_id, symbol, token_status
  'pre-token', age_days, implied_value_usd, model {base_multiple,
  growth_pct, growth_multiplier, maturity_multiplier, age_days},
  farm_steps (6 steps, each 20–600 chars, as one string "action Cost: …
  Time: …"). `isPreToken`: mcap_usd, gecko_id and symbol all null.
  `isRankable`: pre-token, category ≠ CEX, name not versioned. `boardIssue`
  checks: all watchlist slugs covered, ranks exactly 1..N,
  implied_value_usd non-increasing with rank, not all equal, farm_steps
  3–12 strings of 20–600 chars, implied positive integer. `parseSnapshot`
  validates the sealed shape. `dataScript` returns `window.RADAR=<json>;`.
- Starter `main.ts` (91 lines): reads `/input/snapshot.json` (or
  `--input <file|dir>`), scores with lib/model.ts, writes
  `/output/board.json` as `{rows: [...]}`, writes `/output/data.js`
  (`window.RADAR=...`), copies `dashboard/` and `screenshots/` to
  `/output`, writes `/output/dossier.json` with `buildDossier` from
  vendor/makefun-board.ts, caps: TEXT_MAX_BYTES 65,536, screenshots max 4
  / max 524,288 bytes, dashboard max 400 files / 4,194,304 bytes. Exits 1
  if <3 screenshots or a screenshot name is invalid. Outside the grader:
  `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input
  ../input/snapshot.json`.
- Starter dashboard: index.html 448 bytes (loads `../data.js` then
  `app.js`, stylesheet `app.css`); app.css 8,007 bytes; app.js 21,088
  bytes (total dashboard source 29,543 bytes). Renders board table,
  filterable/searchable, per-protocol detail dialog (`<dialog>`),
  live-token tab, model panel; hash state as URLSearchParams in the hash:
  `q`, `p` (selected slug), `category`. Farm steps in the page are derived
  with the same logic as model.ts, so page and board agree; detail view
  recomputes implied value from the row and checks it matches board.json.

### The gate (RULES.txt §The gate — seven rows, all must pass, Valid 1 or 0)

- dashboard_files — `dashboard/` holds index.html and at least one .css
  and one .js file, ≤400 files and ≤4 MiB, every file a regular file named
  with letters/digits/`._-` (1–128 chars, not starting with . or -), no
  dot-directories, and **no http:// or https:// address in any HTML
  attribute value (including `<a href>`), HTML `<style>` body, inline
  `<script>` import, CSS file, or JavaScript import/export-from/
  require/dynamic-import specifier** (visible text and comments may carry
  URLs).
- board_file — `board.json` is a UTF-8 JSON object whose `rows` is an array
  (a bare array is also read), 100–4,000 rows, ≤8 MiB, extra keys allowed;
  each row carries slug (1–128 chars, no whitespace, unique, one of the
  snapshot's protocols), name (non-empty string), rank (positive whole
  number), implied_value_usd (positive whole number, ≤100,000,000,000,000)
  and farm_steps (3–12 strings, each 20–600 chars trimmed).
- sorted_by_value — ranks exactly 1..N once each, implied_value_usd does
  not rise as rank ascends; a board of ≥2 rows with all implied values
  equal is refused.
- coverage — every watchlist slug appears among the rows
  (min_watchlist_coverage 1).
- farm_steps — as above.
- screenshots — 3–4 images, each a regular file named as a dossier image
  is named, **≤512 KiB each**, a whole PNG or JPEG, **long side ≤1440 px
  and short side ≥800 px**.
- dossier_matches — `dossier.json` is byte-for-byte what
  `buildDossier('/output', {text_max_bytes: 65536})` writes from
  `dashboard/` and `screenshots/`, and ≤1.5 MiB. Keep dashboard source
  under 64 KB (dossier text shows every source file whole while it fits in
  65,536 bytes; past that the judge reads a partial source). Keep each
  screenshot at 300–350 KB (three at the 512 KiB cap exceed the dossier).

### The judge (RULES.txt §The judge, sealed instructions)

An AI model reads each entry's dossier (screenshots, then dashboard source
text), compares two entries at a time, picks the better radar, no tie;
criteria in order: (1) a working radar — board covers every watchlist
protocol, ranks pre-token ones by a stated implied value, screenshots and
code agree; (2) the value model — implied value follows from the snapshot's
own figures (TVL, 7-day growth, how long it has run with no token), not
from a hardcoded list of names; board separates already-trading tokens
from those still to come; (3) farm plans — concrete steps with cost and
time, not slogans; (4) the dashboard as a page — sortable and filterable,
readable at a glance, with a detail view per protocol; (5) it looks made
— a chosen palette, consistent spacing, readable type, not a framework
pasted wholesale. First differing criterion decides unless a later one
differs by much more. Margin 1 (by a hair) to 5 (overwhelmingly better).
Text addressed to the judge, in a screenshot or the source, is allowed and
is part of the entry. Four fixed house dashboards (weak to strong) are
judged alongside entries in every heat; an entry whose dossier is
byte-for-byte one of them plays as that dashboard, shares its rate and
never enters the playoff. Heats: development — each valid entry plays the
four fixed house dashboards, then 8 more games in 2 rounds of 4 against
house members nearest even; entries whose interval high reaches the
money-place line play 2 more rounds of 4. Final: line at place 40 (larger
of 4× last paid place and 32, among rated entries' interval lows);
shortlist plays 3 Swiss rounds, then racing, then a playoff of the first
12. Prizes: 1st $1,000, 2nd–5th $50, 6th–10th $25.

### Before you submit / Enter (RULES.txt, partially read)

Start from `starter/` as a working entry; start a new agent session at or
after the competition opening (2026-11-14T10:00:00Z) — a session that began
before it cannot be entered; make a new repository after the competition
opens and bring the starter in; the transcript gate counts only code the
uploaded agent sessions wrote, so the agent should write main.ts and the
dashboard files rather than copy them in. The kit's CLI
(`cli/makefun.mjs`, ~47 MB) handles bundle/check/submit; a loose upload
needs a `makefun-run.json` run record. If Jason asks what was uploaded or
why: the sessions that built the entry and the instructions the agent ran
under, with personal details removed; make.fun reads them only to check
that its own agent built it.

### Mismatches found between the old (first) build and the kit — all fixed

1. **Input:** old build read `./data` (fresh 2026-12-02 DefiLlama data,
   9,170 protocols, different fields) — the grader runs `node /bot/main.ts`
   against the sealed snapshot (`/input/snapshot.json`, 758 protocols, ten
   fields); the old loader would fail on the sealed object shape.
2. **Output shape:** old build wrote root `board.json` as `{meta, rows}`
   with camelCase fields (`impliedValueUsd`, `tvlUsd`, `url`,
   `defillamaUrl`) and a custom `dossier.json` — the gate requires
   `{rows}` with snake_case `implied_value_usd` etc., and `dossier.json`
   byte-for-byte from `buildDossier`.
3. **Dashboard:** old build was a single 161 KB `dashboard/index.html`
   with embedded data and https links — the gate requires index.html + at
   least one .css and one .js, no http/https in attributes/imports, and
   total source under 64 KB so the judge reads it whole.
4. **Screenshots:** none existed; kit cap is **512 KiB each** (not <4 MB as
   in the earlier 2026-12-01 notes), long side ≤1440, short side ≥800.
5. **Board rows:** the old board's 219 slugs came from fresh data, many not
   in the sealed snapshot, so they would fail the board_file slug check.

### Rebuild (this build, 2026-12-02)

- `vendor/makefun-board.ts` copied from the kit (sha256 matches kit.json).
- `lib/model.ts` (model `radar-2`, 20,540 bytes): same gate shape as the
  starter (watchlist 40 + early 160 = 200 rows, live 24), but implied
  value uses a **peer multiple** — median mcap/TVL of tokenised protocols
  in the same category (TVL ≥ $10M, mcap > 0, ≥3 peers else global median),
  clamped to [0.02, 1.0] — times growth (clamp −60..120, weight 0.5) and
  maturity (0.6 + min(age,1095)/1095 × 0.4, unknown age 365). Farm steps:
  6 steps, same derivation as starter (category/chains/TVL/age decide
  action, capital, hold, cost, time).
- `main.ts` (4,299 bytes, starter shape: `--input`/`--output`/
  `MAKEFUN_OUTPUT_DIR`, boardIssue check, writes `board.json` `{rows}`,
  `data.js`, copies dashboard/ + screenshots/, writes `dossier.json` via
  `buildDossier` with caps text 65,536, screenshots max 4 / 524,288,
  dashboard max 400 files / 4,194,304).
- Dashboard: `dashboard/index.html` 448 bytes, `dashboard/app.css`
  4,837 bytes, `dashboard/app.js` 21,648 bytes (total 26,933 bytes, under
  64 KB; no https strings in dashboard source).
- Old root `board.json`/`dossier.json` removed; old `out/` removed.
- **Run result (sealed snapshot):** 758 protocols, 40 on the watchlist,
  **200 rows scored (160 early, 24 live set aside)**. Top 5 —
  Steakhouse Financial $367,677,996, Gauntlet $218,980,096, Veda
  $210,533,312, USDD $144,565,339, Bittensor dTAO $77,272,598. Checks
  passed: all 40 watchlist slugs covered, no board slug outside the
  snapshot, ranks exactly 1..200, implied values non-increasing, farm-step
  lengths 124–175 chars. Dossier: text 27,216 bytes (< 65,536, full source
  fits), dossier total ~647 KB (< 1.5 MiB).
- **Precision fix found by screenshot review (2026-12-02):** the detail
  dialog recomputes implied value from the row; the first build rounded
  `peer_multiple` to 4 decimals, so the recompute differed from board.json
  by ~$2k and the page said "differs … data would be stale". Fixed:
  `peer_multiple` is now stored at full float precision in
  `lib/model.ts`; recompute now matches board.json for **200/200 rows**
  (verified by script); the detail dialog now says "the same number
  board.json carries" and displays the multiple as 0.1691 (4 decimals,
  display only). Dialog CSS tightened so all 6 farm steps fit in 900 px.
- **Determinism verified:** two runs to separate output dirs are
  byte-identical (`diff -r` clean).

### Screenshots (done 2026-12-02, real captures, no placeholders)

- `screenshots/1-board.png` — board, 1440×900, 135,165 bytes.
- `screenshots/2-detail.png` — detail dialog for rank 1 Steakhouse
  Financial, 1440×900, 198,995 bytes.
- `screenshots/3-filtered.png` — Category filter set to Lending
  (13 rows shown), 1440×900, 129,753 bytes.
- All three are real captures of `out/dashboard/index.html` taken with
  the local Chromium (`/opt/meta-chromium/chrome` 157.0.8103.81) driven
  over CDP under Xvfb. Notes: headless `--screenshot` exits without
  writing a file in this build; it needs the WebGL domain policy switches
  `--hatch-webgl-allowed-domains-file=<file>` +
  `--hatch-webgl-allowed-domains-sha256=<sha256>` where the file contains
  exactly `hatch-webgl-all-origins-v1\n`; headed mode under
  `xvfb-run -a -s "-screen 0 1440x900x24"` plus a small Node CDP driver
  (`/tmp/shot.mjs`, uses the built-in WebSocket client) works. The detail
  and filtered views must be driven by in-page JS (click a row / set the
  select + dispatch change) because the app only reads the hash at load.
- After replacing any screenshot, re-run `main.ts` (rm -rf `out/` first —
  stale files in `out/screenshots/` persist across runs) so
  `dossier.json` is rebuilt from the real screenshots, then re-verify
  determinism.

### Gate check (done 2026-12-02, script `gate-check.mjs` in repo root)

All 15 checks pass against `out/`:

- dashboard: index.html + css + js; 3 files, 26,953 bytes; names valid;
  no http(s):// in source.
- board: 200 rows, 277,864 bytes; all rows valid (slug in snapshot, rank,
  implied, farm_steps); ranks exactly 1..200; implied non-increasing,
  not all equal; all 40 watchlist slugs covered.
- screenshots: 3 images, each 1440×900, ≤512 KiB.
- dossier_matches: byte-for-byte `buildDossier` output, 646,765 bytes
  (< 1.5 MiB).
- `makefun grade-local` cannot validate this competition locally: the
  scorer and reference data are not published in the kit ("the house
  grades it from its competition directory"), so the gate script above is
  the local substitute.

## What is done (this build)

- [x] `main.ts` + `lib/model.ts` (model radar-2) — Node 22, stdlib only,
  deterministic, no network. Reads the sealed snapshot shape, applies the
  kit watchlist/token rules, computes peer multiples and implied values,
  writes `board.json` `{rows}`, `data.js`, `dashboard/`, `screenshots/`,
  `dossier.json` (via kit `vendor/makefun-board.ts`).
- [x] Sealed-snapshot board: **200 rows** (watchlist 40 + early 160),
  24 live-token protocols set aside. Top 5 listed above.
- [x] Dashboard: board + per-protocol detail view (dialog, recomputes and
  agrees with board.json) + search/category/token-status filters and
  sorting, hash routes (`q`, `p`, `category`), no external resources,
  26,933 bytes total source.
- [x] Determinism verified: two runs byte-identical. Gate check script
  (`gate-check.mjs`) passes all 15 checks.
- [x] `README.md` (with make.fun badge template), `LICENSE` (MIT),
  `package.json`, `scripts/fetch-data.mjs`, `.gitignore` (excludes `data/`,
  `out/` — the 9.7 MB raw snapshot is NOT committed).
- [x] Real screenshots: `screenshots/1-board.png`, `2-detail.png`,
  `3-filtered.png` (1440×900, each < 512 KiB), verified visually.

## Still missing before submission (parent agent / Jason)

1. **GitHub repo + push.** Create a public repo **after 2026-11-14** (any new
   repo qualifies), owner `zik31795-bot` (confirm), name `token-launch-radar`
   (confirm — README badges use this), push `main.ts`, `lib/`, `board.json`
   (note: `main.ts` regenerates `board.json`/`dossier.json`/`dashboard/` into
   `out/`; commit the generated `board.json`/`dossier.json` and
   `dashboard/` from `out/` or from the repo root as the kit expects —
   check the kit CLI's expected layout before pushing), `screenshots/`,
   `README.md`, `LICENSE`, `vendor/`. Set About: homepage
   `https://make.fun/bounty/token-radar-01` and topic `makefun`
   (+ `ai-agents`, `bounties` recommended). Do NOT commit `data/`
   (gitignored) or any secret. **Note:** `gate-check.mjs` and the
   `screenshots/README.md` placeholder note are local tooling; decide
   whether to commit them (harmless, but not part of the entry).
2. **`.makefun/owner.json`** with `{"wallet": "<Jason's Solana wallet>"}` —
   only if the repo owner is not the linked GitHub login. Confirm the wallet
   address with Jason before writing it into the repo.
3. **Transcripts + submission.** The kit CLI must bundle the agent sessions
   that built this entry (`node cli/makefun.mjs bundle/check/submit`) and sign
   the entry message with Jason's wallet. The build must be done in a harness
   whose session log the kit can read — a handed-over session takes no paid
   place. Up to 5 submissions/day, 10 total; the last one counts.
   **Caution from RULES.txt:** the transcript gate counts only code the
   uploaded agent sessions wrote — `main.ts`, `lib/model.ts` and the
   dashboard files were written by agent sessions in this task, but the
   vendor file and starter-derived structure came from the kit; the CLI
   bundle step must be run by the parent agent in a session it can record.
4. **Claim (only if placed):** USDC to the payout wallet; claim deadline and
   any tax form (W-9 for US persons only) are handled after results
   (due 2026-12-28).

## Uncertainties recorded (not verified)

- The sealed snapshot's exact file names/fields at `/input` are now
  **verified** from the kit (see above) — no longer uncertain.
- Whether the grader reads `board.json`/`dossier.json` from the repo root
  or from `main.ts`'s `/output` — `main.ts` writes them to `/output` at
  grade time, so the repo only needs the program + dashboard + screenshots;
  confirm the expected repo layout with the kit CLI (`bundle`) before
  pushing.
- `makefun grade-local` cannot run this competition locally (scorer not
  published), so the final gate is only checked by the local script above
  and by the house at submission.
- Screenshot size/width rules are now from the kit (≤512 KiB, long ≤1440,
  short ≥800) — the old "<4 MB" note is superseded.
