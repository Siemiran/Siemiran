# Siemiran — Changelog

This file records completed repository changes. The newest entry records the
current implementation baseline; older dated entries are historical snapshots.

## Batch 39 implementation and validation

`Siemiran` squash-merged PR #135 at
`2026-12-10T07:36:53Z` (2026-12-10 11:06:53 Asia/Tehran) as
`fc69549db1caca989a2a791373d2fdfb72aa6d5c`. Its sole parent and authorized
base was `30c2c411c02f06b6488a6fbf0868492129c2dfbd`.
The reviewed head `9cace5e43b6eba5bfc102cb0e81706795884c8a3`
and squash share tree `62c32e611494157f98a5b87111b926264362e923`.
GitHub enforced the active `Protect main` ruleset without bypass.
Master independently verified the merged result and reported PASS.
Implementation scope was one commit and two files, with the registry at
+195/−0 and the verifier at +326/−20 (+521/−20 total).

On the reviewed head, the local `npm.cmd run validate:product-copy`,
focused ESLint on the registry and verifier, and `git diff --check` passed.
The product-copy verifier checked the 19 bindings and their 38 approval
records. It tested 38 text and segment-kind mutations, each invalidating
both approvals, and confirmed exact private coverage and the public fallback.
The final artifact preserved all 363 prior registry records. The local
`npm.cmd run build -- --webpack` passed, including TypeScript and 774/774
static pages. This documentation reconciliation reuses those implementation
results through exact equality of the reviewed and squash trees.

