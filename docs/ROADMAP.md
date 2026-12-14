# Siemiran — Roadmap

Baseline: `main` at `fc69549db1caca989a2a791373d2fdfb72aa6d5c` (2026-12-10)

This roadmap distinguishes the completed repository baseline from future
priorities. Ordering expresses current priority, not a finalized implementation
design or semantic release schedule.

## Completed Baseline

- Siemens pipeline normalization is complete.
- Taxonomy reconciliation is complete.
- S7-1200 coverage is complete at 186/186.
- S7-300 is formally closed at 196/196 under the current provenance policy.
- The global Product total is 382.
- The Persian/English routing foundation is merged and independently verified.
- Product-detail generation covers 382 Persian routes and 382 English routes.
- Static generation completes 774/774.
- UI catalogs contain 123 matched messages per locale.
- English routes remain temporarily `noindex, follow`.
- The typed Product-copy infrastructure and all intended consumer integrations
  are merged through PR #52 and independently verified with a Task BW **PASS**.
- PR #54 (`c690216efc9895866f42586d3686b736da111155`) merged the
  Product-specific technical-token policy.
- PR #55 (`25c63e4f7926c782fa9015521734798a9b6f91c1`) merged the first five
  private Persian Product-copy drafts.
- PR #56 (`2d7305e28b183c3f1bde0f6b773fc29ebc619eec`) merged their exact
  linguistic and technical approvals.
- PR #58, `feat: add Batch 02 Persian product copy`, squash-merged at
  `2026-09-23T19:42:52Z` as
  `e1f844f11e6a29ec14dbe66e1531de37d6700342`. Batch 02 covers exactly five
  SIMATIC S7-300 fail-safe CPUs with independently reviewed Product-specific
  technical-token mappings and current dual approvals.
- PR #60 (`ac99ce8579d3753a2d4f4aeb6bd22b4fd7f4e514`) corrected the
  canonical S7-300 SM321 1BH10 specifications by removing unsupported
  diagnostics and interrupt fields and omitting the disputed input-delay claim
  because official evidence conflicted; no replacement delay value was
  verified.
- PR #61, `feat: add Batch 03 Persian product copy`, squash-merged at
  `2026-09-25T08:01:51Z` as
  `b7debb1d9c6b25a787f1cb534247bfba63d001c3`. Batch 03 covers five
  S7-300 SM321 digital-input Products: `6ES7321-1BH02-0AA0`,
  `6ES7321-1BH10-0AA0`, `6ES7321-1BL00-0AA0`, `6ES7321-1BP00-0AA0`, and
  `6ES7321-1CH20-0AA0`. Private drafts have current hash-bound linguistic and
  technical approvals. Technical review used indexed exact-product official
  Siemens datasheet content; direct PDF requests returned HTTP 403, as recorded
  in the approval notes. The corrected 1BH10 draft makes no delay, diagnostics,
  or interrupt claim. Batch 03 added no technical-token overrides. Batches 01
  and 02 remain unchanged historical work.
- PR #64 merged at `2026-09-27T18:29:17Z` as
  `00af171572c427dba986340e7efd36f8ca0ad1d7`; the maintainer-approved 1FF10
  uncertainty handling passed independent verification. The representation
  blocker is resolved, while factual current lifecycle remains UNKNOWN:
  source `unverified`, canonical lifecycle omitted, no public legacy or
  `unverified` label, and comparison's existing missing-value display.
  S7-300 provenance is 185 Siemens-official verified / 11 explicitly unverified.
- PR #65, `feat: add Batch 04 Persian product copy`, squash-merged at
  `2026-09-28T18:03:45Z` as
  `84d4fe14e82e7a922509a5ca8899cd50f1d3167d`. Its sole parent is
  `00af171572c427dba986340e7efd36f8ca0ad1d7`; reviewed head was
  `2eefce5487fb08872ed6a92f94e3b13d12659fa6`, with identical squash/reviewed
  tree `e567b87b9e7bb9274bab69fec9f3ed98e68964ad`. It covers exactly five
  private SM321 drafts: `6ES7321-1CH00-0AA0`, `6ES7321-1EL00-0AA0`,
  `6ES7321-1FF01-0AA0`, `6ES7321-1FF10-0AA0`, and `6ES7321-1FH00-0AA0`.
  Their current dual approvals use Siemens-indexed exact-product datasheet
  text and available product HTML; direct PDF access returned HTTP 403 during
  review. No fresh direct PDF access or 1FF10 lifecycle verification is claimed.
  Batch 04 added zero overrides and made no canonical Product-data change.
  Batches 01–03 remain unchanged historical work.