Batch 39 completed Batches 01–39 of the private Persian Product-copy program.
All 382 Products have private drafts and both current, hash-bound approvals
(382 linguistic, 382 technical, 382 dual approvals, and 764 role records).
There are zero missing or extra Products and zero pending roles. Private
eligibility validation passed for 382/382 Products in the verifier. Runtime
has zero active overlays, publication remains disabled, and all 764 public
FA/EN resolutions remain canonical English/LTR. [PR #135](https://github.com/Siemiran/Siemiran/pull/135) · [Batch 39 bindings and evidence](DATABASE.md#batch-39-bindings-and-evidence).

The next milestone is Final Master Audit, followed by verified backup and Production Readiness handoff. See [Next Resume Workflow](ROADMAP.md#next-resume-workflow).

## Batch 38 implementation and validation

Batch 38 was squash-merged by `Siemiran` at `2026-12-09T20:01:06Z` (2026-12-09 23:31:06 Asia/Tehran) as `c965a31f3eacf32edf1f3cb9ce78e71c8f8e6df3`. Its sole parent and authorized base was `9b50361ed76e1cfdb0a9cf533d8465209a36f14b`. The reviewed head `790d5328a95527618afdc74645bae08364026745` and squash share tree `345194a54e5355a0a0619d383f3b2a976f0942e4`. Master independently verified the merge and reported PASS. The registry changed by +219/−0 and the verifier by +345/−11, for a two-file total of +564/−11. See [PR #133](https://github.com/Siemiran/Siemiran/pull/133).

On the reviewed head, `npm.cmd run validate:product-copy`, focused ESLint on the registry and verifier, and `git diff --check` passed. The validator checked all 25 exact content hashes and all 50 approval records. Each of the 50 text and segment-kind mutation cases invalidated both role approvals. It also checked the exact missing product set and publication safeguards. A byte comparison confirmed preservation of the 338 prior registry records.

`npm.cmd run build -- --webpack` passed, including TypeScript and 774/774 static pages. Batch 38 used webpack with the isolated Windows dependency junction. This documentation reconciliation reuses the successful local application results through exact tree equality. GitHub reported aggregate pending with zero check runs, commit statuses, and Actions runs on both implementation SHAs.

Batch 38 added private copy for 25 S7-300 CPUs at canonical positions 1–14 and 20–30. The catalog has 363/382 private drafts and current dual approvals, with 363 approvals per role, zero pending roles, and 19 missing products at positions 31–49. Activation fails closed at `363/363/19`, with no capability or active overlays. Publication is disabled, and all 764 public FA/EN resolutions retain canonical English/LTR copy. See [Batch 38 bindings and evidence](DATABASE.md#batch-38-bindings-and-evidence).

## Batch 37 implementation and validation

Batch 37 was squash-merged by `Siemiran` at `2026-12-08T20:31:01Z` (2026-12-09 00:01:01 Asia/Tehran) as `df97077010c233118ea46864e9bc219e6d7dfc90`. Its sole parent and authorized base was `7ed0270165975a19c88bdb3c6a4508c98be110ab`. The reviewed head `14e4a6b125061475d5821df6308d431761933d52` and squash share tree `932950674c421c967c53dc241c390f6af3fa8fa8`. Master independently verified the merge and reported PASS. The registry changed by +60/−0 and the verifier by +126/−9. See [PR #131](https://github.com/Siemiran/Siemiran/pull/131).

On the reviewed head, `npm.cmd run validate:product-copy`, focused ESLint on the registry and verifier, and `git diff --cached --check` passed. The validator checked the three exact hashes and all six approval records. Six text and segment-kind mutation cases each invalidated both role approvals. It also checked public copy and publication safeguards.

`npm.cmd run build -- --webpack` passed, including TypeScript and 774/774 static pages. The default Turbopack build rejected the isolated Windows dependency junction. This documentation reconciliation reuses the successful application checks through exact tree equality. GitHub reported aggregate pending with zero check runs, commit statuses, and Actions runs on both implementation SHAs.

Batch 37 added three private S7-1200 drafts at canonical positions 371, 375, and 382. The catalog has 338/382 private drafts and current dual approvals, with 338 approvals per role, zero pending roles, and 44 missing drafts. Activation fails closed at `338/338/44`, with no capability or active overlays. Publication is disabled, and all 764 public FA/EN resolutions retain canonical English/LTR copy. See [Batch 37 bindings and evidence](DATABASE.md#batch-37-bindings-and-evidence).

## Batch 36 implementation and validation

[PR #129](https://github.com/Siemiran/Siemiran/pull/129) was squash-merged at `2026-12-06T05:56:30Z` (09:26:30 Asia/Tehran) as `d3aa3697603d7486721a328b2498a6166f328e31`, with sole parent `caf6de0d41ae88c907ba3f7b8361495ec9c10834`. The guarded squash matches reviewed head `a4b5aef815b9927049a2a38761e908b6fd7cf0c9` at tree `5abf322380f3891a9000d52d6fe4765c844ba293`. The feature branch still points to the reviewed head. The registry changed by +99/−0 and the verifier by +190/−9.

The product-copy validator, focused ESLint, standalone TypeScript, and production build (774/774 pages) passed in managed Cloud on the identical reviewed tree. The validator checked 18 text and segment-kind mutation cases, each of which invalidated both role approvals. This Markdown reconciliation reuses those results. GitHub separately reported pending on both implementation SHAs, with zero observed check runs, commit statuses, and Actions runs on each.

[PR #129](https://github.com/Siemiran/Siemiran/pull/129) added nine private S7-1200 input simulator, weighing module, and network switch drafts at positions 372–374 and 376–381. Of 382 products, 335 have private drafts and current dual approvals, with 335 approvals per role, zero pending, and 47 missing. Activation is invalid at `335/335/47`, capability is absent, active overlays are 0/382, and publication is disabled. All 764 public FA/EN resolutions retain canonical English/LTR copy. See [Batch 36 bindings and evidence](DATABASE.md#batch-36-bindings-and-evidence).

## Batch 35 implementation and validation

[PR #127](https://github.com/Siemiran/Siemiran/pull/127) was squash-merged at `2026-12-05T08:21:54Z` (11:51:54 Asia/Tehran) as `7e01c802c17b61e5ec738912f47cc85c1bf79c75`. Its sole parent is `b540aa89f2ef9601d62be07d01c4bf3e7dd32fdd`. Reviewed head `1f98b2322c61f1a8d1fadb330db59460c749bd21` and the squash share tree `ecb4be3237872f64246be567b73c2f7babd22341`. The registry changed by +90/−0 and the verifier by +108/−9.

The product-copy validator, focused ESLint, standalone TypeScript, and production build (774/774 pages) passed in managed Cloud on the reviewed implementation tree. This Markdown reconciliation reuses those results through exact tree equality. GitHub separately reported aggregate pending on the reviewed head and squash, with zero observed check runs, commit statuses, or Actions runs on either SHA.

[PR #127](https://github.com/Siemiran/Siemiran/pull/127) added three private S7-1200 SM 1278 signal-module drafts at canonical positions 368–370. The 382-product catalog has 326 private Persian drafts, 326 current approvals per role, 326 dual approvals, zero pending roles, and 56 missing drafts. Activation is invalid at `326/326/56` (drafts, dual approvals, missing drafts), with capability absent and zero active overlays. Publication is disabled, and all 764 public FA/EN resolutions retain canonical English/LTR copy. See [Batch 35 bindings and evidence](DATABASE.md#batch-35-bindings-and-evidence).

## Batch 34 implementation and validation

[PR #125](https://github.com/Siemiran/Siemiran/pull/125) was squash-merged at `2026-12-04T14:36:50Z` (18:06:50 Asia/Tehran) as `74d01eeaf3dbf2add23d59b77327795f4b6f6198`, with sole parent `fbb79021c6aaa1ed96a19d0fd56ba358155507d9`. Reviewed head `882c7ac050cf3e9d7df505837d52bddeb1bc3618` and the squash share tree `3502e1195e1975ddb45db1539e8f01ceceabf23a`. The registry changed by +123/−0 and the verifier by +263/−11.

The product-copy validator, focused ESLint, standalone TypeScript, and production build (774/774 pages) passed in Cloud on the reviewed tree. The squash has the exact reviewed tree and this reconciliation changes only Markdown, so those application results carry forward. Separately, GitHub reported an aggregate pending status for both the reviewed head and squash, with zero observed check runs, commit statuses, and Actions runs on either SHA.

[PR #125](https://github.com/Siemiran/Siemiran/pull/125) added eleven private S7-1200 communication product drafts at canonical positions 357–367. Position 368 is outside Batch 34. Of 382 products, 323 have private Persian drafts, with 323 current linguistic approvals, 323 current technical approvals, and 323 current dual approvals. Zero roles are pending and 59 products lack drafts. Activation fails closed at `323/323/59` (drafts, dual approvals, missing drafts), with capability absent. Active overlays remain 0/382 and publication is disabled. All 764 public FA/EN resolutions retain canonical English/LTR copy. See [Batch 34 bindings and evidence](DATABASE.md#batch-34-bindings-and-evidence).

## Batch 33 implementation and validation

[PR #123](https://github.com/Siemiran/Siemiran/pull/123) was squash-merged at `2026-12-04T07:43:26Z` as `018e80dadf08450743f21c420cfa2b0642fea18e`, with sole parent `9ad1327f0d94d146e6d08e7dda38e93815c476e3`. The squash and reviewed head `dc89966ef331c291ec0bac67e354f7a9d1052343` share tree `529591bab6c56ebab8da5de7bbe618a177cf2531`. The registry changed by +53/−0 and the verifier by +69/−11, totaling +122/−11.

Phase 13C ran the product-copy validator, full lint, standalone TypeScript, production build (774/774 pages), and `git diff --check`. All exited 0. Phase 13D verified the protected merge and exact tree equality. GitHub returned zero check runs, commit statuses, and Actions runs on the head and squash at readback. This documentation checkpoint reuses the Phase 13C application results.

Of 382 products, 312 have private Persian drafts. All 312 have both linguistic and technical approval. Zero roles are pending and 70 products lack drafts. Activation is invalid, its capability is absent, and publication is disabled. Active overlays remain 0/382. All 764 public FA/EN resolutions retain canonical English/LTR copy. See [Batch 33 bindings and evidence](DATABASE.md#batch-33-bindings-and-evidence).

## Batch 32 implementation and validation

[PR #121](https://github.com/Siemiran/Siemiran/pull/121) was squash-merged on 2026-12-03 at 18:43:07 UTC as `9d16a6106a5b25c0450d59efd63d709e7352b37b`. Its sole parent was `7b831e1ee14045829a454d7755414fdaf018533d`, the [Batch 31 documentation checkpoint](https://github.com/Siemiran/Siemiran/pull/120). The approved head `5f58d3c107772ee0de894a16d387acf971c5407a` and squash share tree `8e21be45bcb2e4fc6409b5e4dcf6153ba8dd2ad1`. The registry changed by +242/−0 and the verifier by +373/−13.

[PR #121](https://github.com/Siemiran/Siemiran/pull/121) added 25 private Persian drafts for canonical positions 330–354. Of 382 products, 310 have private drafts, 310 have linguistic approval, 310 have technical approval, and 310 have both. Zero roles are pending and 72 products lack drafts. Active overlays remain 0/382 and publication is disabled. Batch 33 has not started. See [Batch 32 bindings and evidence](DATABASE.md#batch-32-bindings-and-evidence).

Phase 5 on Dot Cloud ran the product-copy validator, lint, standalone TypeScript, the build (774/774), and `git diff --check`. Each exited 0. Those results apply to the identical implementation tree. Codex Cloud separately verified the recovered objects, branch and PR identities, merge readiness, and squash result. GitHub returned zero commit statuses, check runs, and push or pull-request workflows at merge preflight.

## 2026-12-01 - PR #119: Complete Batch 31 Private Drafts and Dual Approvals

- [PR #119](https://github.com/Siemiran/Siemiran/pull/119) merged as `feat: add Batch 31 Persian product copy`
  at `2026-12-01 18:53:59 UTC` / `2026-12-01 22:23:59 Asia/Tehran`.
  Squash `a44db5a18a2fac44fd71f11829e93bd2bd4b97cf` has sole parent
  `eda924b3bfda8003c6c12ad17515f82d79880afd`. Approved head
  `aed6fa5a93e413f761dde6c41331bb229f854d4d` and the squash share tree
  `438b998ab4c124f7ec677f8f4be4d383f812abe1`. Reviewed draft `d45505605bcea58ad044715724305a9ac6f99d94`
  has tree `1a5ef9d7119d658fc8fef299cc331f6f465defa1`.
- The registry changed by `+241/−0` and the verifier by `+412/−16`, totaling
  `+653/−16`. Both file modes remain `100644`. Batch 31 covers 25 classic
  S7-1200 signal-module and signal-board orders at positions 305–329. Technical
  approvals cover exact order identity and supported product type. [DATABASE.md](DATABASE.md#2026-12-01---batch-31-private-product-copy-checkpoint-current-state)
- `2026-12-01T18:38:08.483Z` is the shared UTC registry recording time for 25
  linguistic and 25 technical approvals under `Siemiran`. Both roles bind the
  stored hashes from the supplied draft review. GitHub showed zero submitted
  reviews at merge.
- Approval recording preserved 285 draft payloads, provenance values, hashes,
  and registry positions, along with 520 earlier review records. All 25 text
  mutations and all 25 segment-kind mutations made both approvals stale.
- The catalog contains 382 Products, with 285 private drafts, 285 current
  approvals per role, 285 dual approvals, zero pending roles, and 97 products
  without drafts. Activation remains invalid at `285/285/97` with capability
  absent, overlays at 0/382, and publication disabled. All 764 public FA/EN
  resolutions remain canonical English/LTR.
- Overrides remain `10/20/7` with an empty global allowlist. Eleven lifecycle
  omissions, the full 382/382 current dual-approval gate, and separate launch
  authorization remain in effect. Batch 32 remains unstarted.
- The single head-guarded squash, main-only fetch, local switch, and
  fast-forward passed. Feature refs and `origin/HEAD` were preserved.
  Base-to-squash, index, and worktree whitespace checks passed.

### Batch 31 validation timings

The draft validator failed at 29.47 s on a malformed newline in the verifier.
It failed again at 14.77 s because Batch 30's position-305 exclusion was applied
to the full registry. The corrections fixed the newline and scoped that
exclusion to Batch 30's slice. The draft validator then passed in 11.68 s.

| Reported approval-stage run | Result | Wall time |
| --- | --- | --- |
| `validate:product-copy` | Exit `0` on first attempt | 31.90 s |
| Focused ESLint | Exit `0` on first attempt | 116.31 s |
| Standalone TypeScript | Exit `0` on first attempt before the build | 69.43 s |
| Production build | Exit `0` on first attempt, 774/774 static pages | 231.63 s |

Batch 31 covered 25 products. The standard batch size remains undecided.

**PASS (REUSED)** — Exact approved and merged tree equality carries these
checks to the squash. Application content is unchanged by the documentation
reconciliation.

Implementation remote CI is separate. The approved head and squash each had
aggregate `pending` with zero status contexts, check runs, and Actions runs.
A remote CI pass was **NOT OBSERVED**.

## 2026-12-01 - PR #117: Complete Batch 30 Private Drafts and Dual Approvals

- [PR #117](https://github.com/Siemiran/Siemiran/pull/117) merged as `feat: add Batch 30 Persian product copy`
  at `2026-12-01 17:37:45 UTC` / `2026-12-01 21:07:45 Asia/Tehran`.
  Squash `c11a5e4e983761a229149a9ed5229009144f5a3f` has sole parent
  `69a93ab2973ab0bcaf254afb66de41c6d717b772`. Approved head
  `3a9bc3bd3bc1d94f471e4a04c6f662343ea99cb3` and the squash share tree
  `7550136f5150080710a5af30b205ef1f621e2245`. Reviewed draft `eb56299a58805f2316a85bf9e68245a48b9e8f70`
  has tree `f2f127d8ebe828d7db2c7a9c08ab57d4a6de671e`.
- The registry changed by `+241/−0` and the verifier by `+346/−17`, totaling
  `+587/−17`. Both file modes remain `100644`. Batch 30 contains 25 classic
  S7-1200 signal-module orders at positions 280–304. Technical approvals cover
  exact order identity and supported product type. [DATABASE.md](DATABASE.md#2026-12-01---batch-30-private-product-copy-checkpoint-current-state)
- `2026-12-01T17:17:45.477Z` is the shared UTC registry recording time for 25
  linguistic and 25 technical approvals under `Siemiran`. Both roles bind
  the stored hashes from the supplied draft review. GitHub showed zero
  submitted reviews at merge.
- Approval recording preserved 260 draft payloads, provenance values, hashes,
  and registry positions, plus 470 earlier review records. All 25 text
  mutations and all 25 segment-kind mutations made both roles stale.
- The catalog contains 382 Products, with 260 private drafts, 260 current
  approvals per role, 260 dual approvals, zero pending roles, and 122 products
  without drafts. Activation remains invalid at `260/260/122` with capability
  absent, overlays at 0/382, and publication disabled. Public FA/EN Product
  copy remains canonical English/LTR.
- Overrides remain `10/20/7` with an empty global allowlist. Eleven lifecycle
  omissions, the full 382/382 current dual-approval gate, and separate launch
  authorization remain in effect. Batch 31 remains unstarted.
- The single head-guarded squash, main-only fetch, local switch, and
  fast-forward passed. Feature refs and `origin/HEAD` were preserved.
  Base-to-squash, index, and worktree whitespace checks passed.

### Batch 30 validation timings

| Reported approval-stage run | Result | Wall time |
| --- | --- | --- |
| `validate:product-copy` | Exit `0` on first attempt | 47.31 s |
| Focused ESLint | Exit `0` on first attempt | 545.51 s |
| Standalone TypeScript | Exit `0` on first attempt before the build | 159.02 s |
| Production build | Exit `0` on first attempt, 774/774 static pages | 533.55 s |

The production build was the longest check at the draft stage. Focused ESLint
was the longest at approval. Batch 30 covered 25 products. The standard batch
size remains undecided.

**PASS (REUSED)** — Exact approved and merged tree equality carries these
checks to the squash. Application content is unchanged by the documentation
reconciliation.

Implementation remote CI is separate. The approved head and squash each had
aggregate `pending` with zero status contexts, check runs, and Actions runs.
A remote CI pass was **NOT OBSERVED**.

## 2026-11-30 - PR #115: Complete Batch 29 Private Drafts and Dual Approvals

- [PR #115](https://github.com/Siemiran/Siemiran/pull/115) merged as `feat: add Batch 29 Persian product copy`
  at `2026-11-30 18:16:58 UTC` / `2026-11-30 21:46:58 Asia/Tehran`.
  Squash `b5f8020ff1b39011b812bcb6cdf4bb681eb69891` has sole parent
  `a7549b05405030e45dbaf958c29146ca38f6fdfe`. Approved head `4d29562487e729e7eb0794bc78322da314c184b1`
  and squash share tree `2f5fdc4956960ba1b90970f3ff8ce639416dc6d3`.
  Reviewed draft `bc8c599f12871d98e10808e27fc01a4247f5ec4e` has tree
  `82eaee8426c0701d545a1bde49e45742a06a6fb4`.
- The registry changed by `+290/−0` and the verifier by `+547/−13`, totaling
  `+837/−13`. Both file modes remain `100644`. The 25 orders at positions
  255–279 cover seven classic CPUs, nine G2 signal modules, and nine G2 signal
  boards. Technical approvals cover exact order identity and product type only.
  [DATABASE.md](DATABASE.md#2026-11-30---batch-29-private-product-copy-checkpoint-current-state)
- `2026-11-30T18:01:18.113Z` is the UTC registry recording time for 25
  linguistic and 25 technical approval records under `Siemiran`. Both roles bind
  each stored hash and cite the supplied review of draft
  `bc8c599f12871d98e10808e27fc01a4247f5ec4e`. This time records registry entry.
  GitHub showed zero submitted reviews at merge.
- Approval recording preserved all 235 draft payloads, provenance values, hashes,
  and registry positions, plus all 420 earlier review records. Each of the
  25 text and 25 segment-kind mutation cases made both roles stale.
- The catalog contains 382 Products, with 235 private drafts, 235 current approvals
  per role, 235 dual approvals, zero pending reviews, and 147 products without
  drafts. Activation remains invalid at `235/235/147`, capability is absent,
  active overlays are 0/382, publication is disabled, and public FA/EN Product
  copy remains canonical English/LTR.
- Overrides remain `10/20/7` with an empty global allowlist. The eleven public
  lifecycle omissions, 382/382 current dual-approval gate, and separate launch
  authorization remain in effect. Batch 30 remains unstarted.
- The single head-guarded squash, main-only fetch, local switch, and
  fast-forward passed. Feature refs and `origin/HEAD` were preserved.
  Base-to-squash, index, and worktree whitespace checks passed.

### Batch 29 experiment observations

| Reported run | Result | Wall time |
| --- | --- | --- |
| Draft-stage production build, attempt 1 | Exit `1` during type checking | 5m 50s |
| Draft-stage production build, attempt 2 | Exit `0`, 774/774 static pages | 4m 40s |
| Draft-stage standalone TypeScript, attempt 1 | Exit `2` during type checking | 68.2 s |
| Draft-stage standalone TypeScript, attempt 2 | Exit `0` | 64.5 s |
| Approval-stage `validate:product-copy` | Exit `0` on first attempt | 22.5 s |
| Approval-stage focused ESLint | Exit `0` on first attempt | 3m 17s |
| Approval-stage standalone TypeScript | Exit `0` on first attempt before the build | 85.8 s |
| Approval-stage production build | Exit `0` on first attempt, 774/774 static pages | 4m 42s |

Draft validation required two typing corrections. First, the draft helper's
return annotation widened the inferred review type and caused a Batch 19
check to lose its note guarantee. Preserving the literal pending type exposed
a second issue in the Batch 28 slice, which needed to assert both approvals
before reading their metadata. The validator reports across the draft-stage
reruns matched byte for byte. The approval-stage checks passed on their first
attempts. The scope of Batch 29 was 25 products. The standard batch size
remains undecided.

**PASS (REUSED)** — Exact reviewed-tree equality carries the approval-stage
checks to the squash. Application content is unchanged in this reconciliation.
Implementation remote CI is a separate observation. The reviewed head and
squash each returned aggregate `pending` with zero status contexts, check runs,
or Actions runs. A remote CI pass was **NOT OBSERVED**.

## 2026-11-28 - PR #113: Complete Batch 28 Private Drafts and Dual Approvals

- [PR #113](https://github.com/Siemiran/Siemiran/pull/113) merged as `feat: add Batch 28 Persian product copy`
  at `2026-11-28 20:01:18 UTC` / `2026-11-28 23:31:18 Asia/Tehran`.
  Squash `6be8ba001951edd6e2de3956b7bf62d0e186c0a1` has sole parent
  `e0c04c87bf37f4961470fa58d1debdcd0801856c`. Reviewed head
  `11fade0d18bd71744382ee029f2ac1de42ddda05` and squash share tree
  `d097f32a5b18bcbabcacb245679571bae6f647ad`. The reviewed draft is
  `9d0767a1090181746fa4a40c5c39efe13c50565e`, tree
  `4af5dc1e1b7eb0220d614dadf75b65b814af4c8e`.
- The registry changed by `+236/−0` and the verifier by `+313/−11`, totaling
  `+549/−11`. Both file modes were preserved. Positions 230–254 added four
  fail-safe and 21 compact CPU type labels. Both roles approved each exact
  draft hash. See [DATABASE.md](DATABASE.md#2026-11-28---batch-28-private-product-copy-checkpoint-current-state) for the bindings,
  evidence, registry recording time, and scope of approval.
- All 210 draft payloads, provenance values, hashes, and registry positions
  were preserved during approval recording, including both reviews on all
  185 earlier entries. Each of the 25 text and 25 segment-kind mutation cases
  made both approvals stale.
- Batches 01–28 are complete privately. The 382 Products include 210 private
  drafts, 210 current approvals per role, 210 dual approvals, zero pending
  roles, and 172 Products without drafts. Activation remains invalid at
  `210/210/172`, capability is absent, active overlays are 0/382, publication
  is disabled, and public FA/EN Product copy is canonical English/LTR.
- Overrides remain `10/20/7` with an empty global allowlist. The eleven public
  lifecycle omissions, complete 382/382 approval gate, and separate launch
  authorization remain in effect. Batch 29 remains unstarted.
- The head-matched squash, main-only fetch, local switch, and fast-forward
  exited `0`. Feature refs and `origin/HEAD` were preserved. Base-to-squash,
  index, and worktree whitespace checks passed.

### Batch 28 experiment observations

| Reported run | Result | Wall time |
| --- | --- | --- |
| Draft-stage production build, attempt 1 | Exit `1` during type checking | 409.91 s |
| Draft-stage production build, attempt 2 | Exit `0` | 227.54 s |
| Approval-stage `validate:product-copy` | Exit `0` on first attempt | 16.71 s |
| Approval-stage focused ESLint | Exit `0` on first attempt | 94.02 s |
| Approval-stage standalone TypeScript | Exit `0` on first attempt | 41.39 s |
| Approval-stage production build | Exit `0` on first attempt, 774/774 static pages | 215.45 s |

The draft-stage report records a correction to review-type inference after the
first build failed. A follow-up TypeScript check caught the slug lookup on the
raw source, which was corrected to use the mapped Product. The draft strings
and hashes matched across validation reruns. Evidence access limited visual
review. These are observations from the reported runs. Batch 28 remains a
25-product experiment, and standard batch size remains undecided.

**PASS (REUSED)** — The approval-stage checks apply to the implementation
squash through exact reviewed-tree equality. Remote CI is a separate
observation. The draft, approval head, and squash returned aggregate `pending`
with zero status contexts, check runs, check suites, or Actions runs.

## 2026-11-27 - PR #111: Complete Batch 27 Private Drafts and Dual Approvals

- [PR #111](https://github.com/Siemiran/Siemiran/pull/111), `feat: add Batch 27 Persian product copy`,
  merged at `2026-11-27 14:50:35 UTC` / `2026-11-27 18:20:35 Asia/Tehran` as
  `7a3525d59c26ad60105f3fa8c48900afe79118f1`. Its sole parent is
  `91514f3c7e17214dcde9b9be3f0a8cd58b03535c`. Reviewed head
  `0596268ef7d25dcf59952cee53f3408e276baff3` and squash share tree
  `eac3efca208c13ab49e089aa425e2f2626120544`. The reviewed draft is
  `419b31ed93f1d7f91c9f0b9bdeebe87f6f95cedd`, tree
  `c8220697aaa95e503cc3c8b5776f6cc02b037027`.
- Implementation scope is the registry (`+256/-0`) and verifier (`+394/-14`),
  totaling `+650/-14`. The ten new classic CPU entries occupy positions 217,
  219–220, 222–223, and 225–229. Positions 218, 221, and 224 kept their
  original Batch 01 entries, indexes, and both current approvals. [DATABASE.md](DATABASE.md#2026-11-27---batch-27-private-product-copy-checkpoint-current-state)
- Twenty separate `Siemiran` approvals bind both roles to the ten reviewed
  hashes. All 185 payloads, provenance values, hashes, and registry positions
  were preserved, along with both reviews for each of the 175 earlier entries.
  Each of the ten text mutations and ten segment-kind mutations made both roles
  stale. The database records the actual UTC registry recording times and
  evidence limits.
- Batches 01–27 are complete privately. The catalog contains 382 Products,
  with 185 private drafts, 185 current approvals per role, 185 dual approvals,
  zero pending roles, and 197 products without drafts. Activation is invalid
  at `185/185/197`, capability is absent, active overlays are 0/382, publication
  is disabled, and public FA/EN copy resolves to canonical English/LTR.
- Overrides remain `10/20/7` with an empty global allowlist. Eleven public
  lifecycle omissions, the 382/382 current dual-approval gate, and separate
  launch authorization still apply. Batch 28 remains unstarted.
- The head-matched squash, main-only fetch, local switch, and fast-forward
  exited `0`. Feature refs and `origin/HEAD` were preserved. Base-to-squash,
  index, and worktree whitespace checks passed.
- **PASS (REUSED)** for the implementation validator, focused ESLint, production
  build (774/774 static pages), and standalone TypeScript after the build
  through exact reviewed-tree equality. Both implementation refs showed zero
  check runs, status contexts, and Actions runs, with empty aggregate `pending`.

<a id="2026-11-27---pr-109-complete-batch-26-private-drafts-and-dual-approvals"></a>

## 2026-11-27 - PR #109: Complete Batch 26 Private Drafts and Dual Approvals (Historical Snapshot)

The Batch 26 checkpoint was `175/175/207`. The following record describes
its implementation and workflow at that checkpoint.

- [PR #109](https://github.com/Siemiran/Siemiran/pull/109), `feat: add Batch 26 Persian product copy`,
  merged at `2026-11-27 13:11:40 UTC` / `2026-11-27 16:41:40 Asia/Tehran` as
  `7ed2bb4a5f5f14f5a85a4f0d1562ed3fc29146df`. Its sole parent is
  `7dab64035877806fdd1d84dfb58af4d0d0f79b9c`. Reviewed head
  `f3e2de4c7b5981a99b6109d9a4eb34dfed2bcd86` and squash share tree
  `62379ac4bf780c6b1687d246863e8950e49c070d`. The reviewed draft is
  `4d9ef9d33249f9ea431e3ace193e68b9054af0bf`, tree
  `b60af01e3651ef0043bbad8e26a4648ceca851ed`.
- Implementation scope is the registry (`+246/-0`) and verifier (`+389/-11`),
  totaling `+635/-11`. The ten new G2 and classic CPU entries occupy positions
  205–211, 213–214, and 216. Positions 212 and 215 kept their original dual
  approvals. [DATABASE.md](DATABASE.md#2026-11-27---batch-26-private-product-copy-checkpoint-current-state)
- Twenty separate `Siemiran` approvals bind both roles to the ten reviewed
  hashes. All 175 payloads, provenance values, hashes, and registry positions
  were preserved, along with both reviews for each of the 165 earlier entries.
  Every text or segment-kind mutation made both roles stale. The database
  records the actual UTC registry recording times and evidence limits.
- Batches 01–26 are complete privately. The catalog contains 382 Products,
  with 175 private drafts, 175 current approvals per role, 175 dual approvals,
  zero pending roles, and 207 products without drafts. Activation is invalid
  at `175/175/207`, capability is absent, active overlays are 0/382, publication
  is disabled, and public FA/EN copy resolves to canonical English/LTR.
- Overrides remain `10/20/7` with an empty global allowlist. Eleven public
  lifecycle omissions, the 382/382 current dual-approval gate, and separate
  launch authorization still apply. Batch 27 remains unstarted.
- The head-matched squash, main-only fetch, local switch, and fast-forward
  exited `0`. Feature refs and `origin/HEAD` were preserved. Base-to-squash,
  index, and worktree whitespace checks passed.
- **PASS (REUSED)** for the implementation validator, focused ESLint, TypeScript,
  and production build (774/774 static pages) through exact reviewed-tree
  equality. Both implementation refs showed zero check runs, status contexts,
  and Actions runs, with an empty aggregate `pending` status.

<a id="2026-11-27---pr-107-complete-batch-25-private-drafts-and-dual-approvals"></a>

## 2026-11-27 - PR #107: Complete Batch 25 Private Drafts and Dual Approvals (Historical Snapshot)

The Batch 25 checkpoint was `165/165/217`. The following record describes
its implementation and workflow at that checkpoint.

- [PR #107](https://github.com/Siemiran/Siemiran/pull/107), `feat: add Batch 25 Persian product copy`, merged at
  `2026-11-27 08:15:11 UTC` / `2026-11-27 11:45:11 Asia/Tehran` as
  `ec910b0b302483889ffa8651bc859f51f7d6ac4d`. Its sole parent is
  `92be4762efb1c8a23f82f843d4644bf4cdcc8d2e`. Reviewed head
  `854d8968488c2622490a8197e4249f8ccb5ef202` and squash share tree
  `7ecf5e8f2414bb3769ccd3118acc2341cf98e162`. The reviewed draft is
  `d499bed2b712f91d77bdf9a8cefc9a808e50b4d9`.
- The implementation changes only the registry (`+218/-0`) and verifier
  (`+411/-10`), totaling `+629/-10`. Positions 195–204 cover exact order
  identity and product type, from S7-300 FM to S7-1200 classic and G2 power
  modules and G2 CPUs. [DATABASE.md](DATABASE.md#2026-11-27---batch-25-private-product-copy-checkpoint-current-state)
- Twenty separate `Siemiran` approvals preserve all 165 reviewed payloads,
  provenance, order, and hashes plus both review records for each of the 155
  earlier entries. Twenty text and segment-kind mutations each made both roles
  stale. The actual UTC registry recording times are in the database record,
  separate from GitHub reviews.
- Batches 01–25 are complete privately. The catalog contains 382 Products,
  with 165 drafts, 165 current approvals per role, 165 dual approvals, zero
  pending roles, and 217 products without drafts. Activation is invalid at
  `165/165/217`, capability is absent, active overlays are 0/382, publication
  is disabled, and public FA/EN copy resolves to canonical English/LTR.
- Overrides remain `10/20/7` with an empty global allowlist. Eleven public
  lifecycle omissions, the full 382/382 current dual-approval gate, and separate
  launch authorization still apply. Batch 26 remains unstarted.
- The head-matched squash, main-only fetch, local switch, and fast-forward
  exited `0`. Feature refs and `origin/HEAD` were preserved. Base-to-squash,
  index, and worktree whitespace checks passed.
- **PASS (REUSED)** for the implementation validator, focused ESLint, TypeScript,
  and production build (774/774 static pages) through exact reviewed-tree
  equality. Both implementation refs showed zero check runs, status contexts,
  and Actions runs, with an empty aggregate `pending` status.

<a id="2026-11-26---pr-105-complete-batch-24-private-drafts-and-dual-approvals"></a>

## 2026-11-26 - PR #105: Complete Batch 24 Private Drafts and Dual Approvals (Historical Snapshot)

The Batch 24 checkpoint was `155/155/227`. The following record describes
its implementation and workflow at that checkpoint.

- [PR #105](https://github.com/Siemiran/Siemiran/pull/105), `feat: add Batch 24 Persian product copy`, merged at
  `2026-11-26 19:59:23 UTC` / `2026-11-26 23:29:23 Asia/Tehran` as
  `ab37f3f05208e027aeb7ac47c1b97b00072d16a8`. Its sole parent is
  `1f647d58f651fd9ec769e5fd844205f636ba93ce`. The reviewed head
  `9d0681ac81e672c811b82021d0e2ede253707682` and squash share tree
  `5e143cf8fec1d30dd7836b457f448cbe1a3b22f8`. The reviewed draft is
  `541f72f8234fa128362ca5d0e05b3e97d966dbd3`.
- The implementation changes only the registry (`+209/-0`) and verifier
  (`+306/-10`), totaling `+515/-10`. Positions 185–194 approve exact
  MLFB identity and module type. The exact bindings, hashes, and evidence
  limits are recorded in [DATABASE.md](DATABASE.md#2026-11-26---batch-24-private-product-copy-checkpoint-current-state).
- Twenty separate `Siemiran` approvals preserve all 155 reviewed payloads,
  provenance, order, and hashes and both review records for each of the 145
  earlier entries. Ten text and ten segment-kind mutations each made both
  approval roles stale.
- At merge, the catalog contained 382 Products with 155 private drafts, 155
  current approvals per role, 155 dual approvals, zero pending roles, and 227
  products without drafts. Activation remains invalid at `155/155/227`.
  Capability is absent, overlays are 0/382, publication is disabled, and
  public FA/EN Product copy stays canonical English/LTR.
- Overrides remain `10/20/7`, with an empty global allowlist and eleven public
  lifecycle omissions. The full 382/382 current dual-approval gate and separate
  launch authorization still apply. Batch 25 remains unstarted.
- The head-matched squash, main-only fetch, local switch, and fast-forward
  exited `0`. Feature refs and `origin/HEAD` were preserved. Base-to-squash,
  index, and worktree whitespace checks passed.
- **PASS (REUSED)** for the implementation validator, focused ESLint, TypeScript,
  and production build (774/774 static pages) through exact reviewed-tree
  equality. The reviewed head and squash reported zero workflow runs, check
  runs, and status contexts, with aggregate `pending`.

<a id="2026-11-26---pr-103-complete-batch-23-private-drafts-and-dual-approvals"></a>

## 2026-11-26 - PR #103: Complete Batch 23 Private Drafts and Dual Approvals (Historical Snapshot)

The Batch 23 checkpoint was `145/145/237`. The following record describes
the implementation and workflow at that checkpoint.

- [PR #103](https://github.com/Siemiran/Siemiran/pull/103), `feat: add Batch 23 Persian product copy`, merged at
  `2026-11-26 19:02:34 UTC` / `2026-11-26 22:32:34 Asia/Tehran` as
  `84d458642afd1a716449d4f4e0db6aabb0d5354f`. Its sole parent is
  `62aefdfc69719b657c457ef073b6401388077cc5`. The reviewed head
  `ec7827c4bbe46f2fa170a79deba1f49f3038d0d2` and squash share tree
  `3afb60a77c77277ecc74ca63e409bb30017f4b40`. The reviewed draft is
  `a69bd823dfc020e4023827607375d33884739d0a`.
- The implementation changes only the registry (`+195/-0`) and verifier
  (`+313/-31`), totaling `+508/-31`. The ten entries at positions 175–184
  approve exact MLFB identity and module type. The bindings, reviewed hashes,
  and parsed evidence limits are in [DATABASE.md](DATABASE.md#2026-11-26---batch-23-private-product-copy-checkpoint-current-state).
- The implementation recorded twenty separate `Siemiran` approvals. All 145
  reviewed payloads, provenance, order, and hashes and all 135 earlier review
  pairs were preserved. Ten text and ten segment-kind mutations each made both
  approval roles stale.
- At merge, the catalog contained 382 Products, with 145 private drafts, 145
  current approvals per role, 145 dual approvals, zero pending roles, and 237
  products without drafts. Activation remains invalid at `145/145/237`.
  Capability is absent, overlays are 0/382, publication is disabled, and public
  FA/EN Product copy stays canonical English/LTR.
- Overrides remain `10/20/7`, with an empty global allowlist and eleven public
  lifecycle omissions. The full 382/382 current dual-approval gate and separate
  launch authorization still apply. Batch 24 remains unstarted.
- The head-matched squash and main-only fetch, switch, and fast-forward exited
  `0`. The feature refs and `origin/HEAD` were preserved. Base-to-squash,
  index, and worktree whitespace checks passed.
- **PASS (REUSED)** for the implementation validator, focused ESLint,
  TypeScript, and production build (774/774 static pages) through exact reviewed
  tree equality. Implementation CI reported zero workflows, checks, and status
  contexts on the head and squash, with aggregate `pending`.

<a id="2026-11-24---pr-101-complete-batch-22-private-drafts-and-dual-approvals"></a>

## 2026-11-24 - PR #101: Complete Batch 22 Private Drafts and Dual Approvals (Historical Snapshot)

The Batch 22 checkpoint was `135/135/247`. The following record describes
the implementation and workflow at that checkpoint.

- [PR #101](https://github.com/Siemiran/Siemiran/pull/101), `feat: add Batch 22 Persian product copy`,
  merged at `2026-11-24T19:22:57Z` / `2026-11-24 22:52:57` Asia/Tehran as
  `7aa9741f6a80ccccb2a4877567d60bc16e2e6444`. Sole parent:
  `b233ad931c26ef43bee3258192fd2807c89f49ab`. Reviewed/approval head:
  `57141752226e1be1dbbb4baca5bef7834abf6163`; reviewed draft:
  `fd516cfdd92d494a2b17bc9e1f712734b3e004f1`. Identical reviewed/squash tree:
  `10154b800daadc12c5f53891ded59415bc64dd72`.
- Exactly two implementation files: registry `+320/-0`, verifier `+529/-19`;
  total `+849/-19`. Positions 165–174 approve exact MLFB and supported type only.
  The CP-to-FM boundary, separate FM350-2 revisions/SIPLUS order, both FM351
  `1ch01`/`1ch02` IDs with exact `1AH01`/`1AH02` MLFBs, and distinct FM353/FM354
  positioning types remain intact. Position 167's performance discrepancy stays
  deferred and outside approval. Broader characteristics are excluded.
- Exact ten bindings, recorded hashes and A–F evidence are transcribed in
  [DATABASE.md](DATABASE.md#2026-11-24---batch-22-private-product-copy-checkpoint-current-state).
- Twenty separate `Siemiran` approvals record actual UTC observations
  `2026-11-24T19:01:55.331Z` (linguistic) and
  `2026-11-24T19:01:55.333Z` (technical), not PM review times or GitHub reviews.
  The recorded comparison preserved all 125 prior entries, order, content,
  review metadata and hashes, plus all 135 reviewed draft payloads and hashes.
  Twenty independent text/segment-kind mutations each staled both roles.
- The completed-through-Batch-21 125-entry membership/order assertion remains
  separate from the full 135-entry membership/order assertion. The 125 earlier
  IDs and ten Batch 22 IDs are explicitly disjoint; earlier cohort checks remain.
- At merge: 382 Products (186 S7-1200 / 196 S7-300), 135 private drafts, 135
  current approvals per role, 135 dual approvals, zero pending roles and 247
  Products without drafts. Activation remains invalid at `135/135/247`, with
  capability absent. Active overlays remain zero, publication disabled and public
  FA/EN copy canonical English/LTR. The full 382/382 current dual-approval gate
  and separate launch authorization remain required.
- Overrides remain `10/20/7` (Products/assignments/unique strings), global
  allowlist empty. Batch 22 added none; eleven lifecycle omissions and separate
  S7-300 provenance classification 185/11 remain unchanged.
- One normal head-guarded squash and main-only fetch/switch/fast-forward
  completed with exit `0`. Parent, subject, scope and exact tree matched.
  Local/tracking/live feature refs were preserved; `origin/HEAD` targets
  `origin/main`. Base-to-squash, index and worktree whitespace checks exited `0`.
  Auto-merge and automatic branch deletion were off; protections were respected.
- **PASS (REUSED)** - Product-copy validator, focused lint and production build
  including TypeScript each exited `0`, once each on final implementation changes;
  774/774 static pages. Exact reviewed-tree equality and unchanged application,
  dependency and build content preserve applicability. No application checks,
  product-hash recomputation/audits or manufacturer research/retrieval run here.
- Recorded implementation CI on reviewed head and squash was absent: zero
  workflow runs, check runs and statuses, combined `pending`; this is not passing
  CI. Documentation checks and documentation PR/CI state belong in the task report.
- Reused A/B/E/F parsed evidence remains separate from C/D indexed evidence.
  F's English validity table is on the second PDF page; printed pagination is
  unestablished. Reader 403s, size limits and inaccessible URLs supplied no usable
  evidence. Visual inspection and successful direct-origin HTTP status remain
  **NOT OBSERVED**; no fresh retrieval is claimed.
- Batch 21's 125/257 checkpoint and all older records remain historical.
  Batch 23 is unstarted; Admin Panel and Automation remain gated. Dedicated
  completed-copy website inspection is pending. Resume facts are in
  [SESSION_HANDOFF.md](SESSION_HANDOFF.md).

<a id="2026-11-22---pr-99-complete-batch-21-private-drafts-and-dual-approvals"></a>

## 2026-11-22 - PR #99: Complete Batch 21 Private Drafts and Dual Approvals (Historical Snapshot)

- [PR #99](https://github.com/Siemiran/Siemiran/pull/99), `feat: add Batch 21 Persian product copy`, merged at
  `2026-11-22T20:07:27Z` / `2026-11-22 23:37:27` Asia/Tehran as
  `c1c1779a4e019b6a49b8fae96dae0762e0b16d50`. Sole parent:
  `7da6e286adf85297f1560127f960fc7f0b9b45af`. Reviewed/approval head:
  `a29da517f2f6b7fa96ed5fc64f5b603f6e597c09`; draft:
  `c267ffa67444d21fdfe816221889246a96571120`. Reviewed head and squash share
  tree `83923572a8cf05fc8306873db0eb77e5063bed88`.
- Two-file implementation scope: registry +320/-0, verifier +473/-19; total +793/-19.
  Canonical positions 155–164 approve exact MLFB and communication-processor type
  only. Prefixes 6FL/6GK/6AG, both SIPLUS orders versus standard orders, CX00/CX10
  and other revisions remain distinct; no characteristics transfer between variants.
  Exact bindings, recorded hashes and qualified A–E evidence are in [DATABASE.md](DATABASE.md#2026-11-22---batch-21-private-product-copy-checkpoint-current-state).
- Twenty separate `Siemiran` hash-bound approvals record actual UTC observations
  `2026-11-22T19:54:14.570Z` (linguistic) and
  `2026-11-22T19:54:14.594Z` (technical). These are recording times, not PM review
  times, and are separate from GitHub reviews. The implementation comparison
  preserved all 115 prior entries in order with unchanged content, review metadata
  and hashes, and all 125 reviewed payloads and hashes. Twenty independent
  text/segment-kind mutations, two per Product, each staled both roles.
- Batch 19 and Batch 20 cohort ordering checks remain scoped, retaining the exact
  115-entry completed-through-Batch-20 order. Explicit disjoint membership separates
  those 115 IDs from ten Batch 21 IDs; a separate assertion verifies membership
  and order across the full 125-entry registry. Earlier checks/boundaries remain intact.
- At merge: 382 Products (186 S7-1200 / 196 S7-300), 125 private drafts, 125 current
  approvals per role, 125 dual approvals, zero pending roles and 257 Products without
  drafts. Activation remains invalid at `overlayCount=125`, `approvedCount=125`,
  `missingIds.length=257`, capability absent. Active overlays remain zero,
  publication disabled and public FA/EN copy canonical English/LTR. The full
  382/382 current dual-approval gate plus separate launch authorization remain required.
- Overrides remain 10 Products / 20 assignments / 7 unique strings, with an empty
  global allowlist; Batch 21 added none. Eleven lifecycle omissions and the separate
  S7-300 provenance classification of 185/11 remain unchanged.
- The merged implementation identity, sole parent, subject, tree and scope match
  PR #99. Its recorded synchronization preserved feature branch refs and left
  main clean. This reconciliation changes documentation only.
- **PASS (REUSED)** - Final Product-copy validator, focused lint and production
  build including TypeScript each exited `0`; 774/774 static pages were generated.
  Exact reviewed-tree equality and unchanged application, dependency and build
  content preserve applicability. Application checks, hash audits and manufacturer
  research/retrieval are **NOT RUN** in this documentation task.
- Implementation CI on reviewed head and squash was absent: zero workflow runs,
  check runs and statuses, empty rollup, combined `pending`; this is not passing CI.
  Fresh documentation checks and documentation PR/CI state belong in the task report.
- Reused A–E evidence limits the supplier declaration to identity/type on printed
  p12, separates routing note 78906145 parsed order rows from the indexed Chinese
  type heading (printed pagination unestablished), and retains the distinct SIPLUS
  orders and CX00 predecessor. Both reader 403s supplied no usable evidence.
  Visual inspection and successful direct-origin HTTP status remain **NOT OBSERVED**;
  no fresh retrieval is claimed. Broader characteristics and certification are excluded.
- Batch 20's 115/267 checkpoint is historical. Batch 22 is unstarted; Admin Panel
  and Automation remain gated, and completed-copy website inspection remains pending.
  Durable resume facts are in [SESSION_HANDOFF.md](SESSION_HANDOFF.md).

## 2026-11-22 - PR #97: Complete Batch 20 Private Drafts and Dual Approvals (Historical Snapshot)

- [PR #97](https://github.com/Siemiran/Siemiran/pull/97), `feat: add Batch 20 Persian product copy`, merged at
  `2026-11-22T19:01:41Z` / `2026-11-22 22:31:41` Asia/Tehran as
  `541386b2775cf21270a4708bd37a144cac3b90f7`. Sole parent:
  `7a02c9efe436119423ee4a9c9bdcc8ba2394aade`. Reviewed/approval head:
  `f96e0ea1c6e7ec692d2e9d95d20ce2ff7f196e2c`; draft:
  `2a3db21d07e60e2f86bbc78f525af3963ca7ba08`. Reviewed head and squash share
  tree `a866bee814bcc6bbbd369712e660dbec0bf1bfaa`.
- Two-file implementation scope: registry +320/-0, verifier +469/-12; total +789/-12.
  The ten canonical positions 145–154 approve exact MLFB and communication-processor
  type only. The AS-Interface versus ISO/IT boundary and GX00/GX11/GX20 identities
  remain distinct; no characteristics are transferred between variants. Exact
  bindings, recorded hashes and qualified A–E evidence are in [DATABASE.md](DATABASE.md#2026-11-22---batch-20-private-product-copy-checkpoint-historical-snapshot).
- Twenty separate `Siemiran` hash-bound approvals record actual UTC observations
  `2026-11-22T18:39:22.991Z` (linguistic) and
  `2026-11-22T18:39:23.902Z` (technical). These are recording times, not PM review
  times, and are separate from GitHub reviews. The implementation comparison
  preserved all 105 prior entries in order with unchanged content, review metadata
  and hashes, and all 115 reviewed payloads and hashes. Twenty independent
  text/segment-kind mutations, two per Product, each staled both roles.
- Batch 19's ordering assertion checks its completed cohort; a separate assertion
  verifies membership and order across the full 115-entry registry. Earlier cohort
  checks and boundaries remain intact.
- At merge: 382 Products (186 S7-1200 / 196 S7-300), 115 private drafts, 115 current
  approvals per role, 115 dual approvals, zero pending roles and 267 Products without
  drafts. Activation remains invalid at `overlayCount=115`, `approvedCount=115`,
  `missingIds.length=267`, capability absent. Active overlays remain zero,
  publication disabled and public FA/EN copy canonical English/LTR. The full
  382/382 current dual-approval gate plus separate launch authorization remain required.
- Overrides remain 10 Products / 20 assignments / 7 unique strings, with an empty
  global allowlist; Batch 20 added none. Eleven lifecycle omissions and the separate
  S7-300 provenance classification of 185/11 remain unchanged.
- One normal squash using `--match-head-commit` and the exact reviewed head,
  followed by main-only fetch, switch and fast-forward, completed with exit `0`.
  Sole parent, subject, tree and scope matched. Base-to-squash, index and worktree
  whitespace checks exited `0`; main refs synchronized and feature refs were preserved.
  Auto-merge and automatic branch deletion were off; no protection bypass was used.
- **PASS (REUSED)** - Final Product-copy validator, focused lint and production
  build including TypeScript each exited `0`; 774/774 static pages were generated.
  Exact reviewed-tree equality and unchanged application, dependency and build
  content preserve applicability. Application checks, hash audits and manufacturer
  research/retrieval are **NOT RUN** in this documentation task.
- Implementation CI on reviewed head and squash was absent: zero workflow runs,
  check runs and statuses, empty rollup, combined `pending`; this is not passing CI.
  Fresh documentation checks and documentation PR/CI state belong in the task report.
- Reused A–E evidence retains separate parsed and indexed sources. Reader 403/404
  responses, the system-manual reader size limit (40,107,922 bytes), and the BA00
  JavaScript shell are not successful source retrieval. Visual inspection and
  successful direct-origin HTTP status remain **NOT OBSERVED**; no fresh retrieval
  is claimed. Titles, interfaces, protocols, performance, compatibility, lifecycle,
  certification and availability remain outside approval.
- Batch 19's 105/277 checkpoint is historical. Batch 21 is unstarted; Admin Panel
  and Automation remain gated, and completed-copy website inspection remains pending.
  Durable resume facts are in [SESSION_HANDOFF.md](SESSION_HANDOFF.md).

## 2026-11-21 - PR #95: Complete Batch 19 Private Drafts and Dual Approvals (Historical Snapshot)

- [PR #95](https://github.com/Siemiran/Siemiran/pull/95), `feat: add Batch 19 Persian product copy`, merged at
  `2026-11-21T19:49:09Z` / `2026-11-21 23:19:09` Asia/Tehran as
  `416495b83f071b9b105d30a35cb04ab5f3b17131`. Sole parent:
  `47cd8cf3546874c2f7f81b960145305df190d685`. Reviewed/approval head:
  `2a0639e01512e152f3ec6e90517cb8f34d9b8d8a`; draft:
  `4a36081e61e9a2ea3fe6e9d403b1edac053f1184`. Reviewed head and squash share
  tree `d9ccd47bd094cead4ae7fc84618b312be7f4728f`.
- Two-file implementation scope: registry +320/-0, verifier +436/-11; total +756/-11.
  The ten canonical positions 135–144 approve exact MLFB and communication-processor
  type only. Titles, interfaces, protocols, performance, compatibility, lifecycle,
  certification and availability remain outside approval. Exact bindings, recorded
  hashes and qualified A–E evidence are in
  [DATABASE.md](DATABASE.md#2026-11-21---batch-19-private-product-copy-checkpoint-historical-snapshot).
- Twenty distinct `Siemiran` hash-bound approvals retain actual UTC recording
  observations `2026-11-21T19:34:16.592Z` (linguistic) and
  `2026-11-21T19:34:43.097Z` (technical). These are recording times, not PM review
  times, and are separate from GitHub reviews. All 95 prior entries retain order,
  content, review metadata and hashes; all 105 draft payloads and hashes match the
  reviewed draft. Twenty independent text/segment-kind mutations each staled both roles.
- At merge: 382 Products, 105 private drafts/current approvals per role, 105 dual
  approvals, zero pending roles and 277 products without drafts. Activation remains
  invalid at 105/105/277, capability absent, active overlays zero and publication
  disabled. Public FA/EN copy stays canonical English/LTR. The full 382/382 current
  dual-approval gate and separate launch authorization remain required.
- One normal head-guarded squash and main-only fetch/switch/fast-forward completed.
  Local/cached/live feature refs remained at the reviewed head. Auto-merge and
  automatic branch deletion were off. Implementation CI was absent: zero checks,
  statuses and workflow runs, combined `pending`; this is not passing CI.
- **PASS (REUSED)** - Validator, focused lint and production build each exited
  `0`; the build included TypeScript and 774/774 static pages. Exact tree equality
  and unchanged application, dependency and build content preserve applicability.
  Application checks, hash audits and manufacturer research/retrieval are **NOT RUN**
  in this documentation task. Fresh documentation checks and PR/CI state belong
  in the task report.
- Parsed A/C/D/E and indexed-only SIPLUS ST 70 evidence B retain their documented
  limits. B has no established printed page; FA00/FA01 identities remain separate.
  Reader 403s, the ST 70 size limit and GX30 JavaScript shell are not usable evidence.
  Visual inspection and successful direct-origin HTTP status remain **NOT OBSERVED**;
  no certification is inferred from A. Earlier evidence qualifications remain intact.
- Batch 18's 95/287 checkpoint is historical. Batch 20 is unstarted and outside scope;
  Admin Panel and Automation remain gated, and completed-copy inspection is pending.
  Durable resume facts are in [SESSION_HANDOFF.md](SESSION_HANDOFF.md).

## 2026-11-20 - PR #93: Complete Batch 18 Private Drafts and Dual Approvals (Historical Snapshot)

Historical Batch 18 checkpoint (95/287): the following scope, counts and
prospective workflow describe Batch 18 at its merge and are superseded above.

- [PR #93](https://github.com/Siemiran/Siemiran/pull/93), `feat: add Batch 18 Persian product copy`,
  merged at `2026-11-20T14:29:02Z` / `2026-11-20 17:59:02` Asia/Tehran as
  `800094010e6ada6199652168d74274a87f1f6be2`. Sole parent:
  `e476d843d142d8b8785b3d0a59228a5a9cfd4e23`. Reviewed/approval head:
  `98cb84045f6e67652953d7121af2928fc9c871eb`; draft:
  `501d607b7f141317cc72c39ceac94df9107a2c5e`. Reviewed head and squash share
  tree `623272d76c4e3f22936e10a03533b3aa56fd4d80`.
- Two-file scope: registry +340/-0, verifier +408/-11; total +748/-11.
  Ten exact CP 340 / CP 341 / CP 342-5 bindings approve MLFB and
  communication-processor type only. Interfaces, performance, compatibility,
  lifecycle, certification and availability remain outside approval.
  Exact IDs, recorded hashes and E1-E6 evidence are in
  [DATABASE.md](DATABASE.md#2026-11-20---batch-18-private-product-copy-checkpoint-historical-snapshot).
- Twenty separate `Siemiran` hash-bound role records retain observed UTC
  recording times `2026-11-20T14:14:07Z` (linguistic) and
  `2026-11-20T14:14:12Z` (technical), not PM review times or GitHub reviews.
  All 85 prior records and 95 draft payloads were preserved; twenty independent
  text/kind mutation cases each staled both roles.
- At merge: 382 Products, 95 private drafts/current approvals per role, 95 dual
  approvals, zero pending roles and 287 products without drafts. Activation
  remains invalid at 95/95/287 with capability absent. Active overlays remain
  zero; publication is disabled and public FA/EN copy canonical English/LTR.
  Full 382/382 current dual approvals and separate launch authorization remain
  required.
- One normal head-guarded squash and main-only fetch/switch/fast-forward
  synchronization completed. Feature refs were preserved; auto-merge and
  automatic branch deletion were off. CI was absent: zero checks/statuses and
  workflow runs, empty rollup, combined `pending`; this is not passing CI.
- **PASS (REUSED)** - Product-copy validator, focused lint and TypeScript/build
  results each exited `0`, including 774/774 static pages. Exact reviewed-tree
  equality and unchanged application, dependency and build content make that
  evidence applicable here. Application checks, hash audits and manufacturer
  research are **NOT RUN** for this documentation task.
- Batch 17's 85/297 checkpoint is historical. Batch 19 remains unstarted and
  outside scope. Admin Panel and Automation remain gated; the completed-copy
  website inspection remains pending. Resume facts are in
  [SESSION_HANDOFF.md](SESSION_HANDOFF.md).

## 2026-11-20 - PR #91: Complete Batch 17 Private Drafts and Dual Approvals (Historical Snapshot)

- [PR #91](https://github.com/Siemiran/Siemiran/pull/91), `feat: add Batch 17 Persian product copy`,
  merged at `2026-11-20T13:23:52Z` / `2026-11-20 16:53:52` Asia/Tehran as
  `33009a15647ff2907c949e58ff779918a5ec60ad`. Sole squash parent:
  `9a8c173dc1c95cd5f3115994b5078417bf600e39`. Reviewed/approval head:
  `a876917ef3939670f068bf99678c0fe5ed7c3cac`; draft:
  `65b6682a2471e502a63227e333bbf1c3a58c686b`. Reviewed head and squash share
  tree `9a382bcd8a72a208286e399de8c65b9fade1a8c0`.
- Two-file implementation scope, including formatting: registry +258/-162 and
  verifier +466/-89; total +724/-251. The syntax-aware comparison explained the
  formatting versus semantic changes; all prior 80 records and completed-batch
  checks were preserved. Ten independent text/kind mutation cases each staled
  both roles. Exact bindings, hashes and qualified evidence are in
  [DATABASE.md](DATABASE.md#2026-11-20---batch-17-private-product-copy-checkpoint-historical-snapshot).
- Ten separate hash-bound `Siemiran` role records use observed UTC recording
  times `2026-11-20T13:07:06Z` (linguistic) and `2026-11-20T13:07:12Z` (technical).
  They are not PM review timestamps or GitHub reviews.
- At merge: 382 Products, 85 private drafts/current approvals per role, 85 dual
  approvals, zero pending roles and 297 missing. Activation remains invalid at
  85/85/297, capability absent. Active overlays remain zero, publication disabled
  and public FA/EN copy canonical English/LTR. Full 382/382 current dual approvals
  plus separate launch authorization remain required.
- One normal head-guarded squash merge and main-only fetch/switch/fast-forward
  synchronization completed; feature refs were preserved. Auto-merge and
  automatic branch deletion were off. Recorded CI was absent: zero checks and
  statuses, empty rollup, combined `pending`; this is not passing CI.
- **PASS (REUSED)** - AST comparison, validator, focused lint and production
  build evidence applies through exact reviewed-tree equality; validation
  commands exited `0`, with TypeScript and 774/774 static pages in the build.
  Application, dependency and build content is unchanged by this eight-document
  reconciliation. No application checks, hash audits or manufacturer retrieval
  are newly run. Durable resume facts are in [SESSION_HANDOFF.md](SESSION_HANDOFF.md).
- Batch 16's 80/302 checkpoint is historical. Batch 18 product selection/scope
  requires separate approval; Admin Panel and Automation remain gated and the
  completed-copy website inspection remains pending.

## 2026-11-20 - PR #89: Complete Batch 16 Private Drafts and Dual Approvals (Historical Snapshot)

- [PR #89](https://github.com/Siemiran/Siemiran/pull/89) merged at
  `2026-11-20T10:39:01Z` / `2026-11-20 14:09:01` Asia/Tehran as
  `52f6a336e307254867e4957c14db804105477bd6`. Sole parent:
  `48a53625de5c297264e5095ac36d280320bdf139`. Reviewed head:
  `0cc5db23499e7e4b1041ec2336efdf2f39316d6e`; draft:
  `64be5ce1cf8f1787a556029844130c0d6d88b2cd`. Identical reviewed/squash tree:
  `7278f8f79f23e6703220d490c4eacaf4962970cf`. Registry +170/-0,
  verifier +337/-11, total +507/-11 across two files. Local main synchronization
  completed by fast-forward; feature refs were preserved at the reviewed head.
- Five private entries approve exact MLFB/module type only: one mixed analog
  input/output module and four interface modules. Detailed bindings, ten
  hash-bound role records, recording observations, qualified evidence and
  preservation/mutation results are in [DATABASE.md](DATABASE.md#2026-11-20---batch-16-private-product-copy-checkpoint-historical-snapshot);
  durable resume facts are in [SESSION_HANDOFF.md](SESSION_HANDOFF.md).
- At merge: 80 drafts/current approvals per role, 80 dual approvals, zero pending
  roles and 302 missing. Activation remains invalid at 80/80/302, capability
  absent; active overlays zero, publication disabled and public FA/EN copy canonical
  English/LTR. Full 382/382 current dual approvals and separate launch authorization remain required.
- **PASS (REUSED)** — Batch 16's Product-copy validator, focused lint and build
  each exited `0` at reviewed head `0cc5db23499e7e4b1041ec2336efdf2f39316d6e`.
  The build passed TypeScript and generated 774/774 static pages. Reviewed head
  and merged implementation share tree `7278f8f79f23e6703220d490c4eacaf4962970cf`.
  Application, dependency and build content is unchanged by this eight-document
  reconciliation. Application checks, hash audits and manufacturer research were
  **NOT RUN** for this documentation task.
- Recorded Batch 16 implementation CI was absent: zero checks, statuses and
  workflow runs, with combined status pending; this is not passed CI.

## 2026-11-19 - PR #87: Complete Batch 15 Private Drafts and Dual Approvals (Historical Snapshot)

- [PR #87](https://github.com/Siemiran/Siemiran/pull/87) merged at
  `2026-11-19T10:07:20Z` / `2026-11-19 13:37:20` Asia/Tehran as
  `8e33dd6a895057db175fe7ec496fb4f4486bd0b5`. Sole parent:
  `a0526c6db2c2d43b8569fb4ce06d0b62b8621814`. Reviewed head:
  `1a28b17671b96f838c7fe6e4ae281ebfa1590e17`; draft:
  `55aafe89238e3c68dac886358e9d9fcda753b4a2`. Identical reviewed/squash tree:
  `d3fe4b269804bbb82f67d0032a84bfa519452efe`. Registry +170/-0, verifier
  +336/-11, total +506/-11 across two files.
- Five private entries approve exact MLFB/module type only: one analog output
  and four mixed analog input/output modules. Exact bindings, ten distinct
  hash-bound role records (separate from GitHub reviews), recording observations,
  evidence qualifications and preservation results are in
  [DATABASE.md](DATABASE.md#2026-11-19---batch-15-private-product-copy-checkpoint-historical-snapshot); resume facts are in
  [SESSION_HANDOFF.md](SESSION_HANDOFF.md).
- At merge: 75 drafts/current approvals per role, 75 dual approvals, zero pending
  roles and 307 missing. Activation invalid (75/75/307, capability absent), active
  overlays zero, publication disabled, public FA/EN copy canonical English/LTR.
  Full 382/382 current dual approvals and separate launch authorization remain required.
- **PASS (REUSED)** — Batch 15's Product-copy validator, focused lint and build
  each exited `0` at reviewed head `1a28b17671b96f838c7fe6e4ae281ebfa1590e17`.
  The build passed TypeScript and generated 774/774 static pages. Reviewed head
  and merged implementation share tree `d3fe4b269804bbb82f67d0032a84bfa519452efe`.
  Application, dependency and build content is unchanged by this eight-document
  reconciliation. Application checks, approval-hash audits and manufacturer
  research were **NOT RUN** for this documentation task.

## 2026-11-19 - PR #85: Complete Batch 14 Private Drafts and Dual Approvals (Historical Snapshot)

- [PR #85](https://github.com/Siemiran/Siemiran/pull/85) (`feat: add Batch 14 Persian product copy`) merged at
  `2026-11-19T09:15:36Z` / `2026-11-19 12:45:36` Asia/Tehran as
  `74668d494683525d8128d9950309b511fc1b373a`. Sole parent:
  `2d80cf4fb448757654d101ced8234b818e313f1c`. Reviewed head:
  `ccedae932c330b4220bcff82a5dd0324432e664b`. Draft:
  `31cc7c87d22df51dde622c5f1ef34c942acefad6`. Reviewed/squash tree:
  `7d5b276ba50cf7e3e7047024297b39cdcf8d9896`. Registry +170/-0, verifier +319/-16,
  total +489/-16. Guarded squash and local fast-forward completed, with
  feature refs at the reviewed head.
- Five private analog-output entries approve only exact MLFB and module type.
  See [DATABASE.md](DATABASE.md#2026-11-19---batch-14-private-product-copy-checkpoint-historical-snapshot) for the ten hash-bound
  role observations, evidence limits and recorded preservation results.
- At merge, 70/382 drafts and current approvals per role, 70 dual approvals,
  zero pending roles and 312 missing. Activation remains invalid at 70 checked,
  70 approved and 312 missing, with capability absent. Active overlays are zero
  and publication is disabled. Full 382/382 current dual approvals plus separate
  launch authorization are required.
- **PASS (REUSED)** — The Batch 14 validator, focused lint and build, including
  TypeScript and 774/774 static pages, each exited 0 at reviewed head
  `ccedae932c330b4220bcff82a5dd0324432e664b`. The squash has the same tree
  `7d5b276ba50cf7e3e7047024297b39cdcf8d9896`. Application, dependency and build
  configuration content is unchanged through this documentation checkpoint.
- Recorded Batch 14 implementation CI was absent with zero check runs, status
  contexts and workflow runs. The combined status was pending.

## 2026-11-19 - PR #83: Complete Batch 13 Private Drafts and Dual Approvals (Historical Snapshot)

- [PR #83](https://github.com/Siemiran/Siemiran/pull/83) (`feat: add Batch 13 Persian product copy`) merged at
  `2026-11-19T08:09:31Z` / `2026-11-19 11:39:31` Asia/Tehran as
  `f30da51f62eb8bfeb9ea2b5b9c0a05e0cf7ac6c2`. Sole parent:
  `c0f8efae0fc447b40a1db96914cd05a62ffcb657`. Reviewed head:
  `8e4c4b2c55e2b0d473502ab722ae7b26458d7114`. Draft:
  `1b92833003a32176546b7e8064e79a6b44a22591`. Reviewed/squash tree:
  `2dafa6f313389d48613213ddaabcc9683b8a43cd`. Registry +170/-0, verifier +342/-10,
  total +512/-10 across two files. Guarded squash and main synchronization
  completed with feature refs preserved at the reviewed head.
- Five private entries approve exact MLFB and module type only (two analog inputs
  and three analog outputs). See [DATABASE.md](DATABASE.md#2026-11-19---batch-13-private-product-copy-checkpoint-historical-snapshot)
  for the ten hash-bound role observations, distinct evidence access and
  recorded preservation results.
- At merge, 65/382 drafts and current approvals per role, 65 dual approvals,
  zero pending roles and 317 missing. Activation is invalid (65 overlays,
  65 approved, 317 missing, capability absent). Active overlays are zero and
  publication is disabled. Complete 382/382 approvals and separate launch
  authorization are required.
- **PASS (REUSED)** — The Batch 13 validator, focused lint and build, including
  TypeScript and 774/774 static pages, each exited 0 at reviewed head
  `8e4c4b2c55e2b0d473502ab722ae7b26458d7114`. The squash has the same tree
  `2dafa6f313389d48613213ddaabcc9683b8a43cd`. Application, dependency and
  build configuration content is unchanged through this documentation checkpoint.
- Recorded implementation CI was absent: zero checks and statuses, with the
  combined status pending.

## 2026-11-17 - PR #81: Complete Batch 12 Private Drafts and Dual Approvals (Historical Snapshot)

- [PR #81](https://github.com/Siemiran/Siemiran/pull/81),
  `feat: add Batch 12 Persian product copy`, merged at `2026-11-17T18:15:39Z`
  / `2026-11-17 21:45:39` Asia/Tehran as `b62b5fccebf748d09a0164271bb477be23887570`.
  Sole parent: `3d1507eef5732b08b1bc0f507993d92c7b84f266`; reviewed head:
  `d0ee57798a0e9ec862a9cf1f7d788605796330f7`; draft:
  `fafb281b45ff88903742a611acafec31a22f6063`. Reviewed/squash tree:
  `3149e013ed052457772aacea0ae4d43b84370af1`. Registry +170/-0,
  verifier +309/-10; cumulative two-file scope +479/-10. Guarded squash and
  main synchronization completed; feature refs remained at the reviewed head.
- Five private `ai-assisted` entries approve only exact MLFB identity and
  analog-input module type, with unchanged three-segment short/long content and
  ten distinct hash-bound `Siemiran` role records. Product/evidence details,
  recording observations and reused preservation/mutation results are in
  [DATABASE.md](DATABASE.md#2026-11-17---batch-12-private-product-copy-checkpoint-historical-snapshot).
- Checkpoint at merge: 60/382 drafts/current approvals per role, 60 dual approvals,
  zero pending roles, 322 missing entries. Activation remains invalid at
  `overlayCount` 60 / `approvedCount` 60 / `missingIds.length` 322; active
  overlays zero, capability absent and publication disabled. Full 382/382 current
  dual approvals and separate launch authorization remain required.
- **PASS (REUSED):** validator, focused lint and build including TypeScript and
  774/774 pages, each exit 0, through exact reviewed/squash tree equality and
  unchanged application content. Recorded CI was absent (zero checks/statuses,
  combined pending), not passed CI. Evidence kinds and limitations remain
  distinct, including 7RD00 indexed text/reported 403 and 7SF00 parsed text.
  No fresh retrieval or lifecycle verification. Batch 13 is unapproved/unstarted;
  Admin Panel and Automation remain gated; completed-copy inspection remains pending.

## 2026-11-16 - PR #79: Complete Batch 11 Private Drafts and Dual Approvals (Historical Snapshot)

The dated Batch 11 55/327 checkpoint, evidence and prospective workflow below
are historical, superseded by merged Batch 12 above.

- [PR #79](https://github.com/Siemiran/Siemiran/pull/79),
  `feat: add Batch 11 Persian product copy`, merged at `2026-11-16T19:10:14Z`
  / `2026-11-16 22:40:14` Asia/Tehran as `e1755b027ebf1f869e20b2cb05e45b5e76d61350`.
  Sole parent: `0909b7bfb5960f4e1b23653ffd5f893ead734114`; reviewed head:
  `ffc46c2fadb8fa9fa3bfb4b1c849ff079509b46d`; draft:
  `e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900`. Reviewed/squash tree:
  `c7cbe90a28b947f0347c201f7f068d7ee0f9599d`. Registry +170/-0,
  verifier +264/-10; cumulative two-file scope +434/-10. Guarded squash and
  main synchronization completed; feature refs remained at the reviewed head.
- Five private `ai-assisted` entries approve only exact MLFB identity and
  analog-input module type, with identical three-segment short/long content and
  ten distinct `Siemiran` role records. Full titles, counts and operating claims
  remain outside approval. Product evidence, qualifications, recording observations
  and reused preservation/mutation results are in
  [DATABASE.md](DATABASE.md#2026-11-16---batch-11-private-product-copy-checkpoint-historical-snapshot).
- Current checkpoint: 55/382 drafts/current approvals per role, 55 dual approvals,
  zero pending roles, 327 missing entries; activation-validation `overlayCount`
  55, active overlays zero, capability absent and publication disabled. Full
  382/382 current dual approvals and separate launch authorization remain required.
  Canonical data, overrides and lifecycle omissions remain unchanged.
- **PASS (REUSED):** Batch 11 validator, focused lint and build including TypeScript,
  each exit 0, through exact reviewed/squash tree equality and unchanged application
  content. Recorded CI was absent (zero checks/statuses, combined pending), not
  passed CI. Visual inspection and direct-origin HTTP status: **NOT OBSERVED**.
  No fresh retrieval or lifecycle verification. Batch 12 is unapproved/unstarted;
  Admin Panel and Automation remain gated; completed-copy inspection remains pending.

## 2026-11-16 - PR #77: Complete Batch 10 Private Drafts and Dual Approvals (Historical Snapshot)

The dated Batch 10 50/332 checkpoint, evidence and prospective workflow below
are historical, superseded by merged Batch 11 above.

- [PR #77](https://github.com/Siemiran/Siemiran/pull/77),
  `feat: add Batch 10 Persian product copy`, merged at `2026-11-16T17:55:14Z`
  / `2026-11-16 21:25:14` Asia/Tehran as `8b88ef4eac08d7cbb8e49b315d91f5f2b49ebaa9`.
  Sole parent: `bcac20ac778fddd895c18d52d795c4eb62056b0c`; reviewed head:
  `f1ee87889d4727d8e57f5e1e5c36195665660c0e`; draft:
  `e203b34b5e19bafa85efaf76cf58fbb7721e909e`. Reviewed/squash tree:
  `651b30e994cff4afe67b86dee9e9778decce3a02`. Registry +187/-0,
  verifier +292/-10; cumulative two-file scope +479/-10. Guarded squash and
  main synchronization completed; feature refs remained at the reviewed head.
- Five private `ai-assisted` entries have ten distinct `Siemiran` approvals.
  SM327 covers fixed inputs and individually configurable channels; 7KB02 covers
  MLFB/type only; the 1KF01 SDK table authorizes no compatibility claim. Detailed
  Product scopes, reused evidence and recording-time observations are in
  [DATABASE.md](DATABASE.md#2026-11-16---batch-10-private-product-copy-checkpoint-historical-snapshot).
- Current checkpoint: 50/382 drafts/current approvals per role, 50 dual approvals,
  zero pending roles, 332 missing entries; active overlays zero, capability absent,
  publication disabled. Full 382/382 current dual approvals and separate launch
  authorization remain required. Existing data, overrides and omissions are unchanged.
- **PASS (REUSED):** Batch 10 validator, focused lint and build including TypeScript,
  each exit 0, through exact reviewed/squash tree equality. Recorded preservation
  and mutation results are reused implementation evidence. Recorded CI was absent
  (zero checks/statuses, combined pending), not passed CI. Visual inspection and
  direct-origin HTTP status: **NOT OBSERVED**. No fresh manufacturer/lifecycle
  research. Batch 11 is unapproved/unstarted; Admin Panel and Automation remain
  gated; completed-copy website inspection remains pending.

## 2026-11-14 - PR #75: Complete Batch 09 Private Drafts and Dual Approvals (Historical Snapshot)

The dated Batch 09 45/337 checkpoint, evidence and prospective workflow below
are historical, superseded by merged Batch 10 above.

- [PR #75](https://github.com/Siemiran/Siemiran/pull/75),
  `feat: add Batch 09 Persian product copy`, merged at `2026-11-14T18:38:22Z`
  / `2026-11-14 22:08:22` Asia/Tehran as `fca25e9134aae5aa9d42d9437cccefe37196eb39`.
  Sole parent: `7af11af9376a0b12146ce37615f95d056f2e9f85`; reviewed head:
  `6ab823a9588c162fd4dd505bab1a21cdf2fb9a6a`; draft:
  `cb9b8f629591d0f32f4a2ebf46da720c50f13305`. Reviewed/squash tree:
  `ee75437291dada3c677e2815dcc37ae42381c8a6`. Registry +180/-0,
  verifier +247/-13; cumulative two-file scope +427/-13. Guarded squash and
  main synchronization completed; feature refs were preserved at the reviewed head.
- Five private `ai-assisted` SM322 entries approve complete title identifiers,
  digital-output type and counts 4/4/8/8/8 only. Ten distinct `Siemiran` role
  records bind unchanged hashes; recorded machine comparison preserved the prior
  40 complete entries/metadata/hashes, and ten text/kind cases each staled both
  approvals. Product evidence, recording-time observations and Ex/Diagnostics/
  1CF00/RC qualifications are in
  [DATABASE.md](DATABASE.md#2026-11-14---batch-09-private-product-copy-checkpoint-historical-snapshot).
- Catalog: 382 Products (186 S7-1200 / 196 S7-300); 45 drafts/current approvals
  per role, 45 dual approvals, zero pending roles, 337 missing entries. Overrides
  remain 10/20/7, global allowlist empty, zero Batch 09 overrides, eleven lifecycle
  omissions and separate 185/11 provenance classification. Activation-validation
  `overlayCount` is 45; active overlays are zero, capability absent and publication
  disabled. Public FA/EN copy stays canonical English/LTR; full 382/382 current
  dual approvals and separate launch authorization remain required.
- **PASS (REUSED):** recorded Batch 09 validator, scoped lint and build including
  TypeScript, each exit 0, through exact reviewed/squash tree equality. No new
  application checks or manufacturer/lifecycle research. Recorded CI: **NOT RUN**
  (zero checks/statuses/workflows, combined pending), not passed CI. Visual
  inspection and direct-origin HTTP status: **NOT OBSERVED**. The Batch 08 1BP00
  discrepancy remains unresolved. Batch 10 is unapproved/unstarted; Admin Panel
  and Automation stay gated; completed-copy inspection remains pending.

## 2026-11-13 - PR #73: Complete Batch 08 Private Drafts and Dual Approvals (Historical Snapshot)

The dated Batch 08 40/342 checkpoint, evidence and prospective workflow below
are historical, superseded by merged Batch 09 above.

- [PR #73](https://github.com/Siemiran/Siemiran/pull/73),
  `feat: add Batch 08 Persian product copy`, merged at `2026-11-13T17:31:44Z`
  / `2026-11-13 21:01:44` Asia/Tehran as `1fc04eb68d1d1149bf05863a75a37d8c9103c47b`.
  Sole parent: `7387413e5cb6a411562c37619dded82684187384`; reviewed head:
  `65572825232a1d9d4b2b9f440b1619f2aeada275`; draft:
  `58ecfa94d0e9565fd23967196f358c0f8cb7eccc`. Reviewed/squash tree:
  `775a12a26ff6c77fc0c219094df4c0a9cbe03589`. Scope: registry +173/-0,
  verifier +229/-11, total two files +402/-11. Guarded squash and fast-forward
  synchronization completed; the feature branch remains at the reviewed head.
- Five private `ai-assisted` SM322 entries approve complete canonical titles as
  identifiers, digital-output type and counts 8/32/64/64/16. Detailed Products,
  `Siemiran` recording-time observations, reused parsed-text evidence and the
  unresolved 1BP00 sink/sourcing discrepancy are in
  [DATABASE.md](DATABASE.md#2026-11-13---batch-08-private-product-copy-checkpoint-historical-snapshot). Ten distinct role records
  bind unchanged hashes; the prior 35 complete entries/metadata/hashes were
  machine-preserved, and ten independent text/kind cases each staled both approvals.
- Catalog: 382 Products (186 S7-1200 / 196 S7-300); 40 drafts/current approvals
  per role, 40 current dual approvals, zero pending roles, 342 missing entries.
  Overrides remain 10/20/7, global allowlist empty, zero Batch 08 overrides;
  eleven lifecycle omissions and the separate 185/11 classification are unchanged.
- **PASS (REUSED)**: Batch 08 validator, scoped lint and build including TypeScript,
  each exit 0; no new application execution or manufacturer/lifecycle research.
  Visual PDF inspection: **NOT OBSERVED**. Recorded CI: **NOT RUN** (zero
  checks/statuses/workflows, combined pending). Publication disabled, capability
  absent, overlays zero; public FA/EN copy canonical English/LTR. Full 382/382
  current dual approvals and separate launch authorization remain required.
  Batch 09 is unapproved/unstarted; Admin Panel and Automation stay gated;
  dedicated completed-copy inspection remains pending.

## 2026-11-13 - PR #71: Complete Batch 07 Private Drafts and Dual Approvals (Historical Snapshot)

The dated Batch 07 counts, evidence, validation and prospective workflow below
are historical, superseded by merged Batch 08 above.

- [PR #71](https://github.com/Siemiran/Siemiran/pull/71),
  `feat: add Batch 07 Persian product copy`, squash-merged at
  `2026-11-13T16:06:26Z` / `2026-11-13 19:36:26` Tehran as
  `e93dd9229386153ee3a192a22ef3c977be3cb57d`, with sole parent
  `977d8e3aa825abcbe951858e2d5c5cd1ee7c245d`. Reviewed head
  `81b2c5dbe7fd86d609380068c6d4ec9a4626acc7` and squash share tree
  `590d66a9ea00d05954afbb69f9b0e53b6e772222`. Scope: two files,
  +788/-370 including formatting; guarded merge and main synchronization passed.
- Five private `ai-assisted` entries: `6ES7322-1FH00-0AA0`,
  `6ES7322-5GH00-0AB0`, `6ES7322-1HF01-0AA0`, `6ES7322-1HF10-0AA0`,
  `6ES7322-1HH01-0AA0`. Approval covers complete model identifiers,
  digital-output module type and counts 16/16/8/8/16 only. Reviewer `Siemiran`:
  linguistic `2026-11-13T15:45:00Z`; technical `2026-11-13T15:45:06Z`.
  All five production hashes and the previous 30 complete entries, metadata and
  hashes were preserved by recorded machine comparison.
- 382 Products (186 S7-1200 / 196 S7-300); 35 drafts/current approvals per role,
  35 current dual approvals, zero pending roles and 347 missing entries.
  Overrides remain 10 Products / 20 assignments / 7 unique strings, with zero
  new Batch 07 overrides and an empty global allowlist. Eleven lifecycle
  omissions and the recorded provenance classification remain unchanged.
- The 5GH00 qualification and other deferred technical issues remain in
  [DATABASE.md](DATABASE.md#2026-11-13---batch-07-private-product-copy-checkpoint-historical-snapshot).
  No fresh manufacturer retrieval or lifecycle verification is claimed.
- **PASS (REUSED)**: Batch 07 validator, scoped lint and build including TypeScript,
  each exit 0; no new application execution. Recorded pre-merge CI: **NOT RUN**
  (zero runs/statuses, empty combined pending). Publication is disabled,
  capability absent and overlays zero; public FA/EN copy is canonical English/LTR.
  Full 382/382 current dual approvals and separate launch authorization remain
  required. Batch 08 readiness/scope is unapproved and unstarted; Admin Panel,
  Automation and dedicated completed-copy inspection remain gated or pending.

## 2026-11-13 - PR #69: Complete Batch 06 Private Drafts and Dual Approvals (Historical Snapshot)

The dated Batch 06 counts, timestamps, validation and next-step statements below
are historical, superseded by the merged Batch 07 checkpoint above.

- [PR #69](https://github.com/Siemiran/Siemiran/pull/69),
  `feat: add Batch 06 Persian product copy`, squash-merged at
  `2026-11-13T10:42:08Z` (Tehran: `2026-11-13 14:12:08`) as
  `e1238d59fde168d86f9491546bc4686fb263ab63`, with sole parent
  `d74ee4f6d3f2c6927629a4cd82ab01662ad912bc`. Reviewed head
  `c8974245a187d81ad97be05e0034f5bdc3e57016` and squash share tree
  `7e82b98b766f9e8f6b5763a0585b541fbb44a800`. Implementation scope was
  exactly two files, +356/-11; merge verification and local main synchronization
  completed, with the feature branch preserved.
- Added five private `ai-assisted` drafts: `6ES7321-7RD00-0AB0`,
  `6ES7322-1BF01-0AA0`, `6ES7322-1BH01-0AA0`, `6ES7322-1BH10-0AA0`, and
  `6ES7322-1BL00-0AA0`. Approval covers full model identifiers,
  digital-input/output module type and channel counts 4/8/16/16/32 respectively.
  Reviewer `Siemiran` recorded separate linguistic approvals at
  `2026-11-13T10:10:19Z` and technical approvals at `2026-11-13T10:10:47Z`,
  bound to the unchanged production content hashes. Machine comparison
  preserved all previous 25 complete entries, metadata and hashes.
- Catalog remains 382 Products (186 S7-1200 / 196 S7-300). Private drafts and
  current approvals per role are 30/382; current dual approvals are 30, pending
  roles zero and missing entries 352. Overrides remain 10 Products / 20
  assignments / 7 unique strings; Batch 06 adds zero and the global allowlist
  is empty. Eleven lifecycle omissions and the 185 Siemens-official verified /
  11 explicitly unverified S7-300 provenance classification are unchanged.
- 7RD00's 24 V concerns electronic load supply; copy approval does not verify
  `inputVoltage` semantics or Ex application claims. High Speed remains part of
  the 1BH10 model identifier. Prior technical issues and evidence qualifications
  in [DATABASE.md](DATABASE.md) remain deferred. No fresh manufacturer retrieval,
  visual inspection or lifecycle verification is claimed.
- **PASS (REUSED)**: Batch 06 validator, scoped lint, build including TypeScript,
  and whitespace checks exited 0 at the approval commit. Their applicability
  was confirmed through exact reviewed/squash tree equality; these are not new
  documentation-task executions. Focused integrity and guarded merge passed.
  Recorded pre-merge CI had zero check runs/status contexts and combined pending:
  **NOT RUN**, not passed CI.
- Publication remains disabled, activation capability absent and overlays zero;
  public FA/EN Product copy stays canonical English/LTR. The 382/382 current
  dual-approval gate and separate launch authorization remain mandatory.
  Batch 07 readiness/scope is unapproved and unstarted; dedicated inspection
  of completed Persian copy remains pending. Admin Panel and Automation stay gated.

## 2026-10-02 - PR #67: Complete Batch 05 Private Drafts and Dual Approvals (Historical Snapshot)

The dated counts, validation and prospective workflow below describe the former
Batch 05 checkpoint, superseded by merged Batch 06 above.

### Changed

- [PR #67](https://github.com/Siemiran/Siemiran/pull/67),
  `feat: add Batch 05 Persian product copy`, squash-merged at
  `2026-10-02T09:46:57Z` (Tehran: `2026-10-02 13:16:57`) as
  `04a302c9b587954131289e8624a1f90344b9ffdd`. Its sole parent is
  `3becc93356a3e46780f7f36f947b184c234cc376`; reviewed feature head
  `a3270bb3ef856cff15d54679a65073d5b676f0d2` and squash share exact tree
  `199d0286dbb0b80123c4f4b51a7d5b1c9ddaf9ce`. PR creation, merge, and local
  main synchronization are complete; the feature branch remains at that head.
- Added five private, ai-assisted Persian S7-300 SM321 entries:
  `6ES7321-7BH01-0AB0`, `6ES7321-7EH00-0AB0`, `6ES7321-7TH00-0AB0`,
  `6ES7321-1BH50-0AA0`, and `6ES7321-7BH00-0AB0`. Approved copy uses each
  complete canonical title as an identifier, digital-input module type, and
  sixteen inputs. All prior twenty entries, metadata, and approval hashes
  remain unchanged; Batch 05 adds zero overrides.
- Each Product has separate linguistic and technical approval records bound
  to its unchanged production content hash. Reviewer: `Siemiran`; linguistic
  timestamp: `2026-10-01T17:45:15Z`; technical timestamp:
  `2026-10-01T17:45:26Z`.
- The implementation changes only the copy registry and verification harness:
  two files, 602 insertions and 9 deletions. Documentation reconciliation is
  on the new, unmerged `docs/reconcile-fifth-persian-product-copy-batch`
  branch and awaits independent review, separately authorized push/PR,
  guarded merge, and synchronization.

### Verified and Deferred

- NEW documentation-task validation on 2026-10-02: from `apps/web`,
  `npm.cmd run validate:product-copy` passed once with exit 0, confirming the
  current counts, exact eleven omissions, zero overlays, disabled publication,
  and all 764 canonical public FA/EN resolutions.
- Recorded Batch 05 validator, lint, and build exited 0; the build generated
  774/774 pages with TypeScript checked within the build. Independent
  linguistic, technical, and approval-integrity reviews passed. Recorded
  text/kind mutations staled both approvals for each of the five Products.
  Lint/build/TypeScript evidence is reused through exact reviewed/squash tree
  equality and unchanged application, dependency, and build configuration;
  those checks are not fresh documentation-task executions.
- Parsed cache-PDF text was reviewed successfully; visual verification was
  unavailable. Historical HTTP 403 observations remain distinct from the
  later 7BH01 support-hosted Internal Error without an exposed HTTP status.
  No fresh manufacturer retrieval or lifecycle verification is claimed.
- 7TH00 `inputVoltage` semantics remain unresolved and unverified; its complete
  title is an identifier and approval adds no standalone voltage assertion.
  7BH01 HF operation remains conditional. 7BH00's CPU410 source-link
  reconciliation remains a separate data task; its copy evidence uses the
  exact PCS 7 row, distinct from 7BH01.
- Recorded pre-merge GitHub reads found zero required approvals/checks, no merge
  queue, and no blocking review feedback. Zero check runs/status contexts with
  combined status pending represented absent CI, not passed CI.

### Current State

- Catalog: 382 canonical Products, S7-1200 186 and S7-300 196. Private drafts,
  current linguistic approvals, and current technical approvals: 25/382 each;
  current dual approvals: 25; pending roles: zero; missing copy entries: 357.
- Overrides remain 10 Products / 20 assignments / 7 unique strings; the global
  allowlist is empty and Batches 03-05 add zero new overrides. Exactly eleven
  lifecycle omissions and S7-300 provenance classification of 185
  Siemens-official verified / 11 explicitly unverified remain unchanged and
  separate from copy coverage. The 1CH00 chronology and PR #60 correction are
  preserved; independently verified PR #64 resolved the representation blocker,
  while 1FF10's factual current lifecycle remains UNKNOWN.
- Active overlays remain zero, activation capability is absent, publication
  is disabled, and all 764 public FA/EN resolutions retain canonical
  English/LTR Product copy. Activation requires 382/382 current dual approvals
  and separate launch authorization. Batch 06 scope/readiness remains
  unapproved and unstarted; maintainer website inspection and the existing
  preview constraints remain pending.

## 2026-10-01 - Reconcile Batch 04 Documentation and Session Handoff (Historical Snapshot)

The counts and pending workflow below describe that dated checkpoint. Its
unstarted Batch 05 state is superseded by PR #67 and the current checkpoint above.

- Reconciled current summaries to implementation baseline
  `84d4fe14e82e7a922509a5ca8899cd50f1d3167d`: 20/382 private drafts and
  approvals per role, 20 current dual approvals, and 362 missing Persian-copy
  entries. Lifecycle omissions remain a separate count of eleven.
- Marked provisional 1FF10 phase-out, pending PR #64 verification, and blocked
  Batch 04 drafting language historical and superseded. The factual current
  1FF10 lifecycle remains UNKNOWN; copy approval does not verify it.
- Added [SESSION_HANDOFF.md](SESSION_HANDOFF.md) for prompt-by-prompt continuity,
  evidence and validation applicability, outstanding work, and resume checks.
  This local documentation branch still requires independent review, separately
  authorized push/PR, guarded squash merge, and local synchronization.
- NEW: Product-copy validation passed, exit 0. REUSED: PR #65's recorded
  successful lint/build/TypeScript on unchanged application, dependency, and
  build-configuration content; reviewed build generated 774/774 pages. Numeric
  exit codes for those reused checks are not retained in the PR record.

## 2026-09-28 - PR #65: Complete Batch 04 Private Drafts and Dual Approvals (Historical Snapshot)

The 20/382 coverage and unstarted Batch 05 wording below are historical,
superseded by PR #67's completed private Batch 05.

### Changed

- [PR #65](https://github.com/Siemiran/Siemiran/pull/65),
  `feat: add Batch 04 Persian product copy`, squash-merged at
  `2026-09-28T18:03:45Z` as `84d4fe14e82e7a922509a5ca8899cd50f1d3167d`.
  Its sole parent is `00af171572c427dba986340e7efd36f8ca0ad1d7`; reviewed head
  `2eefce5487fb08872ed6a92f94e3b13d12659fa6` and squash share tree
  `e567b87b9e7bb9274bab69fec9f3ed98e68964ad`.
- Added exactly five private Persian SM321 drafts and current hash-bound
  linguistic/technical approvals: `6ES7321-1CH00-0AA0`, `6ES7321-1EL00-0AA0`,
  `6ES7321-1FF01-0AA0`, `6ES7321-1FF10-0AA0`, and `6ES7321-1FH00-0AA0`.
  Batches 01-03 remain unchanged and Batch 04 added zero overrides.

### Verified

- Review used indexed exact-product Siemens text and available product HTML;
  direct PDF requests returned HTTP 403. No fresh direct PDF access is claimed.
  1CH00 has no separate voltage sentence; its canonical title is intact. 1FF10's
  factual current lifecycle remains UNKNOWN and was neither claimed nor approved.
- PR #65 records successful independent Product-copy, hash/history/stale-approval,
  lint, build, TypeScript, and whitespace checks; the build generated 774/774 pages.
- PR #64's maintainer-approved uncertainty handling passed independent verification
  and resolved the representation blocker before Batch 04; it did not establish
  1FF10's current lifecycle.

### State

- Drafts, linguistic approvals, and technical approvals: 20/382 each; current
  dual approvals: 20; missing Persian-copy coverage: 362.
- Overrides: 10 Products / 20 assignments / 7 unique strings; global allowlist:
  empty. Catalog: 382, with S7-1200 186/186 and S7-300 196/196.
- Exactly eleven canonical lifecycle omissions; S7-300 provenance: 185
  Siemens-official verified / 11 explicitly unverified.
- Active overlays: 0/382; capability: absent; publication: disabled; public
  FA/EN Product copy: canonical English/LTR. Activation requires the complete
  382/382 current dual-approval gate and separate authorization.
- Batch 05 has not started and no scope is approved. The maintainer's website
  inspection after Persian Product-copy completion remains pending; a later
  preview task must define how completed copy is displayed. Private drafts
  authorize neither activation nor publication.

## 2026-09-27 - Record SM321 1FF10 Lifecycle as Unverified (Historical Snapshot)

[PR #64](https://github.com/Siemiran/Siemiran/pull/64) merged at
`2026-09-27T18:29:17Z` as `00af171572c427dba986340e7efd36f8ca0ad1d7`.
Its uncertainty handling passed independent verification. The awaiting-review
and unstarted Batch 04 wording below is historical, superseded by that verification
and PR #65's completed private Batch 04.

### Changed

- The maintainer approved recording `6ES7321-1FF10-0AA0` source lifecycle as
  `unverified` instead of `phase-out`. Previously recorded historical
  exact-product Siemens Mall phase-out evidence remains documented; the current
  exact-product lifecycle and individual transition date remain unresolved.
- The same canonical Product now omits `lifecycle` through the established
  omission behavior. Its public legacy label and badge disappear in FA and EN;
  comparison uses its existing missing-value display. No public `unverified`
  label is introduced. The supported 1CH00 `spare-part` correction is retained.

### State

- S7-300 lifecycle provenance is 185 Siemens-official verified / 11 explicit
  unverified. Product coverage remains S7-300 196/196, S7-1200 186/186, and
  global 382; exactly eleven Products omit public lifecycle.
- Private copy drafts and each approval role remain 15/382; current dual
  approvals remain 15 and missing Persian-copy coverage remains 367.
  Technical-token overrides remain 10 Products / 20 assignments / 7 unique
  strings, with an empty global allowlist.
- Active overlays remain 0/382, activation capability is absent, publication
  remains disabled, and FA/EN Product descriptions remain canonical English/LTR.
  The full 382/382 dual-approval activation gate remains unchanged.
- Batch 04 drafting awaits independent verification of this implementation and
  separate drafting authorization; it has not begun. The maintainer website
  inspection remains pending after Persian Product-copy completion.

## 2026-09-25 - PR #61: Complete Batch 03 Private Drafts and Dual Approvals (Historical Snapshot)

### Changed

- PR #61, `feat: add Batch 03 Persian product copy`, squash-merged at
  `2026-09-25T08:01:51Z` as
  `b7debb1d9c6b25a787f1cb534247bfba63d001c3`.
- Batch 03 adds private Persian drafts and hash-bound linguistic and technical
  approvals for exactly five S7-300 SM321 digital-input Products:
  `6ES7321-1BH02-0AA0`, `6ES7321-1BH10-0AA0`, `6ES7321-1BL00-0AA0`,
  `6ES7321-1BP00-0AA0`, and `6ES7321-1CH20-0AA0`.
- PR #60's preceding squash commit
  `ac99ce8579d3753a2d4f4aeb6bd22b4fd7f4e514` corrected the canonical
  1BH10 specifications: unsupported diagnostics and interrupt claims were
  removed, and the disputed delay was omitted because official evidence
  conflicted. No replacement delay value was verified.
- Batch 01-02 content and approvals remain unchanged. Batch 03 adds no
  technical-token overrides.

### Verified

- Review used indexed content from exact-product official Siemens datasheets;
  direct PDF requests returned HTTP 403, as recorded in the approval notes.
- The corrected 1BH10 draft makes no delay, diagnostics, or interrupt claim.
- Private drafts, linguistic approvals, and technical approvals are each
  15/382, with 15 current dual approvals and 367 Products still missing
  coverage.
- Technical-token overrides remain at 10 Products, 20 assignments, and 7
  unique strings; the global allowlist remains empty.
- The independent audit passed Product-copy validation, lint, and the
  production build with 774/774 static pages.

### State

- Active overlays remain 0/382; no activation capability exists and
  publication remains disabled.
- Public FA and EN Product prose remains canonical English/LTR.
- Activation and publication remain blocked until all 382/382 Products have
  current dual approvals; partial activation is prohibited.

## 2026-09-23 - PR #58: Complete Batch 02 Private Drafts and Dual Approvals (Historical Snapshot)

### Changed

- PR #58, `feat: add Batch 02 Persian product copy`, squash-merged at
  `2026-09-23T19:42:52Z` as
  `e1f844f11e6a29ec14dbe66e1531de37d6700342`.
- Batch 02 adds private Persian Product copy for exactly five SIMATIC S7-300
  fail-safe CPUs, their independently reviewed Product-specific technical-token
  mappings, and current linguistic and technical approvals.
- Batch 01 remains unchanged and is retained as historical state. Canonical
  Product/source/database/adapter data and public Product-copy behavior remain
  unchanged.

### Verified

- At that snapshot, private drafts, linguistic approvals, and technical
  approvals were each 10/382, with ten dual approvals and 372 Products still
  missing coverage.
- Technical-token overrides covered 10 Products, 20 assignments, and 7 unique
  strings; the global allowlist was empty.
- Product-copy validation passed with activation invalid and no activation
  capability issued.

### State

- Active overlays remained 0/382 and publication remained disabled.
- Public FA and EN Product prose remained canonical English/LTR; no Persian
  Product copy was publicly active.
- Activation and publication remained blocked by the complete 382/382 gate;
  Batch 02 approval did not permit partial activation.

## 2026-09-22 - PRs #54-#56: Complete Batch 01 Private Drafts and Dual Approvals (Historical Snapshot)

### Changed

- PR #54 merged the Product-specific technical-token policy as
  `c690216efc9895866f42586d3686b736da111155`.
- PR #55 merged the first five private Persian Product-copy drafts as
  `25c63e4f7926c782fa9015521734798a9b6f91c1`.
- PR #56 merged their exact linguistic and technical approvals as
  `2d7305e28b183c3f1bde0f6b773fc29ebc619eec`.
- Canonical Product/source/database/adapter data and public Product-copy output
  remain unchanged.

### Verified

- At this historical snapshot, the `main` baseline was
  `2d7305e28b183c3f1bde0f6b773fc29ebc619eec`.
- Private drafts, linguistic approvals, and technical approvals were each
  5/382, with five dual approvals bound to exact production content
  hashes and 377 Products not yet drafted or approved.
- Product-copy validation passes with activation invalid and no activation
  capability issued.

### State

- Active overlays remained 0/382 and publication remained disabled.
- Public FA and EN Product prose remained canonical English/LTR; no Persian
  Product copy is publicly active.
- Batch 01 approval does not authorize publication, and partial activation
  remains prohibited by the complete 382/382 gate.
- The next implementation phase was another controlled private drafting batch,
  not activation, bilingual SEO, hreflang, or sitemap work.

## 2026-09-17 - Tasks BO-BW: Integrate Product-copy Consumers

### Changed

- Added a public DTO boundary backed by the trusted central Product-copy
  resolver; trusted full Product snapshots remain server-only.
- Migrated Product listing, cards and meta, featured Products, related Products,
  Product detail header/body, and search to the resolver/presentation boundary.
- Resolved metadata, OpenGraph, Twitter, and Product JSON-LD through the same
  trusted boundary.
- Changed comparison persistence to validated Product IDs only under
  `siemiran:product-comparison`, with safe migration of legacy stored Product
  objects.
- Limited the inquiry client boundary to Product `id`, `title`, and
  `partNumber`.
- Added fail-closed renderer and storage handling while preserving canonical
  technical-segment LTR/English bidi isolation.

### Verified

- PR #52 squash-merged the Task BO consumer-integration implementation into
  `main` as `454b2e2e79a04cc95fff9141c8a1f66b2bf88f65`.
- Task BW then performed read-only post-merge verification of that exact `main`
  SHA and returned **PASS**; it authored no source, Product, application, or
  documentation change.
- Product-copy validation, ESLint, TypeScript no-emit, and the production build
  passed; static generation completed 774/774.
- Product-detail generation covers 382 FA paths and 382 EN paths with a zero
  slug-set difference.
- Client privacy/security scans found no private review, evidence, hash,
  registry, capability, or publication state reachability.
- Catalog invariants remain 382 Products, S7-300 196/196, S7-1200 186/186, and
  exactly the established ten lifecycle omissions.
- Final verification found a clean repository state.

### State

- The registry is 0/382 and publication is disabled.
- No Persian Product copy has been drafted or activated.
- Canonical Product/source/database/adapter data is unchanged.
- FA and EN Product prose remains canonical English/LTR while publication is
  disabled; Persian UI localization remains active independently.
- The next controlled drafting and linguistic/technical review phase has not
  started, and no partial public activation is permitted.

## 2026-09-11 - Tasks BK-BL: Add and Verify Inactive Persian Product-copy Infrastructure

### Changed

- Added the typed Product-copy model under
  `apps/web/src/features/products/copy/`, with explicit `text` and `technical`
  segments and separate linguistic and technical review records.
- Added server-only registry, validation, technical-token-policy, publication,
  locale-resolution, and rendering boundaries, plus separate deterministic
  serialization helpers.
- Added deterministic content hashing, immutable validated publication
  snapshots, runtime-authenticated activation capabilities and resolved-copy
  objects, and an exact 382/382 atomic activation gate.
- Added fail-closed enforcement for Product identity and coverage, review
  currency, malformed content, timestamps, Unicode normalization, brand usage,
  technical tokens, bidi safety, and the established lifecycle omissions.
- Added the `validate:product-copy` command and its verification harness.
- Committed the registry empty and the publication state disabled.

### Verified

- Task BL returned **PASS** against PR #50's squash commit
  `c37272e4da8e7a7f509b917eacff833fea6b58b9`.
- The Product-copy validation harness, ESLint, TypeScript no-emit, and the
  production build passed.
- Static generation completed 774/774, including 382 Persian and 382 English
  Product-detail paths.
- The registry is 0/382 and publication is disabled.
- The exact established set of ten lifecycle omissions remains enforced.
- Fail-closed mutation, forged-capability, forged-resolved-copy, malformed-input,
  timestamp, normalization, brand, token, lifecycle, and coverage checks passed.
- The supported production smoke contract passed.

### State

- No Persian Product copy was authored, and no Product-copy consumer was wired.
- No canonical Product or Siemens source data changed.
- No publication or bilingual SEO activation occurred; English remains
  `noindex, follow`, and hreflang/localized sitemap work remains deferred.
- Explicit binding to `127.0.0.1` has a framework/runtime-specific
  rewrite-origin caveat for unprefixed default-locale routes.
- No routing workaround or dependency downgrade was adopted because a supported
  production invocation passes.

## 2026-09-10 - Tasks BG-BH: Add and Verify FA/EN Routing Foundation

### Changed

- Added `next-intl` 4.13.4 and moved application pages into the locale route
  tree.
- Added locale-aware navigation and proxy integration with Persian as the
  unprefixed default and English under `/en`.
- Added a one-click language switcher that preserves equivalent routes, Product
  slugs, and query parameters.
- Added matching Persian and English UI catalogs with 123 messages per locale.
- Added locale-specific RTL/LTR document handling, technical-token bidi
  isolation, and localized inquiry presentation.
- Added locale-aware Product canonical URLs, metadata, OpenGraph URLs, Product
  schema URLs, and Breadcrumb schema URLs.
- Applied the final `dir="auto"` correction to localized comparison values and
  the three Product-description presentation locations.

### Verified

- Task BH returned **PASS** against merged `main` at
  `7118bf35f4935b732413e6d1709c807e7c0f34f8`.
- ESLint, TypeScript no-emit, and the production build passed.
- Static generation completed 774/774, including 382 Persian and 382 English
  Product-detail routes with identical slug sets.
- FA/EN catalog keys, structure, placeholders, and ICU forms match; both
  catalogs contain 123 non-empty messages.
- Direct inquiry API validation and Product-count, uniqueness, source-data, and
  lifecycle-omission invariants passed.
- Post-verification Git status was clean.

### State

- The Persian/English routing and UI foundation is complete.
- The project/site names remain `زیمیران` in Persian and `SIEMIRAN` in English.
- Full Persian Product-copy localization is not complete.
- English `noindex, follow` remains temporary.
- Reciprocal hreflang and localized sitemap coverage remain deferred.
- Tasks BG-BH changed no canonical Product/source data, lifecycle evidence, or
  documentation.
- Subsequent work requires separate authorization.

## 2026-09-08 - Task BD: Formally Close Siemens S7-300

### Verified

- Task BD independently verified `main` at
  `c3378ebdc2a4858b468a99ee49282fea95aeab89` and returned **PASS**.
- S7-300 inventory and Product coverage are 196/196, S7-1200 is 186/186,
  global Product is 382, and FM is 31/31. All six S7-300 source groups are
  connected with one-to-one Product mapping and 0 duplicate Product IDs,
  slugs, or part numbers.
- Lifecycle provenance is 186 Siemens-official verified, 10 explicit
  unverified, 0 noncompliant, and 0 unknown. All ten unverified records remain
  exposed as Products with public lifecycle intentionally omitted.
- All 196 source URLs are Siemens-controlled and 0 are non-Siemens. ESLint,
  TypeScript, production build, 382 Product detail paths, 389/389 static
  generation, uniqueness checks, documentation reconciliation, and clean-tree
  validation passed.

### State

- Siemens S7-300 is formally closed under the current Siemens-only provenance
  policy. Lifecycle provenance debt remains exactly 10 explicit known gaps;
  closure does not mean all 196 lifecycle values are verified.
- Task BD was read-only. No source, Product, adapter, UI, dependency, or route
  change occurred.
- The next phase has not started or been selected. Localization and new
  Siemens-series work remain unstarted pending an explicit owner/management
  decision.

## 2026-09-07 - Task BC: Remediate S7-300 Lifecycle Provenance

### Changed

- Applied the Task BB **PASS WITH REMEDIATION REQUIRED** result to four
  historical secondary-evidence claims: IM `6ES7365-0BA81-0AA0` and
  `6ES7178-4BH00-0AE0`, plus CP `6GK7343-1FX00-0XE0` and
  `6FL4343-1CX10-0XE0` now use source lifecycle `unverified` instead of
  `discontinued`.
- Preserved all four Products and their Siemens identity/specification sources.
  Their public Product lifecycle property is omitted by the unchanged generic
  mapper; no customer-facing lifecycle is inferred.
- Reconciled current-state documentation while preserving dated historical
  task records. The Siemens-only policy remains intact and no third-party
  evidence is used for current claims.

### State

- S7-300 remains 196/196, S7-1200 remains 186/186, global Product remains 382,
  and FM remains 31/31.
- Lifecycle provenance is 186 Siemens-official verified, 10 explicit
  unverified, 0 noncompliant, and 0 unknown. Lifecycle provenance debt is 10
  explicit known gaps; not all lifecycle values are Siemens-verified.
- S7-300 is not formally closed. Task BD final read-only closure verification
  remains next; localization and new Siemens-series work have not started.

## 2026-09-07 - Task BA: Model Unverified Siemens Lifecycle

### Changed

- Added explicit Siemens source lifecycle state `unverified` and validator
  support without changing the public Product lifecycle type.
- Updated the generic Siemens mapper so `unverified` source records omit
  `Product.lifecycle`; existing active, phase-out, spare-part, and discontinued
  mappings remain unchanged.
- Replaced the provisional lifecycle values on exactly six FM records with
  `unverified`: `6AG1350-1AH03-2AE0`, `6AT1735-0AA01-0AA0`,
  `6ES7356-4BN00-0AE0`, `6ES7356-4BM00-0AE0`, `6ES7357-4AH03-0AE0`, and
  `7MH4421-1AA01`.
- Removed the obsolete six-entry FM exposure gate and mapped all 31 verified
  FM identities directly into Product. Source URLs remain unchanged Siemens
  identity/specification evidence.

### State

- Task AZ exhausted reasonable Siemens-only lifecycle recovery and resolved
  0/6 exact lifecycle debts. Third-party lifecycle sourcing remains rejected;
  third-party evidence is 0.
- FM is 31/31 exposed, Product increases 376 to 382, S7-300 Product coverage
  increases 190/196 to 196/196, and S7-1200 remains 186/186.
- S7-300 lifecycle provenance is not fully verified. Lifecycle provenance debt
  remains exactly 6.
- The next separate task is the strict S7-300 closure/provenance audit. It has
  not started; neither have the deferred IM/CP audit, localization, or a new
  Siemens series.

## 2026-09-04 - Task AY: FM354 AH02 Inventory Correction (Historical Snapshot)

The project owner approved removal of unsupported FM354 AH02
`6ES7354-1AH02-0AE0` (ID
`siemens-s7-300-fm354-servo-positioning-1ah02-0ae0`) from the FM source and
exposure gate. Prior Siemens-only verification did not establish this exact
identity. No new external research or third-party evidence was used. Valid
FM354 AH01 `6ES7354-1AH01-0AE0` remains unchanged; no replacement or
placeholder was fabricated.

- FM source: 32 to 31; blocked: 7 to 6; exposed: 25 to 25 (now 25/31).
- Product collection: 376 to 376; S7-300: 190/197 to 190/196.
- Current S7-300 total: 196; connected: 190; remaining: 6; not complete.
- S7-1200 remains 186/186.
- Identity debt: 1 to 0; lifecycle debt: 7 to 6.
- Lifecycle values for all six remaining gated records are unchanged.

The current exposure gate contains exactly:

- `6AG1350-1AH03-2AE0`
- `6AT1735-0AA01-0AA0`
- `6ES7356-4BN00-0AE0`
- `6ES7356-4BM00-0AE0`
- `6ES7357-4AH03-0AE0`
- `7MH4421-1AA01`

Next work remains **S7-300 FINAL 6 FM LIFECYCLE COMPLETION -
SIEMENS-OFFICIAL-ONLY**, after this correction is merged. Strict S7-300 closure
audit has NOT started; closure requires 196/196. IM/CP audit, localization,
and new Siemens series work have not started.

This was the authoritative Task AY inventory snapshot. Earlier task entries below
preserve their historical counts and AH02 references; those references describe
the inventory before this approved deletion, not a valid current record.

## 2026-09-04 — S7-300 Final FM Exact Identity Closure

### Changed

- Corrected SIWAREX A from unsupported repository MLFB `7MH4904-2AA01` to exact
  Siemens MLFB `7MH4421-1AA01`, corrected its internal ID to
  `siemens-s7-300-siwarex-a-4421-1aa01`, and replaced its source with the exact
  Siemens device manual.
- Replaced the SIWAREX A exposure-gate key without exposing the record; no
  explicit Siemens lifecycle statement was recovered, so provisional
  `discontinued` remains.
- Classified FM354 `6ES7354-1AH02-0AE0` as IDENTITY-NOT-ESTABLISHED and a
  DELETE/INVENTORY-CORRECTION CANDIDATE. Siemens revision material establishes
  AH00 followed by AH01 but not AH02; management review is required before any
  denominator change.

### State

- Identity debt falls from two records to one. FM remains 25/32 exposed and 7
  blocked; Product remains 376; S7-300 remains 190/197 with denominator status
  PENDING-IDENTITY-REVIEW; S7-1200 remains 186/186.
- No closure audit, IM/CP audit, localization, or new Siemens series work was
  started.

## 2026-09-04 — S7-300 Final Seven FM Identity Correction

### Changed

- Corrected the FM356-4 8 MB record to exact Siemens MLFB
  `6ES7356-4BN00-0AE0` and internal ID
  `siemens-m7-300-fm356-4-4bn00-0ae0`.
- Replaced the malformed MLFB in the exposure gate without removing the gate.
  The Siemens FM356 manual explicitly maps `4BM00` to 4 MB and `4BN00` to 8 MB.
- Recorded FM354 `6ES7354-1AH02-0AE0` and SIWAREX A `7MH4904-2AA01` as exact
  identity debt pending management review.

### State

- Task AV resolved 0/7 lifecycle debts. Task AW found no explicit Siemens
  lifecycle state for corrected `4BN00`, so provisional `discontinued` remains.
- FM remains 25/32 exposed and 7 blocked; Product remains 376; S7-300 remains
  190/197; S7-1200 remains 186/186.
- Remaining FM identity/lifecycle completion continues before the S7-300
  closure audit. IM/CP audit, localization, and another Siemens series remain
  unstarted.

## 2026-09-04 — S7-300 Final Eight FM Partial Closure

### Changed

- Upgraded FM354 `6ES7354-1AH01-0AE0` to its exact Siemens Industry Mall
  source. The page states PM410 "Product cancellation" effective 2017-03-01,
  confirming the existing `spare-part` lifecycle.
- Removed that exact MLFB from the exposure gate. The other seven targets stay
  blocked because exact Siemens lifecycle evidence remains unresolved.

### State

- Resolved 1/8; FM is 25/32 exposed and 7 blocked.
- Source lifecycle remains 0 active, 14 phase-out, 7 spare-part, and 11
  discontinued; exposed Products map to 0 active, 20 legacy, and 5
  discontinued.
- Product is 376, S7-300 remains incomplete at 190/197, and S7-1200 remains
  186/186. Seven FM lifecycle records remain gated, and no third-party evidence
  was used. Next work continues Siemens-official-only lifecycle resolution for
  those same seven records. The strict S7-300 closure audit is deferred until
  all seven are exposed and S7-300 reaches 197/197.

## 2026-09-04 — S7-300 Function Module Verified-Subset Integration

### Added

- Added one explicit Siemens-official lifecycle exposure gate containing the
  eight unresolved Function Module MLFBs.
- Connected the remaining 24 Function Modules through the existing explicit FM
  adapter. Blocked source records remain in the dataset but are not Products.

### State

- FM353 `6ES7353-1AH01-0AE0` is Siemens-official PM410 from 2017-03-01,
  and FM352-5 AH11 `6ES7352-5AH11-0AE0` is Siemens-official PM400 from
  2023-10-01; both remain exposed. FM354 AH01 `6ES7354-1AH01-0AE0` has
  official identity evidence but insufficient official lifecycle evidence and
  is withheld.
- FM is SOURCE RECORDS 32/32, FUNCTIONALLY NORMALIZED, TAXONOMY-VALID 32/32,
  ADAPTER-READY 32/32, PRODUCT-EXPOSED 24/32, and SIEMENS-OFFICIAL
  LIFECYCLE-DEBT 8.
- Exposed Product lifecycle is 0 active, 19 legacy, and 5 discontinued.
- Product increases from 351 to 375 and S7-300 from 165/197 to 189/197;
  S7-1200 remains 186/186. S7-300 is not complete.
- Third-party lifecycle research is prohibited. Only future official Siemens
  evidence may remove an MLFB from the exposure gate. The locked post-S7-300
  decision remains pending.

## 2026-09-04 — S7-300 Function Module Pipeline Preparation

### Added

- Added the verified S7-300 Function Module taxonomy with 13 functional
  variants covering all 32 source records.
- Added the explicit Function Module Product adapter using the generic Siemens
  mapper and a zero-safe, field-by-field specification normalizer.

### Changed

- Normalized exactly three SIPLUS environmental variant leaks: two
  `counter-siplus` records to `counter`, and one
  `weighing-electronics-siplus` record to `weighing-electronics`.
- Variant vocabulary is reduced from 15 source IDs to 13 functional IDs. All
  32 records are taxonomy-valid and map successfully through the adapter.

### State

- Task AR exhausted the bounded seven-record lifecycle research without safe
  source corrections. Repeating that research is stopped; the seven records
  remain explicit Product-exposure debt but no longer block preparation.
- FM is IDENTITY-VALID, PLACEMENT-VALID, SOURCE-VALID, FUNCTIONALLY NORMALIZED,
  TAXONOMY-VALID 32/32, ADAPTER-READY, LIFECYCLE-DEBT 7, and DISCONNECTED 0/32.
- Current mapped projection is 0 active, 21 legacy, and 11 discontinued.
  Product remains 351, S7-300 165/197, and S7-1200 186/186.

## 2026-09-04 — S7-300 FM Targeted Identity/Lifecycle Closure

### Corrected

- Targeted only the 11 remaining Function Module blockers; no full FM re-audit.
- Corrected SIPLUS FM 350-1 from the unsupported `6AG1350-1AH03-4AE0`
  identity to Siemens-documented `6AG1350-1AH03-2AE0`, including its internal
  ID and canonical Siemens ST 70 source.
- Corrected FM 353 and FM 354 AH01 from discontinued to PM410 spare-part,
  SIWAREX CS from phase-out to PM410 spare-part, and FM 352-5 AH11 from stale
  discontinued to PM400 phase-out. SIWAREX CS now uses its exact Siemens Mall
  lifecycle page.

### State

- FM lifecycle is now 0 active, 14 phase-out, 7 spare-part, and 11
  discontinued. Identity, placement, and source blockers are zero; seven exact
  lifecycle blockers remain.
- The three SIPLUS variants remain unchanged. Taxonomy and adapter remain
  absent, FM remains disconnected 0/32, Product remains 351, S7-300 remains
  165/197, and S7-1200 remains 186/186.
- The next task targets only the remaining seven MLFB lifecycles. The locked
  post-S7-300 closure audit and management decision remain required.

## 2026-09-04 — Siemens S7-300 Function Module Data Reconciliation

### Corrected

- Corrected FM 355 S `6ES7355-1VH10-0AE0` from active to phase-out using exact
  Siemens PM400 lifecycle evidence.
- Replaced the mismatched FM 355-2 S source and the non-Siemens CM35 source with
  exact official Siemens manuals.
- Corrected the one-channel SIWAREX CS internal ID to
  `siemens-s7-300-siwarex-cs-4910-0aa01` without changing its MLFB or data.

### State

- Task AO audited all 32 FM records. SM 338 POS and CM35 retain their locked
  Function Module placement. Lifecycle changes from 1 active / 13 phase-out /
  4 spare-part / 14 discontinued to 0 / 14 / 4 / 14.
- Eleven exact lifecycle blockers and SIPLUS FM 350-1 exact-product provenance
  remain unresolved. Its `counter-siplus` variant and the other two SIPLUS
  variants remain unchanged pending the later 13-variant taxonomy task.
- No taxonomy, adapter, or Product exposure was added. FM remains 0/32, Product
  remains 351, S7-300 remains 165/197, and S7-1200 remains 186/186.
- The next gate targets only unresolved exact MLFBs. The post-S7-300 closure
  audit and locked management decision remain required.

## 2026-09-03 — Siemens S7-300 Communication Processor Product Integration

### Completed

- Connected all 43 verified S7-300 Communication Processor records through the
  existing dedicated adapter without changing source, taxonomy, adapter, or
  generic Siemens infrastructure.
- CP is SOURCE/LIFECYCLE VERIFIED, FUNCTIONALLY NORMALIZED, TAXONOMY-VALID
  43/43, ADAPTER-READY, and CONNECTED 43/43. Mapped Product lifecycle is 0
  active, 19 legacy, and 24 discontinued.
- Product collection increased from 308 to 351 and S7-300 advanced from 122/197
  to 165/197. S7-1200 remains 186/186.
- Function Module is the only remaining disconnected S7-300 dataset, with 32
  records. Function Module readiness, source, taxonomy, and adapter work is the
  next gate; S7-300 is not yet complete.
- The post-S7-300 decision gate remains locked: after Function Module integration
  and strict S7-300 closure audit, stop before another Siemens series and
  evaluate additional Siemens data versus Persian-first bilingual completion.

## 2026-09-03 — Siemens S7-300 Communication Processor Pipeline Preparation

### Completed

- Normalized four SIPLUS Communication Processor records to their functional
  base variants, reducing the source vocabulary from 20 variants to 16 without
  changing identity, lifecycle, sources, descriptions, or specifications.
- Added verified S7-300 Communication Processor taxonomy covering all 43 records
  and a dedicated explicit specification adapter using the generic Siemens
  Product mapper. Taxonomy validation and adapter mapping are 43/43.
- Final variants are rs232 3, 20ma-tty 3, rs422-485 3, profibus-dp 4,
  profibus-dp-fo 1, profibus-fms 2, as-interface 4, as-interface-plus 2,
  industrial-ethernet 7, industrial-ethernet-lean 3,
  industrial-ethernet-advanced 4, industrial-ethernet-iso 1,
  industrial-ethernet-it 3, industrial-ethernet-erpc 1, profinet 1, bacnet 1.
- Future Product lifecycle is 0 active, 19 legacy, and 24 discontinued. CP is
  SOURCE/LIFECYCLE VERIFIED, FUNCTIONALLY NORMALIZED, TAXONOMY-VALID 43/43,
  ADAPTER-READY, and DISCONNECTED 0/43.
- Product total remains 308, S7-300 remains 122/197, and S7-1200 remains 186/186.
  Controlled 43-record CP Product integration is next; that future task would
  produce 351 Products and S7-300 165/197, leaving Function Module 32. The
  post-S7-300 decision gate remains preserved.

## 2026-09-03 — Siemens S7-300 Communication Processor Final Lifecycle Closure

### Completed

- Closed the final ERPC `6GK7343-1FX00-0XE0` and BACnet
  `6FL4343-1CX10-0XE0` lifecycle debts without changing their verified
  `discontinued` values. Direct Siemens PLM pages were not accessible.
- Reconciled ERPC using official Siemens catalog and ProductCERT identity,
  explicit Siemens-derived PM500 evidence, and independent manufacturer-
  discontinuation evidence; stale PM300 mirrors represent an earlier state.
- Reconstructed BACnet chronology from the official Siemens sales restriction
  dated 2012-04-30 to Siemens-derived cancellation dated 2019-07-01; Phase-Out
  evidence represents the earlier stage.
- Replaced both compliance-only canonical sources with exact official Siemens
  technical documents. Lifecycle remains 0 active, 1 phase-out, 18 spare-part,
  and 24 discontinued. AJ blockers 30 became 2 after AK and 0 after AL.
- CP is SOURCE/LIFECYCLE VERIFIED with zero identity, lifecycle, taxonomy, or
  adapter blockers, while remaining disconnected 0/43. Product total remains
  308, S7-300 remains 122/197, and S7-1200 remains 186/186. The next gate is CP
  SIPLUS normalization, taxonomy, and explicit adapter preparation; the
  post-S7-300 management gate is preserved.

## 2026-09-03 — Siemens S7-300 Communication Processor Source and Lifecycle Correction

### Completed

- Recorded the Task AJ read-only audit of all 43 Communication Processor source
  records: identities reconcile 43/43 with zero taxonomy or adapter blockers and
  an initial lifecycle-verification set of 30 records.
- Reconciled that complete set against exact current or historical product
  evidence. Updated CP 343-1 Lean `6GK7343-1CX10-0XE0`, CP 343-1
  `6GK7343-1EX30-0XE0`, and CP 343-1 Advanced `6GK7343-1GX31-0XE0` from stale
  lifecycle values to `spare-part`; the standard CP 343-1 and Advanced products
  passed from phase-out on 2023-10-01 to cancellation/spare-part on 2025-10-01.
- Upgraded the Lean and Advanced records from family manuals to exact Siemens
  technical product data. Other checked lifecycle values were retained where
  the evidence confirmed the existing PM410 or PM500 classification.
- Final recorded CP lifecycle is 0 active, 1 phase-out, 18 spare-part, and 24
  discontinued. Exact Siemens evidence closes 28 of the 30 initial lifecycle
  blockers; ERPC `6GK7343-1FX00-0XE0` and BACnet `6FL4343-1CX10-0XE0` retain
  their existing values but remain unresolved because accessible secondary PLM
  claims conflict. CP remains disconnected at 0/43; Product collection remains
  308, S7-300 remains 122/197, and S7-1200 remains 186/186.
- Set targeted resolution of those two MLFBs as the next gate. Product exposure
  remains explicitly blocked, and the post-S7-300 management gate is preserved.

## 2026-09-03 — Siemens S7-300 Interface Module Integration

### Completed

- Connected all 7 source-verified, taxonomy-valid S7-300 Interface Module
  records through the existing dedicated adapter without changing source,
  taxonomy, adapter, or generic Siemens infrastructure.
- Added 0 active, 5 legacy, and 2 discontinued Products while preserving the
  corrected IM178-4 identity `6ES7178-4BH00-0AE0` and exact source mapping.
- Increased the Product collection from 301 to 308 with 308 unique IDs, slugs,
  and part numbers and no duplicate exposure.
- Advanced S7-300 integration from 115/197 to 122/197. The remaining 75
  disconnected records are Communication Processor 43 and Function Module 32;
  S7-300 is not complete, and S7-1200 remains 186/186 connected.
- Set Communication Processor readiness, taxonomy, and source verification as
  the next S7-300 gate. After full S7-300 completion and closure audit, work
  still stops before another Siemens series while additional Siemens
  series/family data is evaluated against Persian-first bilingual completion.

## 2026-09-03 — Siemens S7-300 Interface Module Final Source Verification

### Completed

- Verified extended-temperature IM365 `6ES7365-0BA81-0AA0` as PM500,
  discontinued effective 2012-10-01, with successor `6AG1365-0BA01-2AA0`.
  Direct Siemens PLM access was unavailable; two independent exact-product
  reproductions agree and no conflicting higher-authority evidence was found.
- Corrected the IM178-4 source MLFB from erroneous `6ES7178-4AB00-0XA0` to
  `6ES7178-4BH00-0AE0` and updated its source ID. The official Siemens manual
  confirms the identity and specifications, while current Siemens/TIA
  documentation confirms that IM178-4 is no longer actively marketed and
  suggests IM174 as an alternative.
- Retained discontinued lifecycle for corrected IM178-4. Direct Siemens PLM
  access was unavailable; independent exact-product evidence agrees on PM500
  and lifecycle end 2014-10-01, with no conflicting higher-authority evidence.
- Closed all remaining IM verification debt. The seven-record dataset is now
  source-verified, taxonomy-valid 7/7, adapter-ready, and disconnected 0/7,
  ready for controlled Product exposure as the next task. Product total remains
  301 and S7-300 remains 115/197 connected; taxonomy and adapter are unchanged.

## 2026-09-03 — Siemens S7-300 Interface Module Pipeline Preparation

### Completed

- Normalized all 7 Interface Module records to five functional variants:
  rack-sender 1, rack-receiver 1, rack-interface 3, motion-control 1, and
  distributed-motion-control 1. SIPLUS and extended-temperature editions remain
  source evidence rather than taxonomy variants.
- Updated IM361 and standard IM365 from phase-out to spare-part using current
  Siemens datasheets. Final source lifecycle is 0 active, 0 phase-out, 5
  spare-part, and 2 discontinued.
- Added verified Interface Module taxonomy with 7/7 coverage and one explicit
  specification adapter using the unchanged generic Siemens mapper.
- Retained discontinued lifecycle for extended-temperature IM365
  `6ES7365-0BA81-0AA0` and IM178-4 `6ES7178-4AB00-0XA0` because current Siemens
  lifecycle evidence was unavailable. This debt does not block taxonomy or
  adapter readiness, but blocks final Product exposure.
- Added zero Product exposure: Interface Module remains 0/7 connected, Product
  total remains 301, and S7-300 remains 115/197 connected. Debt resolution is
  the next gate before controlled integration.

## 2026-09-02 — Siemens S7-300 Signal Module Integration

### Completed

- Connected all 66 source-verified, taxonomy-valid S7-300 Signal Module records
  through the existing dedicated adapter without changing source or taxonomy.
- Added 1 active, 59 legacy, and 6 discontinued Products while preserving exact
  source identity, MLFB, variant, Siemens URL, and generic lifecycle mapping.
- Increased the Product collection from 235 to 301 with 301 unique IDs, slugs,
  and part numbers and no duplicate exposure.
- Advanced current verified S7-300 integration from 49/197 to 115/197, leaving
  82 disconnected records: IM 7, FM 32, and CP 43. S7-300 is not complete; the
  next gate is Interface Module readiness, taxonomy, and source verification.
- Preserved S7-1200 integration at 186/186 and made no source, taxonomy, adapter,
  generic infrastructure, repository, UI, route, dependency, or roadmap change.
- Retained the decision that after full S7-300 completion and closure audit,
  work stops before another Siemens series while additional Siemens series/family
  data is evaluated separately against Persian-first bilingual site completion.

## 2026-09-02 — Siemens S7-300 Signal Module Verification-Debt Closure

### Completed

- Accepted the existing Siemens-hosted module-specific evidence for
  `6ES7321-7BH00-0AB0` as sufficient provenance, closing that debt without
  changing its source record.
- Verified `6ES7322-5SD00-0AB0` as PM400 phase-out effective 2023-10-01 and
  changed its source lifecycle from discontinued to phase-out. Direct live Mall
  retrieval remained edge-denied; the accepted chain comprises an exact
  SiePortal product-page capture, two independently published matching sources,
  and no conflicting higher-authority evidence.
- Updated source lifecycle readiness to 1 active, 18 phase-out, 41 spare-part,
  and 6 discontinued, with future Product mapping of 1 active, 59 legacy, and 6
  discontinued.
- Closed both remaining blocking verification debts while keeping all 66 Signal
  Module records disconnected, Product exposure at zero, and the Product
  collection at 235. Controlled Product exposure remains a separate task.

## 2026-09-02 — Siemens S7-300 Signal Module Pipeline Preparation

### Completed

- Added verified S7-300 Signal Module taxonomy for all 66 source records across
  digital-input 16, digital-output 19, digital-io 2, programmable-digital-io 1,
  analog-input 14, analog-output 9, and analog-io 5.
- Added an explicit S7-300 Signal Module specification adapter that delegates
  common Product construction and lifecycle mapping to the generic Siemens
  mapper unchanged.
- Confirmed source lifecycle readiness at 1 active, 17 phase-out, 41 spare-part,
  and 7 discontinued, mapping in a future integration to 1 active, 58 legacy,
  and 7 discontinued Products.
- Retained verification debt for `6ES7321-7BH00-0AB0` source provenance and
  `6ES7322-5SD00-0AB0` live official PLM lifecycle. Resolution or review remains
  the next gate before controlled Product exposure.
- Kept all 66 records disconnected, added zero Product exposure, and retained
  the Product collection total of 235.

## 2026-09-02 — Siemens S7-300 Signal Module Verified Source Corrections

### Completed

- Completed the S7-300 Signal Module taxonomy evidence audit and corrected only
  sufficiently verified manufacturer source data.
- Changed `6ES7322-5RD00-0AB0` from discontinued to phase-out from Siemens PM400
  evidence and marked it as hazardous-area capable.
- Marked `6ES7322-5SD00-0AB0` as hazardous-area capable while retaining its
  discontinued lifecycle pending official PLM verification.
- Retained the existing `6ES7321-7BH00-0AB0` source and recorded the need for a
  stronger product- or module-specific Siemens source before final exposure.
- Added no taxonomy, adapter, or Product exposure. S7-300 Signal Module remains
  disconnected and the Product collection remains 235; taxonomy and adapter
  preparation is the next gate.

## 2026-09-01 — Siemens S7-1200 Data Decoupling Module Final Integration

### Completed

- Connected DCM 1271 (`3RK7271-1AA30-0AA0`) through the existing dedicated Data
  Decoupling adapter unchanged; Product lifecycle is active.
- Completed `other.ts` exposure at 5/5 with no duplicate exposure.
- Increased the Product collection total from 234 to 235.
- Increased current verified S7-1200 integration from 185/186 to 186/186 and
  reduced disconnected current source records from 1 to 0.
- Made no source, taxonomy, adapter, or generic-pipeline changes.
- Completed current verified S7-1200 source integration. This statement is
  scoped to the repository dataset and does not claim external catalog
  exhaustiveness.

## 2026-09-01 — Siemens S7-1200 Network Switch Integration

### Completed

- Connected exactly 3 Network Switch / CSM 1277 records through the existing
  dedicated Network Switch adapter unchanged.
- Preserved variant `csm1277` for all three records; all map to active Products.
- Preserved existing RF120C exposure and left DCM 1271 disconnected.
- Increased the Product collection total from 231 to 234.
- Increased connected S7-1200 source records from 182 to 185 of 186 and reduced
  the disconnected remainder from 4 to 1.
- Made no source, taxonomy, adapter, or generic-pipeline changes and exposed no
  Data Decoupling Module records.

## 2026-09-01 — Siemens S7-1200 Technology Module Integration

### Completed

- Connected all 3 Technology Module / SIWAREX records: WP231, WP241, and WP251.
- Reused the existing Special/Technology adapter unchanged and kept the existing
  8 Special Module Products unchanged.
- Completed shared Special/Technology source exposure at 11/11 records; all 3
  new Technology Module Products are active.
- Increased the Product collection total from 228 to 231.
- Increased connected S7-1200 source records from 179 to 182 of 186 and reduced
  the disconnected remainder from 7 to 4.
- Made no source, taxonomy, adapter, or generic-pipeline changes and exposed no
  Network Switch or Data Decoupling Module records.

## 2026-09-01 — Siemens S7-1200 Special Module Integration

### Completed

- Connected exactly 8 Special Module records from the shared 11-record source
  array and left all 3 Technology Module records disconnected.
- Reused the existing Special/Technology adapter unchanged.
- Preserved the phase-out SM 1278 (`6ES7278-4BD32-0XB0`) and mapped it to a
  legacy Product; lifecycle for the eight new Products is 7 active and 1 legacy.
- Increased the Product collection total from 220 to 228.
- Increased connected S7-1200 source records from 171 to 179 of 186 and reduced
  the disconnected remainder from 15 to 7.
- Made no source, taxonomy, adapter, or generic-pipeline changes and exposed no
  Network Switch or Data Decoupling Module records.

## 2026-09-01 — Siemens S7-1200 Communication Board Integration

### Completed

- Connected all three normalized and taxonomy-valid Communication Board records
  through the existing communication adapter unchanged.
- Preserved the final functional variant `cb1241-rs485` for all three records;
  all three map to active Products, with Task U lifecycle of 3 active, 0 legacy,
  and 0 discontinued.
- Preserved the existing 217 Products and increased the Product collection
  total from 217 to 220.
- Increased connected S7-1200 source records from 168 to 171 of 186 and reduced
  the disconnected remainder from 18 to 15.
- Completed S7-1200 Communication Module, Communication Processor, and
  Communication Board exposure with 27/27 communication records connected.
- Made no source, taxonomy, adapter, or generic-pipeline changes and exposed no
  Special Module, Technology Module, Network Switch, or Data Decoupling Module
  records.

## 2026-08-31 — Siemens S7-1200 Communication Processor Integration

### Completed

- Connected all seven normalized and taxonomy-valid Communication Processor
  records through the existing communication adapter unchanged.
- Preserved five final CP variants, including separate LTE EU and LTE US
  variants.
- Preserved source lifecycle of 6 active and 1 spare-part, mapped to Product
  lifecycle of 6 active and 1 legacy.
- Retained the spare-part CP 1242-7 V2 (`6GK7242-7KX31-0XE0`) rather than
  filtering it.
- Preserved the existing 210 Products and increased the Product collection
  total from 210 to 217.
- Increased connected S7-1200 source records from 161 to 168 of 186 and reduced
  the disconnected remainder from 25 to 18.
- Made no source, taxonomy, adapter, or generic-pipeline changes and exposed no
  Communication Board, Special Module, Technology Module, Network Switch, or
  Data Decoupling Module records.

## 2026-08-31 — Siemens S7-1200 Communication Module Integration

### Completed

- Connected all 17 Communication Module records: 16 CM source records plus the
  RF120C record from `other.ts`, reusing the unchanged communication adapter.
- Verified before exposure that `6AG1241-1CH32-4XB0` and
  `6AG1241-1CH32-2XB0` both specify a 9-pole D-sub pin connector; no source
  correction was required.
- Preserved all existing 193 Products and increased the Product collection
  total from 193 to 210.
- Increased connected S7-1200 source records from 144 to 161 of 186 and reduced
  the disconnected remainder from 42 to 25.
- Made no source, taxonomy, adapter, or generic-pipeline changes and exposed no
  Communication Processor, Communication Board, Special Module, Technology
  Module, Network Switch, or Data Decoupling Module records.

## 2026-08-31 — Remaining S7-1200 Explicit Adapter Layer

### Completed

- Added a shared explicit communication adapter for CM, CP, CB, and RF120C and
  a shared explicit adapter for Special Module and Technology Module.
- Added guarded Network Switch and Data Decoupling Module adapters, giving all
  42 remaining records one deterministic adapter route.
- Kept the mixed `other.ts` source file unchanged and protected its routes with
  runtime Product-Type guards.
- Made no source, taxonomy, generic-pipeline, or Product aggregation changes;
  Product exposure remains 0, the active Product total remains 193, and
  S7-1200 remains 144/186 connected with 42 disconnected.
- Retained CM connector verification for `6AG1241-1CH32-4XB0` and
  `6AG1241-1CH32-2XB0` before future exposure.

## 2026-08-31 — Remaining S7-1200 Source Normalization & Taxonomy

### Completed

- Normalized 19 environmental/SIPLUS composite variant fields across the
  remaining S7-1200 source records.
- Reclassified all five former `Other Module` records and eliminated that
  catch-all source classification.
- Added seven stable, evidence-backed Product Types and made all remaining 42
  records taxonomy-valid while preserving source lifecycle.
- Added zero Product exposure: the active Product total remains 193 and
  S7-1200 remains 144/186 connected with 42 disconnected.
- Deferred explicit adapters to Task R.
- Retained CM RS422/485 connector verification debt for
  `6AG1241-1CH32-4XB0` and `6AG1241-1CH32-2XB0` before future exposure.

## 2026-08-31 — Siemens S7-1200 Classic Signal Board Integration

### Completed

- Connected all 23 normalized Classic Signal Board records across 11
  model-specific variants as 23 active Products.
- Reused the unchanged shared Classic/G2 Signal Board adapter and preserved all
  170 existing Products while increasing the active total from 170 to 193.
- Increased connected S7-1200 source records from 121 to 144 of 186, reducing
  the disconnected remainder from 65 to 42.
- Completed S7-1200 CPU, Power Module, Signal Module, and Signal Board
  integration across Classic and G2.
- Made no source, taxonomy, adapter, Product interface, or generic-pipeline
  changes and connected no other dataset.
- Kept CM, CP, CB, special/technology, and other/companion datasets
  disconnected.

## 2026-08-31 — Siemens S7-1200 Classic Signal Module Integration

### Completed

- Connected all 38 normalized Classic Signal Module records: 4 digital-input,
  11 digital-output, 11 digital-io, 1 fail-safe-input, 2 fail-safe-output, 5
  analog-input, 2 analog-output, and 2 analog-io.
- Mapped 37 active and 1 spare-part source lifecycle to 37 active and 1 legacy
  Product through the unchanged shared Classic/G2 Signal Module adapter.
- Preserved all 132 existing Products and increased the active total from 132
  to 170.
- Increased connected S7-1200 source records from 83 to 121 of 186, reducing
  the disconnected remainder from 103 to 65.
- Exposed the corrected `6AG1223-1QH32-4XB0` 120/230 V AC input voltage and
  direct Siemens source URL through its Product.
- Made no source, taxonomy, adapter, Product interface, or generic-pipeline
  changes; connected no other dataset, and kept Classic Signal Board
  disconnected.

## 2026-08-31 — Siemens S7-1200 SM 1223 AC Input Verification

### Completed

- Verified MLFB `6AG1223-1QH32-4XB0` against its official Siemens Industry Mall
  product record.
- Corrected Input Voltage from 24 V DC to 120/230 V AC and replaced the broad
  catalog reference with the exact MLFB-specific Siemens URL.
- Kept lifecycle active and made no taxonomy, adapter, or Product aggregation
  changes.
- Added no Product exposure; the active Product total remains 132.

## 2026-08-31 — Siemens S7-1200 Classic SM/SB Variant & Taxonomy Normalization

### Completed

- Normalized 12 Classic Signal Module and 12 Classic Signal Board SIPLUS
  composite variants to their evidence-backed functional/model variants.
- Added Classic Signal Module taxonomy with 8 functional variants and Classic
  Signal Board taxonomy with 11 model-specific variants.
- Made Classic SM taxonomy-valid 38/38 and Classic SB taxonomy-valid 23/23 while
  keeping both datasets disconnected.
- Added no Product exposure: the active Product total remains 132 and S7-1200
  remains 83/186 connected.
- Kept the existing SM/SB adapters and G2 source/taxonomy semantics unchanged.
- Intentionally left the `6AG1223-1QH32-4XB0` AC-title versus 24 V DC
  specification discrepancy untouched pending separate verification.

## 2026-08-30 — Siemens S7-1200 G2 Signal Board Integration

### Completed

- Connected all 9 verified G2 Signal Board variants through the active Product
  aggregation.
- Added one explicit shared S7-1200 Signal Board normalizer while preserving
  physical G2 source separation and keeping all 23 Classic Signal Boards
  disconnected.
- Preserved the existing 123 Products and increased the active total from 123
  to 132.
- Increased connected S7-1200 source records from 74 to 83 of 186, leaving 103
  disconnected.
- Made no source, taxonomy, Product interface, or generic pipeline changes and
  connected no other dataset.

## 2026-08-30 — Siemens S7-1200 G2 Signal Module Integration

### Completed

- Connected all 9 G2 Signal Module records: 2 digital-output, 2 digital-io, 3
  analog-input, 1 analog-output, and 1 analog-io.
- Added one explicit shared S7-1200 Signal Module normalizer while preserving
  physical G2 source separation and keeping Classic SM disconnected.
- Preserved the existing 114 Products and increased the active total from 114
  to 123.
- Increased connected S7-1200 source records from 65 to 74 of 186, leaving 112
  disconnected.
- Made no source, taxonomy, Product interface, or generic pipeline changes and
  connected no other dataset.

## 2026-08-30 — Siemens S7-1200 Classic CPU Canonical Migration

### Completed

- Connected all 50 Classic S7-1200 CPU source records: 41 compact and 9
  fail-safe.
- Removed the overlapping manual Product and replaced `6ES7214-1AG40-0XB0`
  with its canonical source-backed representation.
- Added one permanent redirect from the former manual Product slug to the
  canonical MLFB-derived slug.
- Preserved the existing 64 non-overlapping Products and increased the active
  total from 65 to 114.
- Made no manufacturer source, taxonomy, adapter, Product interface, generic
  pipeline, repository, dynamic Product page, or comparison-hook changes.
- Connected no other Siemens dataset.

## 2026-08-30 — Siemens S7-1200 Classic CPU Variant Normalization

### Completed

- Normalized 28 Classic SIPLUS CPU records to functional `compact` variants and
  3 SIPLUS fail-safe records to `fail-safe`.
- Added the legitimate Classic CPU `fail-safe` taxonomy entry.
- Established final Classic CPU variants of 41 compact and 9 fail-safe, with
  all 50 source records passing taxonomy validation.
- Added or removed no source records and exposed no new Products.
- Kept Classic CPU disconnected and the active Product total at 65.

## 2026-08-30 — Siemens S7-1200 G2 CPU Integration

### Completed

- Connected all 10 S7-1200 G2 CPU records: 6 compact and 4 fail-safe.
- Added an explicit S7-1200 CPU specification normalizer while preserving
  physical G2 source separation and `seriesId = S7-1200 G2`.
- Preserved the existing 55 Products and increased the active total from 55 to
  65.
- Kept the 50-record Classic CPU source disconnected and preserved the manual
  Classic Product pending controlled MLFB deduplication and migration.
- Made no taxonomy, Product interface, generic Siemens infrastructure, or
  manufacturer source-record changes.
- Connected no other S7-1200 dataset.

## 2026-08-30 — Siemens S7-1200 Power Module Integration

### Completed

- Connected 3 Classic and 2 G2 S7-1200 Power Module records through shared
  Siemens validation and generic Product mapping.
- Added one explicit Power Module specification normalizer for both compatible
  source contracts while preserving physical Classic/G2 source separation.
- Preserved the generation distinction through `seriesId` and kept source
  lineage metadata source-only.
- Preserved the existing 50 Products and increased the active total from 50 to
  55.
- Made no taxonomy, Product interface, generic Siemens infrastructure, or
  manufacturer source-record changes.
- Connected no other S7-1200 dataset.

## 2026-08-30 — Siemens S7-300 Power Supply Integration

### Completed

- Connected all 13 verified S7-300 Power Supply source records through shared
  Siemens validation and generic Product mapping.
- Added explicit Power Supply specification normalization while keeping MLFB
  lineage metadata source-only.
- Preserved all 36 existing mapped S7-300 CPU Products and increased the active
  Product aggregation from 37 to 50.
- Included the historical and SIPLUS Power Supply records in the controlled
  connected dataset.
- Connected no other Siemens dataset and made no taxonomy, Product interface,
  or manufacturer source-record changes.

## 2026-08-30 — Siemens PLC Pipeline Generalization

### Completed

- Added a neutral Siemens PLC source base contract for shared identity,
  taxonomy, lifecycle, description, and official source validation.
- Decoupled the Siemens validator from the S7-300 CPU source interface.
- Separated common Product mapping from explicit S7-300 CPU specification
  normalization without changing existing mapped output.
- Preserved the canonical Product interface and the active total of 37
  Products.
- Added no new manufacturer source integration or Product exposure.

## 2026-08-30 — Siemens S7-1200 G2 Structural Reclassification

### Completed

- Reclassified 28 existing S7-1200 G2 source records: 10 CPU, 9 Signal Board,
  and 9 Signal Module records.
- Expanded the G2 taxonomy and replaced generation-prefixed SB/SM variants
  with functional variant IDs.
- Upgraded six G2 Signal Module sources to MLFB-specific Siemens Industry Mall
  URLs.
- Physically separated all 30 G2 source records into `s7-1200/g2/`: 10 CPU, 9
  Signal Board, 9 Signal Module, and 2 Power Module records.
- Retained 50 CPU, 23 Signal Board, 38 Signal Module, and 3 Power Module records
  in the root Classic source files.
- Corrected the manual Classic S7-1200 Product series classification.
- Kept the S7-1200 source count at 186 and the active Product count at 37.
- Added no source aggregation or Product integration.

## 2026-08-30 — Siemens Power Supply Historical/SIPLUS Completeness

### Completed

- Added 4 historical S7-300 PS 307 revisions with Siemens-stated successor relationships.
- Added 4 SIPLUS S7-300 PS records with record-specific lifecycle, base-product,
  environmental, and successor metadata.
- Added 2 active Classic SIPLUS S7-1200 PM 1207 records.
- Kept all historical and SIPLUS PS/PM records disconnected from Product
  aggregation and the UI.

## 2026-08-29 — Siemens Power Supply Source Baseline

### Completed

- Added 5 verified S7-300 Power Supply source records covering PS 305, PS 307,
  and PS 307 Outdoor.
- Added 3 verified S7-1200 Power Module source records: 1 Classic PM 1207 and 2
  G2 PM 1207 variants, including the EX-certified model.
- Added the minimum verified taxonomy for S7-300 Power Supply and S7-1200
  Classic/G2 Power Module source classification.
- Kept all new PS/PM records disconnected from Product aggregation and the UI.
- Corrected the active baseline to 36 mapped S7-300 CPUs plus 1 manual S7-1200
  Product, for 37 active Products total.
- Recorded that an S7-1200 G5 generation is not established.

## 2026-08-29 — Current-State Documentation Synchronization

### Completed

- Audited the current Git, application, Siemens data, quality, and documentation
  state.
- Synchronized project documentation with the current implementation.
- Corrected comparison documentation to record page integration, table, and
  localStorage persistence as implemented.
- Distinguished active Product data from disconnected Siemens source datasets.
- Recorded the partial inquiry backend, missing automated-test baseline, and
  absence of GitHub Actions CI/CD.

## S7-1200 Source Database Expansion

The following source datasets were added historically. At that source-expansion
snapshot they remained DISCONNECTED from active Product aggregation and the UI;
all 186 verified S7-1200 records are connected at the current baseline.

- `2b9e885` — Added S7-1200 communication boards
- `c00af82` — Added S7-1200 signal boards
- `b3281e7` — Added S7-1200 companion modules
- `81bd9e2` — Added S7-1200 communication modules
- `14bafe4` — Added S7-1200 special and technology modules
- `be3b4e7` — Added S7-1200 communication processors
- `251afd0` — Added S7-1200 signal modules
- `2882774` — Added the S7-1200 CPU database

Together, the current S7-1200 files contain 186 unique MLFB declarations. Their
addition to the repository did not connect them to the validation, adapter,
repository, or UI pipeline.

## S7-300 Source Database Expansion

- `ce1cd47` — Added S7-300 interface modules
- `5f43ab3` — Added S7-300 function modules
- `bc51b08` — Added S7-300 communication processors
- `088c1c6` — Completed the S7-300 signal module baseline
- `2249f9d` — Normalized SM335 variant classification

At that source-expansion snapshot these datasets remained DISCONNECTED; only the
previously completed S7-300 CPU source dataset was connected through validation
and adapter mapping. All six S7-300 source groups are connected at the current
196/196 baseline.

## Comparison Integration

### Completed

- Product comparison types and utilities
- Compare controls and comparison selection bar
- Product comparison route and view
- Comparison table with dynamic specification rows and difference highlighting
- Comparison page state integration
- Browser `localStorage` persistence
- Product catalog connection to comparison state

## Product Catalog Milestones

### Pagination

- Pagination engine and hook
- Product pagination component
- Page URL synchronization
- Page reset after filter, search, or sorting changes

### Filtering and Sorting

- Category, family, series, and product-type filters
- Active filter display and clear controls
- Product sorting

### Search

- Product search UI
- Product toolbar
- Search URL parameters
- Client-side catalog integration