- PR #67, `feat: add Batch 05 Persian product copy`, squash-merged at
  `2026-10-02T09:46:57Z` (Tehran: `2026-10-02 13:16:57`) as
  `04a302c9b587954131289e8624a1f90344b9ffdd`. Its sole parent is
  `3becc93356a3e46780f7f36f947b184c234cc376`; reviewed head was
  `a3270bb3ef856cff15d54679a65073d5b676f0d2`, with identical squash/reviewed
  tree `199d0286dbb0b80123c4f4b51a7d5b1c9ddaf9ce`. Merge and local main
  synchronization are complete. Its two-file implementation scope is
  602 insertions and 9 deletions.
  Batch 05 covers `6ES7321-7BH01-0AB0`, `6ES7321-7EH00-0AB0`,
  `6ES7321-7TH00-0AB0`, `6ES7321-1BH50-0AA0`, and `6ES7321-7BH00-0AB0`.
  The approved ai-assisted private copy is limited to complete canonical titles
  as identifiers, digital-input module type and sixteen inputs. Each Product
  has separate current linguistic and technical approvals bound to its exact
  production content hash, reviewed by `Siemiran` at
  `2026-10-01T17:45:15Z` and `2026-10-01T17:45:26Z`, respectively.
  7TH00 `inputVoltage` semantics remain unresolved/unverified, with no
  standalone voltage assertion approved; 7BH01 HF operation remains
  conditional. 7BH00's CPU410 source-link reconciliation remains a separate
  data task; copy evidence uses its exact PCS 7 row, distinct from 7BH01.
  Parsed cache-PDF text was reviewed; visual verification was unavailable.
  Historical HTTP 403 observations are distinct from the later 7BH01
  support-hosted Internal Error without an exposed HTTP status. No fresh
  manufacturer retrieval or lifecycle verification is claimed. All prior
  twenty entries, metadata and approval hashes remain unchanged.
- Product listing, cards/meta, featured and related Products, detail
  header/body, search, metadata/OpenGraph/Twitter, Product JSON-LD, comparison,
  and inquiry identity use the central resolver/presentation boundary.
- Its server-only trusted boundary and inert public DTO boundary fail closed,
  with descriptor-first validation, exhaustive field policy, independently
  detached/deeply frozen snapshots, runtime-authenticated boundaries, and no
  private review or publication state exposed to clients.
- Comparison persists validated Product IDs under
  `siemiran:product-comparison` and safely migrates legacy stored objects.
- [PR #69](https://github.com/Siemiran/Siemiran/pull/69) completed private Batch 06
  and merged as `e1238d59fde168d86f9491546bc4686fb263ab63`; main synchronization
  is complete. Five entries have separate, hash-bound reviews for full model
  identifiers, module direction and counts 4/8/16/16/32 only. Products, review
  timestamps and evidence limits are in [CHANGELOG.md](CHANGELOG.md) and
  [DATABASE.md](DATABASE.md). Prior 25 entries, metadata and hashes are preserved.
- [PR #71](https://github.com/Siemiran/Siemiran/pull/71) completed private Batch 07
  and merged as `e93dd9229386153ee3a192a22ef3c977be3cb57d`; main synchronization
  completed. Five digital-output entries approve complete model identifiers and
  counts 16/16/8/8/16 only. The previous 30 complete entries, metadata and hashes
  were preserved by recorded machine comparison. Products, reviews and the 5GH00
  qualification are in [DATABASE.md](DATABASE.md); merge evidence is in
  [CHANGELOG.md](CHANGELOG.md). No fresh manufacturer retrieval or lifecycle
  verification is claimed.
- [PR #73](https://github.com/Siemiran/Siemiran/pull/73) completed private Batch 08
  at `1fc04eb68d1d1149bf05863a75a37d8c9103c47b`; main synchronization completed.
  Five SM322 entries approve full title identifiers, digital-output type and counts
  8/32/64/64/16 only. Detailed Products, reused evidence, recording times and the
  unresolved 1BP00 issue are in [DATABASE.md](DATABASE.md#2026-11-13---batch-08-private-product-copy-checkpoint-historical-snapshot);
  the merge milestone is in [CHANGELOG.md](CHANGELOG.md).
- [PR #75](https://github.com/Siemiran/Siemiran/pull/75) completed private Batch 09
  at `fca25e9134aae5aa9d42d9437cccefe37196eb39`; guarded squash and main
  synchronization completed. Five SM322 entries approve complete title identifiers,
  digital-output type and counts 4/4/8/8/8 only. Product evidence, recording-time
  observations and Ex/Diagnostics/1CF00/RC limits are in
  [DATABASE.md](DATABASE.md#2026-11-14---batch-09-private-product-copy-checkpoint-historical-snapshot).
  Batch 08's 40/342 checkpoint remains historical; its 1BP00 discrepancy remains
  unresolved and unverified.
- [PR #77](https://github.com/Siemiran/Siemiran/pull/77) completed private Batch 10
  at `8b88ef4eac08d7cbb8e49b315d91f5f2b49ebaa9`; guarded squash and main
  synchronization completed. Precise Product scopes and reused evidence are in
  [DATABASE.md](DATABASE.md#2026-11-16---batch-10-private-product-copy-checkpoint-historical-snapshot); durable SM327,
  7KB02 and SDK qualifications are in [SESSION_HANDOFF.md](SESSION_HANDOFF.md).
  Batch 09's 45/337 checkpoint remains historical.
- [PR #79](https://github.com/Siemiran/Siemiran/pull/79) completed private Batch 11
  at `e1755b027ebf1f869e20b2cb05e45b5e76d61350`; guarded squash and main
  synchronization completed. All five entries approve exact MLFB/analog-input
  module type only, excluding full titles, counts and operating claims. Evidence
  and qualifications are in [DATABASE.md](DATABASE.md#2026-11-16---batch-11-private-product-copy-checkpoint-historical-snapshot)
  and [SESSION_HANDOFF.md](SESSION_HANDOFF.md). Batch 10's 50/332 checkpoint is historical.
- [PR #81](https://github.com/Siemiran/Siemiran/pull/81) completed private Batch 12
  at `b62b5fccebf748d09a0164271bb477be23887570`; guarded squash and main
  synchronization completed. All five entries approve exact MLFB/analog-input
  module type only. Evidence kinds, access limitations and qualifications are in
  [DATABASE.md](DATABASE.md#2026-11-17---batch-12-private-product-copy-checkpoint-historical-snapshot) and
  [SESSION_HANDOFF.md](SESSION_HANDOFF.md). Batch 11's 55/327 checkpoint is historical.
- [PR #83](https://github.com/Siemiran/Siemiran/pull/83) completed private Batch 13 at
  `f30da51f62eb8bfeb9ea2b5b9c0a05e0cf7ac6c2`. Approval covers exact MLFB and
  the respective module type only (two analog inputs and three analog outputs).
  See [DATABASE.md](DATABASE.md#2026-11-19---batch-13-private-product-copy-checkpoint-historical-snapshot) for evidence and access qualifications.
  Batch 12's 60/322 checkpoint is historical.
- [PR #85](https://github.com/Siemiran/Siemiran/pull/85) completed private Batch 14 at
  `74668d494683525d8128d9950309b511fc1b373a`. The five descriptions cover only
  exact MLFB and analog-output module type. See [DATABASE.md](DATABASE.md#2026-11-19---batch-14-private-product-copy-checkpoint-historical-snapshot)
  for evidence and access qualifications. Batch 13's 65/317 checkpoint is historical.
- [PR #87](https://github.com/Siemiran/Siemiran/pull/87) completed private Batch 15 at
  `8e33dd6a895057db175fe7ec496fb4f4486bd0b5`. Approval covers exact MLFB and module type
  only: one analog output and four mixed analog input/output modules. Exact
  bindings and qualified evidence are in [DATABASE.md](DATABASE.md#2026-11-19---batch-15-private-product-copy-checkpoint-historical-snapshot);
  merge identity is in [CHANGELOG.md](CHANGELOG.md#2026-11-19---pr-87-complete-batch-15-private-drafts-and-dual-approvals-historical-snapshot).
  Batch 14's 70/312 checkpoint is historical.
- [PR #89](https://github.com/Siemiran/Siemiran/pull/89) completed private Batch 16 at
  `52f6a336e307254867e4957c14db804105477bd6`. Approval covers exact MLFB and module type
  only: one mixed analog input/output module and four interface modules. Detailed
  bindings and evidence qualifications are in [DATABASE.md](DATABASE.md#2026-11-20---batch-16-private-product-copy-checkpoint-historical-snapshot);
  merge identity is in [CHANGELOG.md](CHANGELOG.md#2026-11-20---pr-89-complete-batch-16-private-drafts-and-dual-approvals-historical-snapshot).
  Batch 15's 75/307 checkpoint is historical.
- Batch 16's 80/302 checkpoint is historical.
- [PR #91](https://github.com/Siemiran/Siemiran/pull/91) completed private Batch 17 at
  `33009a15647ff2907c949e58ff779918a5ec60ad`. Copy approves exact MLFB plus interface module,
  drive interface module or communication processor as bound per Product in
  [DATABASE.md](DATABASE.md#2026-11-20---batch-17-private-product-copy-checkpoint-historical-snapshot). The merge record is in
  [CHANGELOG.md](CHANGELOG.md#2026-11-20---pr-91-complete-batch-17-private-drafts-and-dual-approvals-historical-snapshot); durable resume facts are in
  [SESSION_HANDOFF.md](SESSION_HANDOFF.md).
- Batch 17's 85/297 checkpoint is historical.
- [PR #93](https://github.com/Siemiran/Siemiran/pull/93) completed private Batch 18 at
  `800094010e6ada6199652168d74274a87f1f6be2`. Its ten exact CP 340 / CP 341 / CP 342-5
  entries approve MLFB plus communication-processor type only. Bindings and
  qualified E1-E6 evidence are in [DATABASE.md](DATABASE.md#2026-11-20---batch-18-private-product-copy-checkpoint-historical-snapshot);
  merge identity is in [CHANGELOG.md](CHANGELOG.md#2026-11-20---pr-93-complete-batch-18-private-drafts-and-dual-approvals-historical-snapshot),
  and resume facts are in [SESSION_HANDOFF.md](SESSION_HANDOFF.md).
- Batch 18's 95/287 checkpoint is historical.
- [PR #95](https://github.com/Siemiran/Siemiran/pull/95) completed private Batch 19 at
  `416495b83f071b9b105d30a35cb04ab5f3b17131`. The ten positions 135–144 approve
  exact MLFB and communication-processor type only. Exact bindings, recorded
  hashes and qualified A–E references are in
  [DATABASE.md](DATABASE.md#2026-11-21---batch-19-private-product-copy-checkpoint-historical-snapshot);
  merge identity is in
  [CHANGELOG.md](CHANGELOG.md#2026-11-21---pr-95-complete-batch-19-private-drafts-and-dual-approvals-historical-snapshot).
- Batch 19's 105/277 checkpoint is historical; its records and evidence limits remain preserved.
- [PR #97](https://github.com/Siemiran/Siemiran/pull/97) completed private Batch 20 at
  `541386b2775cf21270a4708bd37a144cac3b90f7`. Positions 145–154 approve exact MLFB
  and communication-processor type only. The AS-Interface versus ISO/IT boundary
  and GX00/GX11/GX20 identities remain distinct. Exact bindings, recorded hashes,
  twenty role approvals and A–E evidence limits are in [DATABASE.md](DATABASE.md#2026-11-22---batch-20-private-product-copy-checkpoint-historical-snapshot);
  merge identity is in [CHANGELOG.md](CHANGELOG.md#2026-11-22---pr-97-complete-batch-20-private-drafts-and-dual-approvals-historical-snapshot).
- Batch 20's 115/267 checkpoint is historical; its records and evidence limits remain preserved.
- [PR #99](https://github.com/Siemiran/Siemiran/pull/99) completed private Batch 21 at
  `c1c1779a4e019b6a49b8fae96dae0762e0b16d50`. Positions 155–164 approve exact MLFB
  and communication-processor type only. Prefixes 6FL/6GK/6AG, both SIPLUS orders
  versus standard orders and CX00/CX10 remain distinct. Exact bindings, recorded
  hashes, twenty role approvals and A–E evidence limits are in [DATABASE.md](DATABASE.md#2026-11-22---batch-21-private-product-copy-checkpoint-current-state);
  merge identity is in [CHANGELOG.md](CHANGELOG.md#2026-11-22---pr-99-complete-batch-21-private-drafts-and-dual-approvals).
- Batch 21's 125/257 checkpoint is historical; its records and evidence limits remain preserved.
- [PR #101](https://github.com/Siemiran/Siemiran/pull/101) completed private Batch 22 at
  `7aa9741f6a80ccccb2a4877567d60bc16e2e6444`. Its positions 165–174 approve exact MLFB/type only.
  The CP-to-FM boundary, distinct FM350-2/SIPLUS orders, FM351 MLFBs versus
  stable IDs and FM353/FM354 positioning types remain binding. Position 167's
  performance discrepancy is deferred. Exact bindings, hashes and A–F limits
  are in [DATABASE.md](DATABASE.md#2026-11-24---batch-22-private-product-copy-checkpoint-current-state);
  merge identity is in [CHANGELOG.md](CHANGELOG.md#2026-11-24---pr-101-complete-batch-22-private-drafts-and-dual-approvals).
- Batch 22's `135/135/247` checkpoint is historical.
- [PR #103](https://github.com/Siemiran/Siemiran/pull/103) completed private Batch 23 at
  `84d458642afd1a716449d4f4e0db6aabb0d5354f`. Positions 175–184 approve exact MLFB
  identity and module type only. The bindings, hashes, and evidence limits are
  in [DATABASE.md](DATABASE.md#2026-11-26---batch-23-private-product-copy-checkpoint-current-state).
- Batch 23's `145/145/237` checkpoint is historical.
- [PR #105](https://github.com/Siemiran/Siemiran/pull/105) completed private Batch 24 at
  `ab37f3f05208e027aeb7ac47c1b97b00072d16a8`. Positions 185–194 approve exact MLFB
  identity and module type only. See the bindings, hashes, and evidence limits
  in [DATABASE.md](DATABASE.md#2026-11-26---batch-24-private-product-copy-checkpoint-current-state).
- Batch 24's `155/155/227` checkpoint is historical.
- [PR #107](https://github.com/Siemiran/Siemiran/pull/107) completed private Batch 25 at
  `ec910b0b302483889ffa8651bc859f51f7d6ac4d`. Positions 195–204 cover exact MLFB
  identity and product type through the FM, classic power-module, G2 power-module,
  and G2 CPU sources. [DATABASE.md](DATABASE.md#2026-11-27---batch-25-private-product-copy-checkpoint-current-state)
- Batch 25's `165/165/217` checkpoint is historical.
- [PR #109](https://github.com/Siemiran/Siemiran/pull/109) completed private Batch 26 at
  `7ed2bb4a5f5f14f5a85a4f0d1562ed3fc29146df`. Positions 205–211,
  213–214, and 216 add ten G2 and classic CPUs. Positions 212 and 215 kept
  both original approvals. [DATABASE.md](DATABASE.md#2026-11-27---batch-26-private-product-copy-checkpoint-current-state)
- Batch 26's `175/175/207` checkpoint is historical.
- [PR #111](https://github.com/Siemiran/Siemiran/pull/111) completed private Batch 27 at
  `7a3525d59c26ad60105f3fa8c48900afe79118f1`. The ten classic CPUs
  occupy positions 217, 219–220, 222–223, and 225–229. Positions 218, 221, and
  224 kept their Batch 01 indexes and both approvals. [DATABASE.md](DATABASE.md#2026-11-27---batch-27-private-product-copy-checkpoint-current-state)
- Batch 27's `185/185/197` checkpoint is historical.
- [PR #113](https://github.com/Siemiran/Siemiran/pull/113) completed private Batch 28 at
  `6be8ba001951edd6e2de3956b7bf62d0e186c0a1`. The 25 classic CPU orders
  occupy positions 230–254 and remain an experimental cohort. [DATABASE.md](DATABASE.md#2026-11-28---batch-28-private-product-copy-checkpoint-current-state)
- Batch 28's `210/210/172` checkpoint is historical.
- [PR #115](https://github.com/Siemiran/Siemiran/pull/115) completed private Batch 29 at
  `b5f8020ff1b39011b812bcb6cdf4bb681eb69891`. Its 25 orders occupy positions 255–279
  across classic CPUs, G2 signal modules, and G2 signal boards. The standard batch
  size remains undecided. [DATABASE.md](DATABASE.md#2026-11-30---batch-29-private-product-copy-checkpoint-current-state)
- Batch 29's `235/235/147` checkpoint is historical.
- [PR #117](https://github.com/Siemiran/Siemiran/pull/117) completed private Batch 30 at
  `c11a5e4e983761a229149a9ed5229009144f5a3f`. Its 25 classic S7-1200 signal-module orders occupy
  positions 280–304. The standard batch size remains undecided. [DATABASE.md](DATABASE.md#2026-12-01---batch-30-private-product-copy-checkpoint-current-state)
- Batch 30's `260/260/122` checkpoint is historical.
- [PR #119](https://github.com/Siemiran/Siemiran/pull/119) completed private Batch 31 at
  `a44db5a18a2fac44fd71f11829e93bd2bd4b97cf`. Its 25 classic S7-1200 signal-module and
  signal-board orders occupy positions 305–329. The standard batch size remains
  undecided. [DATABASE.md](DATABASE.md#2026-12-01---batch-31-private-product-copy-checkpoint-current-state)
- Batch 31's `285/285/97` checkpoint is historical. [PR #121](https://github.com/Siemiran/Siemiran/pull/121) completed Batch 32 at positions 330–354. See [Batch 32 bindings and evidence](DATABASE.md#batch-32-bindings-and-evidence).
- [PR #123](https://github.com/Siemiran/Siemiran/pull/123) completed positions 355–356. See [Batch 33 bindings and evidence](DATABASE.md#batch-33-bindings-and-evidence).
- Batch 33’s historical activation checkpoint was `312/312/70`.
- [PR #125](https://github.com/Siemiran/Siemiran/pull/125) completed private Batch 34 at positions 357–367. Position 368 is outside Batch 34. See [Batch 34 bindings and evidence](DATABASE.md#batch-34-bindings-and-evidence).
- [PR #127](https://github.com/Siemiran/Siemiran/pull/127) completed private Batch 35 at positions 368–370. See [Batch 35 bindings and evidence](DATABASE.md#batch-35-bindings-and-evidence).
- Batch 35 reached the historical private checkpoint `326/326/56`.
- [PR #129](https://github.com/Siemiran/Siemiran/pull/129) completed private Batch 36 at positions 372–374 and 376–381. See [Batch 36 bindings and evidence](DATABASE.md#batch-36-bindings-and-evidence).
- Batch 36 reached the historical private checkpoint `335/335/47`.
- Private Batch 37 covered positions 371, 375, and 382. See [PR #131](https://github.com/Siemiran/Siemiran/pull/131) and [Batch 37 bindings and evidence](DATABASE.md#batch-37-bindings-and-evidence).
- Batch 37 reached the historical private checkpoint `338/338/44`.
- Private Batch 38 covered S7-300 CPU positions 1–14 and 20–30. See [PR #133](https://github.com/Siemiran/Siemiran/pull/133) and [Batch 38 bindings and evidence](DATABASE.md#batch-38-bindings-and-evidence).
- Batch 38 reached the historical private checkpoint `363/363/19`.
- Private Batch 39 covered the final 19 S7-300 Products at canonical positions
  31–49 and completed Batches 01–39. [PR #135](https://github.com/Siemiran/Siemiran/pull/135) · [Batch 39 bindings and evidence](DATABASE.md#batch-39-bindings-and-evidence).
- All 382 Products have private drafts and current dual approvals, with 382
  approvals per role and 764 role records. Private eligibility validation
  passed with zero missing or extra Products and zero pending roles.
- Overrides remain 10 Products / 20 assignments / 7 unique strings (`10/20/7`)
  with an empty global allowlist. Batches 03–39 added zero overrides. Eleven
  lifecycle omissions and the separate S7-300 provenance classification of
  185/11 remain in effect.
- Runtime active overlays are 0/382 and publication is disabled. All 764
  public FA/EN resolutions remain canonical English/LTR. Activation requires
  separate launch authorization. Partial activation is prohibited. Earlier
  pending PR #64 review and Batch 04 drafting-blocker wording are historical
  and superseded.

## Next Resume Workflow

1. **Final Master Audit** of the completed private program and its documentation.
2. **Verified backup** after the audit passes.
3. **Production Readiness handoff** after backup verification.

Preserve closed-batch entries with machine comparison, review affected
files and evidence, and reuse successful validation while the relevant
content is unchanged. Admin Panel and Automation remain gated. Dedicated
completed-copy inspection and separately authorized launch remain pending.

See [SESSION_HANDOFF.md](SESSION_HANDOFF.md) for the implementation checkpoint
and resume checks.

## 1. Persian Product-copy Drafting, Review, and Atomic Activation

1. Draft accurate Persian Product copy in controlled, reviewable batches while
   keeping canonical Product/source data unchanged.
2. Complete human linguistic review for each draft.
3. Complete human technical review for each draft, with both approvals bound to
   the current deterministic content hash.
4. Pass complete 382/382 dual-approval validation (completed privately in Batch 39).
5. Obtain separate authorization and perform one atomic public activation only
   after the complete gate passes; drafting/review batches may never be
   partially activated.
6. Only after the complete Product-copy gate, activate public bilingual SEO,
   reciprocal hreflang, and localized sitemap coverage.

Throughout drafting and review, canonical technical tokens remain untranslated:
MLFBs, Product IDs, slugs, part numbers, official model/family names, protocols,
standards, values, units, and URLs. Batches 01–39 are complete privately.
Dated earlier checkpoints retain their historical counts. Future drafting
requires separately authorized product selection, readiness, and
independent scope/token review.

After Persian Product-copy completion, perform a dedicated local visual and
functional website inspection with the maintainer: FA/EN switching, Persian
wording, RTL/LTR isolation, Product pages, cards, comparison, and responsive
layouts. This is pending. A later preview task must explicitly define how
completed Persian copy is displayed; private drafts authorize neither activation
nor publication.

## 2. Bilingual SEO Activation

- Begin public bilingual SEO activation only after the complete 382/382
  Persian Product-copy approval gate passes.
- Remove temporary English `noindex` only at the approved launch gate.
- Add correct reciprocal hreflang and alternate links.
- Add localized sitemap coverage.
- Verify locale-specific canonical, OpenGraph, and structured-data output.
- Prevent duplicate-content or partial-indexing rollout.

## 3. Richer Specification Preservation

- Preserve verified module-specific fields.
- Translate presentation labels only where appropriate.
- Keep canonical technical values and engineering units unchanged.

## 4. Inquiry Delivery and Persistence

- [Local PostgreSQL inquiry persistence](INQUIRY_PERSISTENCE.md) provides
  idempotent storage and localized receipts behind a development-only opt-in.
- Select an approved production provider and destination, establish secure
  sales access, and validate backup and recovery before launch.

## 5. Automated Validation and CI/CD

- Automate locale routing, catalog parity, Product integrity, bidi, lifecycle
  omission, lint, TypeScript, and production-build checks.
- Add a deployment workflow only after target hosting is selected.

## 6. Resource and Download Population

- Add verified Siemens datasheets, manuals, firmware, certificates, and CAD.
- Keep provenance and Product associations verifiable.

## 7. Catalog and SEO Expansion

- Add localized brand, category, family, series, and product-type landing pages.
- Add Organization and Website structured data.
- Measure and optimize performance.

## 8. Later Product/Platform Expansion

- Do not begin another Siemens series until the owner selects it in a separate
  task.
- Keep CMS, API, database, and cache evaluation as future architecture
  decisions.

Persian Product-copy drafting, review, and private eligibility validation are
complete for 382/382 Products. Consumer integration and its trusted/public
presentation boundaries are complete. Separate activation authorization,
atomic publication, maintainer website inspection, bilingual SEO activation,
inquiry delivery, CI/CD, download population, and another Siemens-series
expansion remain pending.
