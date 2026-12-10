# Siemiran — Product Database

Repository source of truth: `main` at
`fc69549db1caca989a2a791373d2fdfb72aa6d5c` (2026-12-10).

## Batch 39 bindings and evidence

Batch 39 closed the final 19 canonical S7-300 positions (31–49), completing
private drafting and review for Batches 01–39. The registry has 382/382 drafts
and 382 current dual approvals, comprising 764 role records. Private eligibility
validation passed with zero missing or extra Product IDs and zero pending
roles. Runtime has zero active overlays. Publication is disabled and all
764 public FA/EN resolutions remain canonical English/LTR. [Batch 39 implementation and validation](CHANGELOG.md#batch-39-implementation-and-validation).

Every row below records two separate `approved` records on the same stored
SHA-256, one linguistic and one technical, for 38 Batch 39 approval records.
Both roles record reviewer `Master` and registry entry time
`2026-12-09T20:50:48Z` (2026-12-10 00:20:48 Asia/Tehran). Master independently
recalculated all 19 hashes and supplied PASS for both roles on base
`30c2c411c02f06b6488a6fbf0868492129c2dfbd` and the 24,059-byte draft
patch with SHA-256 `aa9cc13ddf8669f0c78055e089616ca722acd991c4f959bb6fc50f0ddf193857`.
The timestamp records entry of the supplied decisions. [Registry](../apps/web/src/features/products/copy/product-copy.registry.ts) · [Verifier](../apps/web/src/features/products/copy/product-copy.verify.ts).

Linguistic approval covers the exact Persian copy with the model designation
and order number preserved. Technical approval covers exact order identity and
product type only. Each `ai-assisted` draft uses the same five segments for its
short description and its single long-description paragraph. The opening text
is `واحد پردازش مرکزی مدل ` for positions 31–36 (CPU) and `ماژول منبع تغذیه مدل `
for positions 37–49 (Power Supply). The model designation and MLFB are separate
technical segments with ` با شماره سفارش ` between them. The final text segment is
`.`.

| Position | Exact MLFB | Canonical product ID | Variant ID | Model designation | Stored SHA-256 | Linguistic | Technical | Original Siemens binding |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 31 | `6AG1314-6CH04-7AB0` | `siemens-siplus-s7-300-cpu-314c-2dp-6ch04-7ab0` | `siplus` | `SIPLUS S7-300 CPU 314C-2 DP` | `sha256:b2bcd9c17fd56c29c978aa99118dc170cb7eda7f1fa545216633f013d861a35e` | `approved` | `approved` | [Siemens product record](<https://support.industry.siemens.com/cs/products/6AG1314-6CH04-7AB0/siplus-s7-300-cpu314c-2dp?lc=en-DE&pid=251110&dtp=&mlfb=6AG1314-6CH04-7AB0&mfn=ps>) |
| 32 | `6AG1314-6EH04-7AB0` | `siemens-siplus-s7-300-cpu-314c-2pn-dp-6ag1314-6eh04-7ab0` | `siplus` | `SIPLUS S7-300 CPU 314C-2 PN/DP` | `sha256:0cb60e24e62db2284d2f30d3b1f6fbbf3ca836cb5b7adb38eb65fa196314c30b` | `approved` | `approved` | [Siemens product record](<https://support.industry.siemens.com/cs/products/6AG1314-6EH04-7AB0/siplus-s7-300-cpu314c-2pn-dp?lc=en-DE&pid=85401&dtp=&mlfb=6AG1314-6EH04-7AB0&mfn=ps>) |
| 33 | `6AG1315-6FF04-2AB0` | `siemens-siplus-s7-300-cpu-315f-2dp-6ag1315-6ff04-2ab0` | `siplus` | `SIPLUS S7-300 CPU 315F-2 DP` | `sha256:569a88a5e05ff77f001c4c26326d75e7354c7e65e52e5d0cc227a897fd359c6b` | `approved` | `approved` | [Siemens product record](<https://support.industry.siemens.com/cs/products/6AG1315-6FF04-2AB0/siplus-s7-300-cpu-315f-2dp?lc=en-DE&pid=210801&dtp=&mlfb=6AG1315-6FF04-2AB0&mfn=ps>) |
| 34 | `6AG1315-2FJ14-2AB0` | `siemens-siplus-s7-300-cpu-315f-2pn-dp-6ag1315-2fj14-2ab0` | `siplus` | `SIPLUS S7-300 CPU 315F-2 PN/DP` | `sha256:356c19512be6c206a6126af4608d99c897c69e988715257292c105fc1cf92271` | `approved` | `approved` | [Siemens product record](<https://support.industry.siemens.com/cs/products/6AG1315-2FJ14-2AB0/siplus-s7-300-cpu315f-2pn-dp?lc=en-DE&pid=119167&dtp=&mlfb=6AG1315-2FJ14-2AB0&mfn=ps>) |
| 35 | `6AG1317-6FF04-2AB0` | `siemens-siplus-s7-300-cpu-317f-2dp-6ag1317-6ff04-2ab0` | `siplus` | `SIPLUS S7-300 CPU 317F-2 DP` | `sha256:125c37132e64c988f058d3a977203b85aa3e7768cdcf0232b23ae04afbef240a` | `approved` | `approved` | [Siemens product record](<https://support.industry.siemens.com/cs/products/6AG1317-6FF04-2AB0/siplus-s7-300-cpu317f-2dp?lc=en-DE&pid=312405&dtp=&mlfb=6AG1317-6FF04-2AB0&mfn=ps>) |
| 36 | `6AG1317-2FK14-2AB0` | `siemens-siplus-s7-300-cpu-317f-2pn-dp-6ag1317-2fk14-2ab0` | `siplus` | `SIPLUS S7-300 CPU 317F-2 PN/DP` | `sha256:ca79ce00e02419fe664cb1acff366fc010c824b840d1f1661a4ac0da19a24db1` | `approved` | `approved` | [Siemens product record](<https://support.industry.siemens.com/cs/products/6AG1317-2FK14-2AB0/siplus-s7-300-cpu317f-2pn-dp?lc=en-DE&pid=339630&dtp=&mlfb=6AG1317-2FK14-2AB0&mfn=ps>) |
| 37 | `6ES7307-1BA01-0AA0` | `siemens-s7-300-ps307-1ba01-0aa0` | `ps-307` | `SIMATIC S7-300 Regulated power supply PS307` | `sha256:4cf5bc9301af542d3b5cdf2611999e53302428f89e9a7fc1771803f100106bb7` | `approved` | `approved` | [Siemens datasheet](<https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=html&language=en&mlfbs=6ES7307-1BA01-0AA0>) |
| 38 | `6ES7305-1BA80-0AA0` | `siemens-s7-300-ps305-1ba80-0aa0` | `ps-305` | `SIMATIC S7-300 Regulated power supply PS305` | `sha256:0ae33388335a5a1f2f85a4bff7a8aa7475ae14dd25beffb9c078fee3e3609909` | `approved` | `approved` | [Siemens datasheet](<https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=html&language=en&mlfbs=6ES7305-1BA80-0AA0>) |
| 39 | `6ES7307-1EA01-0AA0` | `siemens-s7-300-ps307-1ea01-0aa0` | `ps-307` | `SIMATIC S7-300 Regulated power supply PS307` | `sha256:59a39a2ce8999c2a3496163e2b890048622c9f37a2836fde65268112e9bbaf76` | `approved` | `approved` | [Siemens datasheet](<https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=html&language=en&mlfbs=6ES7307-1EA01-0AA0>) |
| 40 | `6ES7307-1EA80-0AA0` | `siemens-s7-300-ps307-outdoor-1ea80-0aa0` | `ps-307-outdoor` | `SIMATIC S7-300 Outdoor Regulated power supply PS307` | `sha256:f1f2237c4ea6dc1898a325d5521dbac9ad10700bfe57a40e2500c2aad8e3b1a4` | `approved` | `approved` | [Siemens datasheet](<https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=html&language=en&mlfbs=6ES7307-1EA80-0AA0>) |
| 41 | `6ES7307-1KA02-0AA0` | `siemens-s7-300-ps307-1ka02-0aa0` | `ps-307` | `SIMATIC S7-300 Regulated power supply PS307` | `sha256:61b1cffacab1b509fdded4326403162fc90f4837b2b4c829a3745f090e7ee6e8` | `approved` | `approved` | [Siemens datasheet](<https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=html&language=en&mlfbs=6ES7307-1KA02-0AA0>) |
| 42 | `6ES7307-1BA00-0AA0` | `siemens-s7-300-ps307-1ba00-0aa0` | `ps-307` | `SIMATIC S7-300 Regulated power supply PS307` | `sha256:36786a2f400951bd3af8f7398ba89e79dda2f3606e0f4919d623fb04023fcc74` | `approved` | `approved` | [Siemens Order Entry II](<https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7307-1BA00-0AA0>) |
| 43 | `6ES7307-1EA00-0AA0` | `siemens-s7-300-ps307-1ea00-0aa0` | `ps-307` | `SIMATIC S7-300 Regulated power supply PS307` | `sha256:bf8195d32eb1c612af67e0356ea22de0edf14166a481e7a24d99ed38160db452` | `approved` | `approved` | [Siemens Order Entry II](<https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7307-1EA00-0AA0>) |
| 44 | `6ES7307-1KA00-0AA0` | `siemens-s7-300-ps307-1ka00-0aa0` | `ps-307` | `SIMATIC S7-300 Regulated power supply PS307` | `sha256:0e8f8909a80c770a21334bd8c96a3d5be0b51fc4df445d1e85cafae3083669a1` | `approved` | `approved` | [Siemens Order Entry II](<https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7307-1KA00-0AA0>) |
| 45 | `6ES7307-1KA01-0AA0` | `siemens-s7-300-ps307-1ka01-0aa0` | `ps-307` | `SIMATIC S7-300 Regulated power supply PS307` | `sha256:78b262f2700ff3e5cfc0defcb3fa7b08d7ad6627620c205bd74a94c2607271ce` | `approved` | `approved` | [Siemens Order Entry II](<https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7307-1KA01-0AA0>) |
| 46 | `6AG1305-1BA80-2AA0` | `siemens-s7-300-siplus-ps305-1ba80-2aa0` | `ps-305` | `SIPLUS S7-300 Power supply PS305` | `sha256:70fc7dab82b948f553b9e76d8ebfca1cc860e486d467105b733ceeccbf60a426` | `approved` | `approved` | [Siemens product record](<https://support.industry.siemens.com/cs/products/6AG1305-1BA80-2AA0/siplus-s7-300-ps-305-2-a-(en50155)?lc=en-DE&pid=156039&dtp=&mlfb=6AG1305-1BA80-2AA0&mfn=ps>) |
| 47 | `6AG1307-1EA01-7AA0` | `siemens-s7-300-siplus-ps307-1ea01-7aa0` | `ps-307` | `SIPLUS S7-300 Power supply PS307` | `sha256:4be337dda7043638db17025c0034367ba3e4f822fe4f00307f793a2cd9cf3d36` | `approved` | `approved` | [Siemens product record](<https://support.industry.siemens.com/cs/products/6AG1307-1EA01-7AA0/siplus-ps307-ac-120-230v-dc-24-v-5-a?lc=en-DE&pid=44371&dtp=&mlfb=6AG1307-1EA01-7AA0&mfn=ps>) |
| 48 | `6AG1307-1EA80-2AA0` | `siemens-s7-300-siplus-ps307-outdoor-1ea80-2aa0` | `ps-307-outdoor` | `SIPLUS S7-300 Outdoor Power supply PS307` | `sha256:7e4d069f9df6e683affc79dc9b40eb027cc02e2e43f20fdf63e87371ce29b296` | `approved` | `approved` | [Siemens Order Entry II](<https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6AG1307-1EA80-2AA0>) |
| 49 | `6AG1307-1KA02-7AA0` | `siemens-s7-300-siplus-ps307-1ka02-7aa0` | `ps-307` | `SIPLUS S7-300 Power supply PS307 10 A` | `sha256:06d9734f7c3a6c3d2dff4adc8f3bc092a160ff39f2d0fc22c8818d2096e7b11e` | `approved` | `approved` | [Siemens product record](<https://support.industry.siemens.com/cs/products/6AG1307-1KA02-7AA0/siplus_ps307_10a?lc=en-DE&pid=170138&dtp=&mlfb=6AG1307-1KA02-7AA0&mfn=ps>) |

### Batch 39 evidence limits

Positions 42–45 each retain the original Siemens Order Entry II URL and a
product-description excerpt captured on a successful HTTP 200 response.
The captured excerpts start partway through the article number. The corresponding
original links and registry bindings carry the full MLFB. Later requests to all
four product URLs returned HTTP 403.

| Position | Full MLFB | Retained Order Entry II excerpt |
| ---: | --- | --- |
| 42 | `6ES7307-1BA00-0AA0` | `307-1BA00-0AA0 Product Description SIMATIC S7-300 Regulated power supply PS307` |
| 43 | `6ES7307-1EA00-0AA0` | `307-1EA00-0AA0 Product Description SIMATIC S7-300 Regulated power supply PS307` |
| 44 | `6ES7307-1KA00-0AA0` | `307-1KA00-0AA0 Product Description SIMATIC S7-300 Regulated power supply PS307` |
| 45 | `6ES7307-1KA01-0AA0` | `307-1KA01-0AA0 Product Description SIMATIC S7-300 Regulated power supply PS307` |

Master corroborated the exact order identity and product type for positions
42, 43, and 45 through Siemens `A5E03007212-AB`, page 1, and for position 44
through Siemens `C79000-G8076-C700_04`, table 7-1. PDF visual retrieval was
unsuccessful for positions 42–45.

For position 48, the original Order Entry II binding remains in the table.
Master corroborated `6AG1307-1EA80-2AA0` and the Outdoor designation through
indexed Siemens text. Both references list the SIPLUS S7-300 PS 307 5 A Outdoor.
Direct PDF access and visual verification were unsuccessful.
[Siemens A5E32938166A-001_RCM, PDF page 8](https://cache.industry.siemens.com/dl/files/493/81321493/att_865773/v1/A5E32938166A-001_RCM.pdf#page=8) · [Siemens Catalog KT 10.1 (2014), printed page 14/3, PDF page 169](https://www.pccweb.com/wp-content/uploads/2015/08/C_SC_2_KT10_1_2014.pdf#page=169).

The recorded evidence supports exact MLFB and type, with the Outdoor
designation where stated. Specification, lifecycle, and availability claims
remain outside this approval scope.

## Batch 38 bindings and evidence

The 25 S7-300 CPU rows below each bind a separate linguistic and technical `approved` record to the same stored SHA-256, for 50 role records. Both roles record reviewer `Master` and registry entry time `2026-12-09T19:51:01Z`. Master independently recalculated all 25 hashes and supplied PASS for both roles on base `9b50361ed76e1cfdb0a9cf533d8465209a36f14b` and the 24,951-byte draft patch with SHA-256 `b33847b553d0fbbe8d5d79db5b605bdf54006a51a40d96cc3414cfc551529b0b`. The timestamp records entry of the supplied decision. See the [registry](../apps/web/src/features/products/copy/product-copy.registry.ts) and [verifier](../apps/web/src/features/products/copy/product-copy.verify.ts).

Linguistic approval covers the exact Persian copy with the model designation and order number preserved. Technical approval covers exact order identity and CPU type only. The table retains the original Siemens product-record links verified by Codex during readiness. Master could not reopen those links and corroborated the two attributes through official Siemens documents `A5E02354744-05`, `A5E01672599-033`, `A5E00105505-AK`, and `A5E35096634A-013`.

Each `ai-assisted` draft uses the same five segments for its short description and its single long-description paragraph. The text segment `text("واحد پردازش مرکزی مدل ")` precedes the exact model designation. The text segment `text(" با شماره سفارش ")` precedes the exact MLFB. The model designation and MLFB are separate technical segments, and `text(".")` ends the paragraph.

| Position | Exact MLFB | Canonical product ID | Variant ID | Model designation | Stored SHA-256 for both roles | Original Siemens binding |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `6ES7312-1AE14-0AB0` | `siemens-s7-300-cpu-312-1ae14-0ab0` | `standard` | `SIMATIC S7-300 CPU 312` | `sha256:11168551ad70ec582a9e94fa91935c03419428416f72fffa8584fe1642976b4d` | [Siemens 517602](https://support.industry.siemens.com/cs/products/6ES7312-1AE14-0AB0/cpu312-32kb?lc=en-DE&pid=517602&dtp=&mlfb=6ES7312-1AE14-0AB0&mfn=ps) |
| 2 | `6ES7314-1AG14-0AB0` | `siemens-s7-300-cpu-314-1ag14-0ab0` | `standard` | `SIMATIC S7-300 CPU 314` | `sha256:dd6597db5eb91ef0e531bef8b4fb143a3373653434d411ad0956abe914c3cd6e` | [Siemens 410459](https://support.industry.siemens.com/cs/products/6ES7314-1AG14-0AB0/cpu314-128-kb?lc=en-DE&pid=410459&dtp=&mlfb=6ES7314-1AG14-0AB0&mfn=ps) |
| 3 | `6ES7315-2AH14-0AB0` | `siemens-s7-300-cpu-315-2dp-2ah14-0ab0` | `standard` | `SIMATIC S7-300 CPU 315-2 DP` | `sha256:b6f55957f2534d7616d14ac72007caba11f5937d74197e4d8a6eba22a2d5c60d` | [Siemens 155410](https://support.industry.siemens.com/cs/products/6ES7315-2AH14-0AB0/cpu315-2dp-256-kb?lc=en-DE&pid=155410&dtp=&mlfb=6ES7315-2AH14-0AB0&mfn=ps) |
| 4 | `6ES7315-2EH14-0AB0` | `siemens-s7-300-cpu-315-2pn-dp-2eh14-0ab0` | `standard` | `SIMATIC S7-300 CPU 315-2 PN/DP` | `sha256:1e3d3d813fbc128a34d7ae9c8f9e835f78f693ae6861799e39991d2561c8f4fe` | [Siemens 480032](https://support.industry.siemens.com/cs/products/6ES7315-2EH14-0AB0/cpu315-2-pn-dp-384-kb?lc=en-DE&pid=480032&dtp=&mlfb=6ES7315-2EH14-0AB0&mfn=ps) |
| 5 | `6ES7317-2AK14-0AB0` | `siemens-s7-300-cpu-317-2dp-2ak14-0ab0` | `standard` | `SIMATIC S7-300 CPU 317-2 DP` | `sha256:ac0e99aab364c0254c0971b8f82355fc964b727f4d307a56be0d96aa1759311d` | [Siemens 265605](https://support.industry.siemens.com/cs/products/6ES7317-2AK14-0AB0/cpu317-2-dp-1-mb?lc=en-DE&pid=265605&dtp=&mlfb=6ES7317-2AK14-0AB0&mfn=ps) |
| 6 | `6ES7317-2EK14-0AB0` | `siemens-s7-300-cpu-317-2pn-dp-2ek14-0ab0` | `standard` | `SIMATIC S7-300 CPU 317-2 PN/DP` | `sha256:dd7e6a3609aefe1a8a61ecacd05556200ff0d9b747afa311a6f3c36046e9f1af` | [Siemens 103338](https://support.industry.siemens.com/cs/products/6ES7317-2EK14-0AB0/cpu317-2-pn-dp-1-mb?lc=en-DE&pid=103338&dtp=&mlfb=6ES7317-2EK14-0AB0&mfn=ps) |
| 7 | `6ES7318-3EL01-0AB0` | `siemens-s7-300-cpu-319-3pn-dp-3el01-0ab0` | `standard` | `SIMATIC S7-300 CPU 319-3 PN/DP` | `sha256:59e459f2e8af89dee71ce3680820a7766cca7c3d9e6d5b11d37e4c0911f0f721` | [Siemens 525543](https://support.industry.siemens.com/cs/products/6ES7318-3EL01-0AB0/cpu319-3-pn-dp-2-mb?lc=en-DE&pid=525543&dtp=&mlfb=6ES7318-3EL01-0AB0&mfn=ps) |
| 8 | `6ES7312-5BF04-0AB0` | `siemens-s7-300-cpu-312c-5bf04-0ab0` | `compact` | `SIMATIC S7-300 CPU 312C` | `sha256:23f95d0013ed23c12c5d4ce313b0371945146792aca0e29fe62109c5f6169f61` | [Siemens 124514](https://support.industry.siemens.com/cs/products/6ES7312-5BF04-0AB0/cpu312c-10di-6do-64-kb?lc=en-DE&pid=124514&dtp=&mlfb=6ES7312-5BF04-0AB0&mfn=ps) |
| 9 | `6ES7313-5BG04-0AB0` | `siemens-s7-300-cpu-313c-5bg04-0ab0` | `compact` | `SIMATIC S7-300 CPU 313C` | `sha256:1010907e034b8237be469040ab1126a538cb54f99e5e9cfd84b60a73809918d0` | [Siemens 81301](https://support.industry.siemens.com/cs/products/6ES7313-5BG04-0AB0/cpu313c-24di-16do-5ai-2ao-128-kb?lc=en-DE&pid=81301&dtp=&mlfb=6ES7313-5BG04-0AB0&mfn=ps) |
| 10 | `6ES7313-6BG04-0AB0` | `siemens-s7-300-cpu-313c-2ptp-6bg04-0ab0` | `compact` | `SIMATIC S7-300 CPU 313C-2 PtP` | `sha256:b5799c7cdc9bd6cd578d532e49034772f1999141961da019b917192bc7ada766` | [Siemens 88620](https://support.industry.siemens.com/cs/products/6ES7313-6BG04-0AB0/cpu313c-2-ptp-16di-16do-128-kb?lc=en-DE&pid=88620&dtp=&mlfb=6ES7313-6BG04-0AB0&mfn=ps) |
| 11 | `6ES7313-6CG04-0AB0` | `siemens-s7-300-cpu-313c-2dp-6cg04-0ab0` | `compact` | `SIMATIC S7-300 CPU 313C-2 DP` | `sha256:70b3f121699a41d6ff48aaf5c2da3fd63c81d6eb194855037ff33a4d2d36c80a` | [Siemens 308335](https://support.industry.siemens.com/cs/products/6ES7313-6CG04-0AB0/cpu313c-2-dp-16di-16do-128-kb?lc=en-DE&pid=308335&dtp=&mlfb=6ES7313-6CG04-0AB0&mfn=ps) |
| 12 | `6ES7314-6BH04-0AB0` | `siemens-s7-300-cpu-314c-2ptp-6bh04-0ab0` | `compact` | `SIMATIC S7-300 CPU 314C-2 PtP` | `sha256:7b3571d1ddfe383f1b9825bd3733a1cd339fda4b9d95c439df8e7b8d3badcba0` | [Siemens 35245](https://support.industry.siemens.com/cs/products/6ES7314-6BH04-0AB0/cpu314c-2ptp-24di-16do-5ai-2ao-192-kb?lc=en-DE&pid=35245&dtp=&mlfb=6ES7314-6BH04-0AB0&mfn=ps) |
| 13 | `6ES7314-6CH04-0AB0` | `siemens-s7-300-cpu-314c-2dp-6ch04-0ab0` | `compact` | `SIMATIC S7-300 CPU 314C-2 DP` | `sha256:892937cbf9ad3abd9fecf42fc03498b8f9cab92ff7d7d96e0ab46882683352dc` | [Siemens 44240](https://support.industry.siemens.com/cs/products/6ES7314-6CH04-0AB0/cpu314c-2dp-24di-16do-5ai-2ao-192-kb?lc=en-DE&pid=44240&dtp=&mlfb=6ES7314-6CH04-0AB0&mfn=ps) |
| 14 | `6ES7314-6EH04-0AB0` | `siemens-s7-300-cpu-314c-2pn-dp-6eh04-0ab0` | `compact` | `SIMATIC S7-300 CPU 314C-2 PN/DP` | `sha256:be3a098feca2628c76189ef726bf5c813d7cd0c9e47b0b73dc5f97682773b802` | [Siemens 495261](https://support.industry.siemens.com/cs/products/6ES7314-6EH04-0AB0/cpu314c-2pn-dp-24di-16do-4ai-2ao-192kb?lc=en-DE&pid=495261&dtp=&mlfb=6ES7314-6EH04-0AB0&mfn=ps) |
| 20 | `6ES7315-7TJ10-0AB0` | `siemens-s7-300-cpu-315t-3pn-dp-7tj10-0ab0` | `technology` | `SIMATIC S7-300 CPU 315T-3 PN/DP` | `sha256:5749086a982cdce1adbb806593b5ed4b46df6ab4a114585b2880e2f7f10271a0` | [Siemens 486855](https://support.industry.siemens.com/cs/products/6ES7315-7TJ10-0AB0/cpu315t-3-pn-dp-384kb?lc=en-DE&pid=486855&dtp=&mlfb=6ES7315-7TJ10-0AB0&mfn=ps) |
| 21 | `6ES7317-7TK10-0AB0` | `siemens-s7-300-cpu-317t-3pn-dp-7tk10-0ab0` | `technology` | `SIMATIC S7-300 CPU 317T-3 PN/DP` | `sha256:e6cfe8523f03766b705b97303bbbc6c1394885d3ddac1b3801c52c5dbd629dea` | [Siemens 14910](https://support.industry.siemens.com/cs/products/6ES7317-7TK10-0AB0/cpu317t-3-pn-dp-1024kb?lc=en-DE&pid=14910&dtp=&mlfb=6ES7317-7TK10-0AB0&mfn=ps) |
| 22 | `6ES7317-7UL10-0AB0` | `siemens-s7-300-cpu-317tf-3pn-dp-7ul10-0ab0` | `technology` | `SIMATIC S7-300 CPU 317TF-3 PN/DP` | `sha256:56ce43294c5dd8c84ed6e6342c570927ebd66d9ed9a83f25612d277dd91da546` | [Siemens 90544](https://support.industry.siemens.com/cs/products/6ES7317-7UL10-0AB0/cpu317tf-3-pn-dp-1-5-mb?lc=en-DE&pid=90544&dtp=&mlfb=6ES7317-7UL10-0AB0&mfn=ps) |
| 23 | `6AG1314-1AG14-7AB0` | `siemens-siplus-s7-300-cpu-314-1ag14-7ab0` | `siplus` | `SIPLUS S7-300 CPU 314` | `sha256:db66a62a87945ae590232f1610eb7ca527291a0465c89fb6790aadcaea897cc2` | [Siemens 66128](https://support.industry.siemens.com/cs/products/6AG1314-1AG14-7AB0/siplus-s7-300-cpu314?lc=en-DE&pid=66128&dtp=&mlfb=6AG1314-1AG14-7AB0&mfn=ps) |
| 24 | `6AG1315-2AH14-7AB0` | `siemens-siplus-s7-300-cpu-315-2dp-6ag1315-2ah14-7ab0` | `siplus` | `SIPLUS S7-300 CPU 315-2 DP` | `sha256:84ead45eae5d77a930e3ac97c62cbd12d7631643f2717ea8e7ad632bc6442e81` | [Siemens 149385](https://support.industry.siemens.com/cs/products/6AG1315-2AH14-7AB0/siplus-s7-300-cpu-315-2dp?lc=en-DE&pid=149385&dtp=&mlfb=6AG1315-2AH14-7AB0&mfn=ps) |
| 25 | `6AG1315-2EH14-7AB0` | `siemens-siplus-s7-300-cpu-315-2pn-dp-6ag1315-2eh14-7ab0` | `siplus` | `SIPLUS S7-300 CPU 315-2 PN/DP` | `sha256:0a7ca333f9248b506d6e81b37f8541d6126bcaa06b3de8ab9a54fb66587c2408` | [Siemens 262186](https://support.industry.siemens.com/cs/products/6AG1315-2EH14-7AB0/siplus-s7-300-cpu315-2pn-dp?lc=en-DE&pid=262186&dtp=&mlfb=6AG1315-2EH14-7AB0&mfn=ps) |
| 26 | `6AG1317-2EK14-7AB0` | `siemens-siplus-s7-300-cpu-317-2pn-dp-6ag1317-2ek14-7ab0` | `siplus` | `SIPLUS S7-300 CPU 317-2 PN/DP` | `sha256:3a57b615fc2d3448651783ee0d4f69569ace5aa25414ca31bafee6381cb6c494` | [Siemens 121705](https://support.industry.siemens.com/cs/products/6AG1317-2EK14-7AB0/siplus-s7-300-cpu317-2pn-dp?lc=en-DE&pid=121705&dtp=&mlfb=6AG1317-2EK14-7AB0&mfn=ps) |
| 27 | `6AG1312-5BF04-7AB0` | `siemens-siplus-s7-300-cpu-312c-5bf04-7ab0` | `siplus` | `SIPLUS S7-300 CPU 312C` | `sha256:5b1d4a44a4d343649ac7972d3c7a7037a886f7d0e47862c3687475fa45d9659d` | [Siemens 164097](https://support.industry.siemens.com/cs/products/6AG1312-5BF04-7AB0/siplus-s7-300-cpu312c?lc=en-DE&pid=164097&dtp=&mlfb=6AG1312-5BF04-7AB0&mfn=ps) |
| 28 | `6AG1313-5BG04-7AB0` | `siemens-siplus-s7-300-cpu-313c-5bg04-7ab0` | `siplus` | `SIPLUS S7-300 CPU 313C` | `sha256:873699b1a7cfc812dec300abf96b77ed4cc48c899a86329b9aa7acdfd0cfdb16` | [Siemens 146058](https://support.industry.siemens.com/cs/products/6AG1313-5BG04-7AB0/siplus-s7-300-cpu313c?lc=en-DE&pid=146058&dtp=&mlfb=6AG1313-5BG04-7AB0&mfn=ps) |
| 29 | `6AG1313-6CG04-7AB0` | `siemens-siplus-s7-300-cpu-313c-2dp-6cg04-7ab0` | `siplus` | `SIPLUS S7-300 CPU 313C-2 DP` | `sha256:58a1d440491359e2aa09c2dd528504275d1cea64c883039e6674534e0566f547` | [Siemens 129429](https://support.industry.siemens.com/cs/products/6AG1313-6CG04-7AB0/siplus-s7-300-cpu313c-2dp?lc=en-DE&pid=129429&dtp=&mlfb=6AG1313-6CG04-7AB0&mfn=ps) |
| 30 | `6AG1314-6BH04-7AB0` | `siemens-siplus-s7-300-cpu-314c-2ptp-6bh04-7ab0` | `siplus` | `SIPLUS S7-300 CPU 314C-2 PtP` | `sha256:d0ad6823f20ed989bc53c2950f417ae1da28aefce9a47a83670d2fd9aff68ee1` | [Siemens 329557](https://support.industry.siemens.com/cs/products/6AG1314-6BH04-7AB0/siplus-s7-300-cpu314c-2-ptp?lc=en-DE&pid=329557&dtp=&mlfb=6AG1314-6BH04-7AB0&mfn=ps) |

## Batch 37 bindings and evidence

The registry and verifier bind separate linguistic and technical approvals by `Master` to each stored SHA-256 below. The base was `7ed0270165975a19c88bdb3c6a4508c98be110ab` and the recovered draft patch SHA-256 was `ffd7b2336b5dc5472623920050913053b4fa0c7bd3cee261111d8f472fb82cea`. The registry timestamp `2026-12-08T20:16:47Z` records entry of the supplied decision. See the [registry](../apps/web/src/features/products/copy/product-copy.registry.ts) and [verifier](../apps/web/src/features/products/copy/product-copy.verify.ts).

Master corroborated exact order identity and product type through official Siemens sources. Technical approval covers only those two attributes. The registry retains the original draft evidence locators below. Each short description and single-paragraph long description uses the same exact MLFB as a technical segment, then a Persian comma, a space, and the approved Persian type label as a text segment.

| Position | Exact MLFB | Canonical product ID | Variant ID | Canonical type | Persian label | Stored SHA-256 for both roles | Original draft evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 371 | `6AT8007-1AA10-0AA0` | `siemens-siplus-cms1200-sm1281-1aa10-0aa0` | `condition-monitoring` | Special Module | ماژول پایش وضعیت | `sha256:e5d847314034d4c84b567baa5fbe7811398840d7c7f5e2140bd83bf4091ed710` | Parsed official PDF. [Siemens D 99, July 2025 German edition, printed p. 9/22, PDF p. 138, Auswahl- und Bestelldaten first data row, exact SM 1281 Condition Monitoring module](https://cache.industry.siemens.com/dl/files/345/109963345/att_1337888/v1/motion-control-drives-D99-complete-German-2025-07.pdf#page=138) |
| 375 | `6ES7297-0AX30-0XA0` | `siemens-s7-1200-bb1297-0ax30-0xa0` | `battery-board` | Special Module | برد باتری | `sha256:2b79d7f14c5671be63a11ed259999176aa850848bac931c8d0d55aa2ae6c4871` | Direct official HTML. [Siemens S7-1200 V20 Ordering Information, Table 2 Signal boards (SB) and battery boards (BBs), Battery row, reader line 1133](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/signal-modules-sms-signal-boards-sbs-and-battery-boards-bbs) |
| 382 | `3RK7271-1AA30-0AA0` | `siemens-s7-1200-dcm1271-1aa30-0aa0` | `dcm1271` | Data Decoupling Module | ماژول جداسازی داده | `sha256:bb1b74d8846eabdd5947e99efb26908cea68d4fa5e2f81fed0031344c76e5cad` | Parsed official PDF. [Siemens ST 70 2023, printed p. 3/138, PDF p. 208, Ordering data first data row, reader line 13519](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=208) |

## Batch 36 bindings and evidence

The [registry](../apps/web/src/features/products/copy/product-copy.registry.ts) and [verifier](../apps/web/src/features/products/copy/product-copy.verify.ts) bind one linguistic and one technical approval per row to the same stored hash. Reviewer `Siemiran` recorded both roles at `2026-12-05T21:14:13Z` after independent review of draft patch SHA-256 `c54cd5a85bab49ecf76785894a86ac3bf930ebec61cfeb61903c9a34a8c47bf5`. Each short and single-paragraph long description uses the same exact MLFB technical segment, followed by a Persian comma, space, and the type label below.

Technical scope covers exact order identity and product type only. The locators are direct official HTML ordering rows and parsed official PDF evidence. No visual verification was performed. Positions 371, 375, and 382 were excluded.

| Position | Exact MLFB | Canonical product ID | Variant ID | Canonical type | Persian label | Stored SHA-256 for both roles | Reviewed Siemens locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 372 | `6ES7274-1XF30-0XA0` | `siemens-s7-1200-sim1274-1xf30-0xa0` | `simulator-1211-1212` | Special Module | شبیه‌ساز ورودی | `sha256:9a261548853bf1fa24bdb6e1844a6686169df82bcd7ffb687b965b16c24077e3` | [V20 Spare parts, Table 1, reader line 1091](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_eses_20/ordering-information/spare-parts-and-other-hardware) · [V20 Input simulators, Table 1, exact article-number row](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/technical-specifications/input-simulators?contentId=24CzEh6lH0zMFkySTwIrcg) |
| 373 | `6ES7274-1XH30-0XA0` | `siemens-s7-1200-sim1274-1xh30-0xa0` | `simulator-1214-1215` | Special Module | شبیه‌ساز ورودی | `sha256:acf1db2fcb07c239d31e82c81db01e6f2a73244198c7f66dfb9c4960f4c216f0` | [V20 Spare parts, Table 1, reader line 1092](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_eses_20/ordering-information/spare-parts-and-other-hardware) · [V20 Input simulators, Table 1, exact article-number row](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/technical-specifications/input-simulators?contentId=24CzEh6lH0zMFkySTwIrcg) |
| 374 | `6ES7274-1XK30-0XA0` | `siemens-s7-1200-sim1274-1xk30-0xa0` | `simulator-1217` | Special Module | شبیه‌ساز ورودی | `sha256:cc2962c1c2167cf7d44ed5d220f5ea4982062107f8496b0585d1c2a4b542387a` | [V20 Spare parts, Table 1, reader line 1093](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_eses_20/ordering-information/spare-parts-and-other-hardware) · [V20 Input simulators, Table 1, exact article-number row](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/technical-specifications/input-simulators?contentId=24CzEh6lH0zMFkySTwIrcg) |
| 376 | `7MH4960-2AA01` | `siemens-s7-1200-siwarex-wp231-4960-2aa01` | `weighing-wp231` | Technology Module | ماژول توزین | `sha256:23bc4e062f4ee210357f54f51ad36cbd3e24c90a4a3b1feb625e03b35b799644` | [V20 Technology modules, Table 1, WP231, reader line 1116](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/signal-modules-sms-signal-boards-sbs-and-battery-boards-bbs) · [System manual PDF p. 1275](https://cache.industry.siemens.com/dl/files/302/109977302/att_1307432/v1/s71200_system_manual_en-US.pdf#page=1275) |
| 377 | `7MH4960-4AA01` | `siemens-s7-1200-siwarex-wp241-4960-4aa01` | `weighing-wp241` | Technology Module | ماژول توزین | `sha256:e66f76af1dd406411d619e03e41432464467fcb83e624f2d86bf1e9480ef74bf` | [V20 Technology modules, Table 1, WP241, reader line 1117](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/signal-modules-sms-signal-boards-sbs-and-battery-boards-bbs) · [System manual PDF p. 1275](https://cache.industry.siemens.com/dl/files/302/109977302/att_1307432/v1/s71200_system_manual_en-US.pdf#page=1275) |
| 378 | `7MH4960-6AA01` | `siemens-s7-1200-siwarex-wp251-4960-6aa01` | `weighing-wp251` | Technology Module | ماژول توزین | `sha256:e453288292df68da3fe0ef2287e8f1cd69bddacce4925912622832d115859ab2` | [V20 Technology modules, Table 1, WP251, reader line 1118](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/signal-modules-sms-signal-boards-sbs-and-battery-boards-bbs) · [System manual PDF p. 1275](https://cache.industry.siemens.com/dl/files/302/109977302/att_1307432/v1/s71200_system_manual_en-US.pdf#page=1275) |
| 379 | `6GK7277-1AA10-0AA0` | `siemens-s7-1200-csm1277-1aa10-0aa0` | `csm1277` | Network Switch | سوئیچ شبکه | `sha256:6cdc44b0be8a29357850f6a7a60e7b654963ac73a652887a144bd7dcfff924ec` | [CSM 1277 operating instructions, p. 17, Order numbers row 1](https://cache.industry.siemens.com/dl/files/313/36087313/att_74875/v1/BA_S7-1200-CSM1277_76.pdf#page=17) |
| 380 | `6AG1277-1AA10-2AA0` | `siemens-siplus-net-s7-1200-csm1277-1aa10-2aa0` | `csm1277` | Network Switch | سوئیچ شبکه | `sha256:66d05b5d8ae7b20caefa9d01a3196e59e108baba0452d2837db9f71c76c064cb` | [ST 70 2023, printed 3/162, PDF p. 232, exact 6AG1277-1AA10-2AA0 order row](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=232) |
| 381 | `6AG1277-1AA10-4AA0` | `siemens-siplus-net-s7-1200-csm1277-1aa10-4aa0` | `csm1277` | Network Switch | سوئیچ شبکه | `sha256:1fc77436414ff3955ca764ff8abf5456789c9566b482d5ccd69fbbf7c560c508` | [ST 70 2023, printed 3/162, PDF p. 232, exact 6AG1277-1AA10-4AA0 order row](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=232) |

## Batch 35 bindings and evidence

The checkpoint is 326 private drafts and 326 current dual approvals out of 382 products, with zero pending and 56 missing. Activation is invalid at `326/326/56`, capability is absent, active overlays are zero, publication is disabled, and public FA/EN copy remains canonical English/LTR.

The [registry](../apps/web/src/features/products/copy/product-copy.registry.ts) stores the exact MLFB as the sole technical segment, followed by a Persian comma, a space, and the Persian type label. The short description and single-paragraph long description are identical, with `ai-assisted` provenance. Reviewer `Siemiran` recorded one linguistic and one technical approval for each order at `2026-12-05T08:05:39Z`, following the independent Batch 35 revised review dated 2026-12-05. The [verifier](../apps/web/src/features/products/copy/product-copy.verify.ts) pins both roles to each stored hash and the technical evidence locator.

Technical approval covers exact order identity and product type only. The table transcribes the recorded Siemens evidence from the merged implementation.

| Position | Exact MLFB | Canonical product ID | Variant ID | Canonical type | Persian label | Stored SHA-256 for both approvals | Reviewed Siemens locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 368 | `6ES7278-4BD32-0XB0` | `siemens-s7-1200-sm1278-4bd32-0xb0` | `io-link-master` | Special Module | ماژول سیگنال | `sha256:d3fedd0f266909f67da987c7c7083329697b392738e84586835950441f2d0372` | [ST 70 2025, printed 3/122, PDF p. 191, order row 1](https://support.industry.siemens.com/cs/attachments/109744167/simatic-st70-complete-english-2025.pdf#page=191) · [ST 70 2021, PDF p. 181](https://cache.industry.siemens.com/dl/files/167/109744167/att_1076941/v1/simatic-st70-complete-english-2021.pdf#page=181) |
| 369 | `6AG1278-4BD32-2XB0` | `siemens-siplus-s7-1200-sm1278-4bd32-2xb0` | `io-link-master` | Special Module | ماژول سیگنال | `sha256:bc3efc4e1628643e4d7635e1cc80b23b8e9298be5251e3cbe3a64bf71045b42f` | [ST 70 2025, printed 3/123, PDF p. 192, order row 2](https://support.industry.siemens.com/cs/attachments/109744167/simatic-st70-complete-english-2025.pdf#page=192) |
| 370 | `6AG1278-4BD32-4XB0` | `siemens-siplus-s7-1200-sm1278-4bd32-4xb0` | `io-link-master` | Special Module | ماژول سیگنال | `sha256:27e5afc6c526f78b5ed9afb9e8b5730fad0a9589697bdaac11a8a9aada49fac1` | [ST 70 2025, printed 3/123, PDF p. 192, order row 1](https://support.industry.siemens.com/cs/attachments/109744167/simatic-st70-complete-english-2025.pdf#page=192) |

## Batch 34 bindings and evidence

Of 382 products, 323 have private Persian drafts, with 323 current linguistic approvals, 323 current technical approvals, and 323 current dual approvals. Zero roles are pending and 59 products lack drafts. Activation fails closed at `323/323/59` (drafts, dual approvals, missing drafts), with capability absent. Active overlays remain 0/382 and publication is disabled. All 764 public FA/EN resolutions retain canonical English/LTR copy. Positions 357–367 are in Batch 34. Position 368 is outside its scope.

The [registry](../apps/web/src/features/products/copy/product-copy.registry.ts) stores each exact MLFB as a technical segment followed by a Persian comma, space, and the approved Persian type label. The short description and single-paragraph long description use identical copy with `ai-assisted` provenance. Reviewer `Siemiran` recorded separate linguistic and technical approvals for each row at `2026-12-04T14:07:02.153Z`. Both approvals bind the stored production SHA-256 shown below. The [independent review](https://chatgpt.com/c/6abe2013-98f8-83eb-9b17-c56265dd2d7a?messageId=d824babe-649e-5bc9-8a6c-4013b59d3597) recorded linguistic PASS and technical PASS on draft patch SHA-256 `9cefcb3e6310500353fbc1bdbc12d84e9a439e5394d88948fe89ee1623df3f87`.

Linguistic approval covers the exact Persian label, punctuation, and identical short and long copy. Technical approval covers exact order identity and product type only. The [verifier](../apps/web/src/features/products/copy/product-copy.verify.ts) pins the S7-1200 family and series, exact catalog and adapter bindings, and reviewed Siemens PDF locators. The table reuses the recorded visual review. Printed page numbers appear where the review recorded them.

| Position | Exact MLFB | Canonical product ID | Variant ID | Product type | Persian label | Stored SHA-256 for both approvals | Reviewed Siemens locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 357 | `6GT2002-0LA00` | `siemens-s7-1200-rf120c-0la00` | `rf120c` | Communication Module | ماژول ارتباطی | `sha256:61b999969cf6152e2e9790bbc7ba9236ac009abebe366b8833d8b07882eefeed` | [PDF page 76, printed page 76](https://cache.industry.siemens.com/dl/files/950/77485950/att_109624/v1/BA_RF120C_76_en-US.pdf#page=76) |
| 358 | `6GK7242-7KX31-0XE0` | `siemens-s7-1200-cp1242-7-7kx31-0xe0` | `telecontrol-gprs` | Communication Processor | پردازندهٔ ارتباطی | `sha256:152ae24bbc691d70e5655a4ec1c1fe9a388820e2529bbb0f7023007b88685530` | [PDF page 211, printed page 3/143](https://cache.industry.siemens.com/dl/files/167/109744167/att_1076941/v1/simatic-st70-complete-english-2021.pdf#page=211) |
| 359 | `6GK7243-1BX30-0XE0` | `siemens-s7-1200-cp1243-1-1bx30-0xe0` | `industrial-ethernet-telecontrol` | Communication Processor | پردازندهٔ ارتباطی | `sha256:a96ab3a3c88a29d2a01552d0f1a02a1948db1acf2ff7ac004cef81e85ccda872` | [PDF page 2](https://cache.industry.siemens.com/dl/files/342/109766342/att_1148320/v1/Ordering_overview_Telecontrol_EN.pdf#page=2) |
| 360 | `6GK7243-7KX30-0XE0` | `siemens-s7-1200-cp1243-7-lte-eu-7kx30-0xe0` | `lte-eu` | Communication Processor | پردازندهٔ ارتباطی | `sha256:2e4527b3c39fe5e5561acc90d075fa368cd5023ae39ab414c19b912bc5a0dbad` | [PDF page 2](https://cache.industry.siemens.com/dl/files/342/109766342/att_1148320/v1/Ordering_overview_Telecontrol_EN.pdf#page=2) |
| 361 | `6GK7243-7SX30-0XE0` | `siemens-s7-1200-cp1243-7-lte-us-7sx30-0xe0` | `lte-us` | Communication Processor | پردازندهٔ ارتباطی | `sha256:7f030339271d11ce935e8d83ff0a2888b11804b8a2bd50f156dc0f8fe1d1ffd5` | [PDF page 2](https://cache.industry.siemens.com/dl/files/342/109766342/att_1148320/v1/Ordering_overview_Telecontrol_EN.pdf#page=2) |
| 362 | `6GK7243-8RX30-0XE0` | `siemens-s7-1200-cp1243-8-irc-8rx30-0xe0` | `telecontrol-irc` | Communication Processor | پردازندهٔ ارتباطی | `sha256:7b4280089aeb0d8ef720dca6a400237115b3d6170ebfb7e608ba6c861496f36d` | [PDF page 2](https://cache.industry.siemens.com/dl/files/342/109766342/att_1148320/v1/Ordering_overview_Telecontrol_EN.pdf#page=2) |
| 363 | `6AG1243-1BX30-2AX0` | `siemens-siplus-s7-1200-cp1243-1-1bx30-2ax0` | `industrial-ethernet-telecontrol` | Communication Processor | پردازندهٔ ارتباطی | `sha256:0c06e37ad77ec684b922d5f440e0e61e7aefc8cb67691f0d7a06739d4ebedc1a` | [PDF page 230, printed page 3/160](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=230) |
| 364 | `6AG2243-1BX30-1XE0` | `siemens-siplus-s7-1200-cp1243-1-t1-rail-1bx30-1xe0` | `industrial-ethernet-telecontrol` | Communication Processor | پردازندهٔ ارتباطی | `sha256:1649b61a73f860b5b167b59f5196242b8b83e68393fd30d02bd0d3fc8b71889f` | [PDF page 592, printed page 6/50](https://cache.industry.siemens.com/dl/files/824/109747824/att_1115550/v1/IC12_EN_2023_WEB_II_202209141408233539.pdf#page=592) |
| 365 | `6ES7241-1CH30-1XB0` | `siemens-s7-1200-cb1241-rs485-1ch30-1xb0` | `cb1241-rs485` | Communication Board | برد ارتباطی | `sha256:c4cf433dd19027b9071737a737be997b2485b131cdc6aeb397865ea4315c82b9` | [PDF page 202, printed page 3/132](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=202) |
| 366 | `6AG1241-1CH30-5XB1` | `siemens-siplus-s7-1200-cb1241-rs485-1ch30-5xb1` | `cb1241-rs485` | Communication Board | برد ارتباطی | `sha256:05c111d075b53a39e5b7a45b51c93f10c1521e876ef063430a50ebb09d85d088` | [PDF page 225, printed page 3/155](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=225) |
| 367 | `6AG2241-1CH30-1XB0` | `siemens-siplus-s7-1200-cb1241-rs485-t1-rail-1ch30-1xb0` | `cb1241-rs485` | Communication Board | برد ارتباطی | `sha256:18ada113a36985440c1e40b5c4db2309e190f69f0de5a102f3da496af588ad64` | [PDF page 579, printed page 6/37](https://cache.industry.siemens.com/dl/files/824/109747824/att_1115550/v1/IC12_EN_2023_WEB_II_202209141408233539.pdf#page=579) |

## Batch 33 bindings and evidence

Of 382 products, 312 have private Persian drafts. All 312 have both linguistic and technical approval. Zero roles are pending and 70 products lack drafts. Activation is invalid, its capability is absent, and publication is disabled. Active overlays remain 0/382. All 764 public FA/EN resolutions retain canonical English/LTR copy.

The [registry](../apps/web/src/features/products/copy/product-copy.registry.ts) stores each exact MLFB as a technical segment followed by the text segment `، ماژول ارتباطی`. The short description and the single paragraph of long copy are identical. Both drafts carry `ai-assisted` provenance. For each row, the linguistic and technical approvals bind the same content hash. Reviewer `Siemiran` recorded all four approvals at `2026-12-04T07:37:23.547Z` under `SIE-WEB-13C-001`, following the owner-relayed Master decision on reviewed patch SHA-256 `d24b0eb365e967991e9750005ecaaa836197306aaeb99cf7b00981b2cf7a6f4b`.

| Position | Canonical product ID | Exact MLFB | Content hash for both approvals | IC 12 (2023), Selection and ordering data |
|---:|---|---|---|---|
| 355 | `siemens-siplus-s7-1200-cm1242-5-rail-5dx30-1xe0` | `6AG2242-5DX30-1XE0` | `sha256:3dfe4b4d3e9eb63fba736f6c75469df173019058e007455528a183db960109c5` | [CM 1242-5 RAIL, viewer p. 582, printed 6/40](https://cache.industry.siemens.com/dl/files/824/109747824/att_1115550/v1/IC12_EN_2023_WEB_II_202209141408233539.pdf#page=582) |
| 356 | `siemens-siplus-s7-1200-cm1243-5-rail-5dx30-1xe0` | `6AG2243-5DX30-1XE0` | `sha256:24de34c7831d0edceb5c2e401c2c2ac6c9a2a75cd8a5a69c2b57acfd0de30570` | [CM 1243-5 RAIL, viewer p. 586, printed 6/44](https://cache.industry.siemens.com/dl/files/824/109747824/att_1115550/v1/IC12_EN_2023_WEB_II_202209141408233539.pdf#page=586) |

Dot extracted the official PDF text and visually inspected both exact order rows in Phase 13A. Codex Cloud’s earlier PDF request received proxy HTTP 403. The technical approvals cover exact order identity and product type only. The [verifier](../apps/web/src/features/products/copy/product-copy.verify.ts) pins the two bindings. See [Batch 33 implementation and validation](CHANGELOG.md#batch-33-implementation-and-validation).

## Batch 32 bindings and evidence

[PR #121](https://github.com/Siemiran/Siemiran/pull/121) added 25 private Persian drafts for canonical positions 330–354. Of 382 products, 310 have private drafts, 310 have linguistic approval, 310 have technical approval, and 310 have both. Zero roles are pending and 72 products lack drafts. Active overlays remain 0/382 and publication is disabled. Batch 33 has not started.

The [registry](../apps/web/src/features/products/copy/product-copy.registry.ts) stores the verbatim MLFB as a technical segment followed by a text segment containing the Persian comma, a space, and the approved NFC type label. The short description and the single paragraph of long copy are identical. Technical approval covers only the exact order identity and type. Each draft records `ai-assisted` provenance. Both approval roles record `Siemiran`, the per-product hash below, and registry timestamp `2026-12-03T15:10:07.348Z`. The authorized draft patch SHA-256 in those bindings is `ae8c10ed5d09da6b7411931d2a0ca62de534ba2ec54c141012a9a26a171b2e1d`.

The [verifier](../apps/web/src/features/products/copy/product-copy.verify.ts) binds positions 330–332 and 334–352 to [Siemens ST 70](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf). Position 333 (`6AG2223-0BD30-1XB0`) binds to [Siemens IC 12](https://cache.industry.siemens.com/dl/files/824/109747824/att_1115550/v1/IC12_EN_2023_WEB_II_202209141408233539.pdf), PDF page 564. The two SIPLUS RAIL orders at positions 353–354 bind to IC 12, PDF page 574. Only positions 341–345 also bind parsed [V20 communication ordering rows](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/communication). The approval records attribute PDF parsing and visual inspection to Phase 3. This reconciliation transcribes those bindings without a new source inspection.

| Position | Exact MLFB | Product ID | Variant | Approved Persian type | PDF page and locator | V20 Table 1 row | Hash for both roles |
|---:|---|---|---|---|---|---:|---|
| 330 | `6AG1221-3BD30-5XB0` | `siemens-siplus-s7-1200-sb1221-di4-24vdc-3bd30-5xb0` | `sb1221-di4-24vdc` | برد سیگنال ورودی دیجیتال | ST70 138, SB 1221 order row | — | `sha256:c694fe6621c371ce7d312fbaf2271485a1b8a54c88941d5dfacab5705815e8da` |
| 331 | `6AG1222-1AD30-5XB0` | `siemens-siplus-s7-1200-sb1222-dq4-5vdc-1ad30-5xb0` | `sb1222-dq4-5vdc` | برد سیگنال خروجی دیجیتال | ST70 146, SB 1222 article col. 1 | — | `sha256:f8b827c7f5dbfe19a37881d4a6e0a90b8fad36445371d2d06dd7295f727c19b9` |
| 332 | `6AG1222-1BD30-5XB0` | `siemens-siplus-s7-1200-sb1222-dq4-24vdc-1bd30-5xb0` | `sb1222-dq4-24vdc` | برد سیگنال خروجی دیجیتال | ST70 146, SB 1222 article col. 2 | — | `sha256:1ba2566aa20c16edd326f3a85b70f8a6b4612324c1c7a36b7b9dda115731d282` |
| 333 | `6AG2223-0BD30-1XB0` | `siemens-siplus-s7-1200-sb1223-di2-dq2-rail-0bd30-1xb0` | `sb1223-di2-do2-standard` | برد سیگنال ورودی و خروجی دیجیتال | IC12 564, SB 1223 RAIL order row | — | `sha256:56e97956d96c4fdb4dd95297159d1bb7905d955d9f0b0da1b4e7076b41472f96` |
| 334 | `6AG1223-0BD30-4XB0` | `siemens-siplus-s7-1200-sb1223-di2-dq2-24vdc-0bd30-4xb0` | `sb1223-di2-do2-standard` | برد سیگنال ورودی و خروجی دیجیتال | ST70 152, SB 1223 order 1 | — | `sha256:ad1d763bd1906bdddc8fcb32354ceaa7f76dfb8b22fed7530725787c3fe8a413` |
| 335 | `6AG1223-0BD30-5XB0` | `siemens-siplus-s7-1200-sb1223-di2-dq2-24vdc-0bd30-5xb0` | `sb1223-di2-do2-standard` | برد سیگنال ورودی و خروجی دیجیتال | ST70 152, SB 1223 order 2 | — | `sha256:ad10b206de7198dd3abc815d7affab9e64c02ead8ab24fdda72fd3b189c15914` |
| 336 | `6AG1223-3AD30-5XB0` | `siemens-siplus-s7-1200-sb1223-di2-dq2-5vdc-3ad30-5xb0` | `sb1223-di2-do2-5vdc` | برد سیگنال ورودی و خروجی دیجیتال | ST70 152, SB 1223 order 3 | — | `sha256:55b50309d47512ac9fb9fef21466c370f2c1ff3f8851ebed96548f08fba688cb` |
| 337 | `6AG1223-3BD30-5XB0` | `siemens-siplus-s7-1200-sb1223-di2-dq2-24vdc-3bd30-5xb0` | `sb1223-di2-do2-24vdc` | برد سیگنال ورودی و خروجی دیجیتال | ST70 152, SB 1223 order 4 | — | `sha256:eea6c5a2c2181fc21cf971f219b91cbcec7d5c983b292083d95496adb50794a9` |
| 338 | `6AG1231-5PA30-5XB0` | `siemens-siplus-s7-1200-sb1231-ai1-rtd-5pa30-5xb0` | `sb1231-rtd` | برد سیگنال ورودی آنالوگ | ST70 184, SB 1231 RTD order row | — | `sha256:4431161941aa4ca99143400c65a08ef16da79a72530e07746e7c4b9e4ed677a2` |
| 339 | `6AG1232-4HA30-4XB0` | `siemens-siplus-s7-1200-sb1232-ao1-4ha30-4xb0` | `sb1232-ao1` | برد سیگنال خروجی آنالوگ | ST70 176, SB 1232 order 2 | — | `sha256:d23c2cd9318e907c023b0918245061f4ac68bf6b77c1e420c67f0ac95610acb3` |
| 340 | `6AG1232-4HA30-5XB0` | `siemens-siplus-s7-1200-sb1232-ao1-4ha30-5xb0` | `sb1232-ao1` | برد سیگنال خروجی آنالوگ | ST70 176, SB 1232 order 1 | — | `sha256:171f737b0663d3bf90675d18b7af32c238e32631f21dede8213507571c78142c` |
| 341 | `6ES7241-1AH32-0XB0` | `siemens-s7-1200-cm1241-rs232-1ah32-0xb0` | `cm1241-rs232` | ماژول ارتباطی | ST70 200, CM 1241 ordering data | 1 | `sha256:653e014e2eece456ace62f023c3224f54de088972a7248b50d99c930bf7cf9a0` |
| 342 | `6ES7241-1CH32-0XB0` | `siemens-s7-1200-cm1241-rs422-485-1ch32-0xb0` | `cm1241-rs422-485` | ماژول ارتباطی | ST70 200, CM 1241 ordering data | 2 | `sha256:e5d1195b1d1ca4b76640c7380957f5cfcd695af5b91eb9fd913d44c1ab3f3592` |
| 343 | `6GK7242-5DX30-0XE0` | `siemens-s7-1200-cm1242-5-5dx30-0xe0` | `cm1242-5` | ماژول ارتباطی | ST70 203, CM 1242-5 ordering data | 4 | `sha256:ee90141a6de36960b75de30ac78ff7e0238268224a67b6796f2d8bc40dcc24bb` |
| 344 | `3RK7243-2AA30-0XB0` | `siemens-s7-1200-cm1243-2-2aa30-0xb0` | `cm1243-2` | ماژول ارتباطی | ST70 206, CM 1243-2 ordering data | 5 | `sha256:0b06fa83469441596e993a581712245170772b78d63acec95594f934206697de` |
| 345 | `6GK7243-5DX30-0XE0` | `siemens-s7-1200-cm1243-5-5dx30-0xe0` | `cm1243-5` | ماژول ارتباطی | ST70 209, CM 1243-5 ordering data | 3 | `sha256:6082381a7ef8f915bb931bb9270e257c5277b028af626644908606b7314e9ad2` |
| 346 | `6AG1241-1AH32-4XB0` | `siemens-siplus-s7-1200-cm1241-rs232-1ah32-4xb0` | `cm1241-rs232` | ماژول ارتباطی | ST70 223, CM 1241 order 3 | — | `sha256:ccf58392a2a17fbede9dee3d35551833de840f12ef486ca258c731d1046151a4` |
| 347 | `6AG1241-1CH32-4XB0` | `siemens-siplus-s7-1200-cm1241-rs422-485-1ch32-4xb0` | `cm1241-rs422-485` | ماژول ارتباطی | ST70 223, CM 1241 order 4 | — | `sha256:ee035f5e2a03c131c471760c08086f6397d39cd1fa2ae2d734eeefe15d626435` |
| 348 | `6AG1242-5DX30-2XE0` | `siemens-siplus-s7-1200-cm1242-5-5dx30-2xe0` | `cm1242-5` | ماژول ارتباطی | ST70 226, CM 1242-5 order | — | `sha256:ca5e2d1ca64300e3b44d8af048e07d7419521b9b6dfcebb7185f7f839c829d0f` |
| 349 | `6AG1243-2AA30-7XB0` | `siemens-siplus-s7-1200-cm1243-2-2aa30-7xb0` | `cm1243-2` | ماژول ارتباطی | ST70 227, CM 1243-2 order | — | `sha256:83e9bbd1519bd4cb0bba1f0760c4a98c970ec6947841cf310a3e541d563995a1` |
| 350 | `6AG1243-5DX30-2XE0` | `siemens-siplus-s7-1200-cm1243-5-5dx30-2xe0` | `cm1243-5` | ماژول ارتباطی | ST70 228, CM 1243-5 order | — | `sha256:a133fa2d8b4bfa7257b7267101133adc5771209c44c2549d7d35f08d824125a6` |
| 351 | `6AG1241-1AH32-2XB0` | `siemens-siplus-s7-1200-cm1241-rs232-1ah32-2xb0` | `cm1241-rs232` | ماژول ارتباطی | ST70 223, CM 1241 order 1 | — | `sha256:8455beb2d4838f3b0dae372afd9af5119a2f854b8e7cd20469227e170f7e11d3` |
| 352 | `6AG1241-1CH32-2XB0` | `siemens-siplus-s7-1200-cm1241-rs422-485-1ch32-2xb0` | `cm1241-rs422-485` | ماژول ارتباطی | ST70 223, CM 1241 order 2 | — | `sha256:d4f462c63daec1ede4c5019444c5f01f6f60ff553b7ef65fff9dc1004b0dcbca` |
| 353 | `6AG2241-1AH32-1XB0` | `siemens-siplus-s7-1200-cm1241-rs232-rail-1ah32-1xb0` | `cm1241-rs232` | ماژول ارتباطی | IC12 574, CM 1241 RAIL col. 1 | — | `sha256:eb9090636a062f2aafdb6142fe3717f7cbccd23ff92132165d2052d0ace9a147` |
| 354 | `6AG2241-1CH32-1XB0` | `siemens-siplus-s7-1200-cm1241-rs422-485-rail-1ch32-1xb0` | `cm1241-rs422-485` | ماژول ارتباطی | IC12 574, CM 1241 RAIL col. 2 | — | `sha256:adeafc73680fc895f1211fd4456f8891a38223577196923dc78b628910a8fd93` |

See the [implementation and validation record](CHANGELOG.md#batch-32-implementation-and-validation).

<a id="2026-12-01---batch-31-private-product-copy-checkpoint-current-state"></a>

## 2026-12-01 - Batch 31 Private Product-copy Checkpoint (Historical Snapshot)

[PR #119](https://github.com/Siemiran/Siemiran/pull/119) merged as `a44db5a18a2fac44fd71f11829e93bd2bd4b97cf`. See
[CHANGELOG.md](CHANGELOG.md#2026-12-01---pr-119-complete-batch-31-private-drafts-and-dual-approvals) for the merge identity, scope, and timings.

The 25 classic S7-1200 signal-module and signal-board drafts occupy production
positions 305–329. Each `ai-assisted` draft has identical short and single-paragraph
long copy. The first segment contains the verbatim `technical` MLFB. The second
is a `text` segment containing a Persian comma, one space, and the NFC label
shown below. Linguistic approval covers the exact wording, punctuation, and
segmentation.

### Batch 31 bindings and stored approval hashes

| Position | Exact MLFB | Stable Product ID | Canonical variant | Classic source / index | Approved Persian type label | Stored approval hash | Ordering evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 305 | `6ES7234-4HE32-0XB0` | `siemens-s7-1200-sm1234-4HE320XB0` | `analog-io` | SM / 25 | ماژول سیگنال ورودی و خروجی آنالوگ | `sha256:ec0d9527417ee051136ac0b64c2ae9e99ee9a837fd8c330e79b45da1768ceede` | V20 Table 1, row 21 + SM 1234 specifications Table 1, Article number |
| 306 | `6AG1221-1BF32-4XB0` | `siemens-6ag12211bf324xb0` | `digital-input` | SM / 26 | ماژول سیگنال ورودی دیجیتال | `sha256:9530de49bbe33bdc627278e7dc1fa7a1790057440a801de6f16a4091a0942401` | ST 70 2025 p. 3/70, row 1 |
| 307 | `6AG1221-1BH32-4XB0` | `siemens-6ag12211bh324xb0` | `digital-input` | SM / 27 | ماژول سیگنال ورودی دیجیتال | `sha256:21d1b5207af5760be5ea7e7bb240142b77261727af2084c20da8bf789ba1b11d` | ST 70 2025 p. 3/70, row 3 |
| 308 | `6AG1222-1BF32-4XB0` | `siemens-6ag12221bf324xb0` | `digital-output` | SM / 28 | ماژول سیگنال خروجی دیجیتال | `sha256:10b112eb1255a6527bd2461fef00686fa2b0cd8f3962dc1614aed897106f7b0c` | ST 70 2025 p. 3/74, row 1 |
| 309 | `6AG1222-1BH32-4XB0` | `siemens-6ag12221bh324xb0` | `digital-output` | SM / 29 | ماژول سیگنال خروجی دیجیتال | `sha256:6e7954550be3ea85541edfb4368d6b0548ae173aafb4dbf0dad124fa958be06a` | ST 70 2025 p. 3/74, row 3 |
| 310 | `6AG1222-1HF32-4XB0` | `siemens-6ag12221hf324xb0` | `digital-output` | SM / 30 | ماژول سیگنال خروجی دیجیتال | `sha256:a63b7b6d9587800fd8c40c6d3d629243f7241f45d75428ba88ae5e382e39ad6d` | ST 70 2025 p. 3/74, row 5 |
| 311 | `6AG1222-1HH32-4XB0` | `siemens-6ag12221hh324xb0` | `digital-output` | SM / 31 | ماژول سیگنال خروجی دیجیتال | `sha256:1bfa43b157174480e3ff0c671bfd4170b34da3dcb03e9ef7be2c499f880899e7` | ST 70 2025 p. 3/74, row 9 |
| 312 | `6AG1222-1XF32-4XB0` | `siemens-6ag12221xf324xb0` | `digital-output` | SM / 32 | ماژول سیگنال خروجی دیجیتال | `sha256:489103c6202108c979cfafc512b41c74e9efd759b5bbc151dffa9d964e2c2130` | ST 70 2025 p. 3/74, row 7 |
| 313 | `6AG1223-1BH32-4XB0` | `siemens-6ag12231bh324xb0` | `digital-io` | SM / 33 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:11035262897100ff9cc9b9f68c3d40cdec582bafb7f83ec3f444ff0738167e6c` | ST 70 2025 p. 3/80, row 1 |
| 314 | `6AG1223-1BL32-4XB0` | `siemens-6ag12231bl324xb0` | `digital-io` | SM / 34 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:e6ac2574106e25573bda9e36b23fd11309a8522338fb095f3269b90f21dc6c24` | ST 70 2025 p. 3/80, row 3 |
| 315 | `6AG1223-1PH32-4XB0` | `siemens-6ag12231ph324xb0` | `digital-io` | SM / 35 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:f0c5e0ba3b2b7686aa775267f43ea361f9a53fc9cff4e6ea97469f4531a75187` | ST 70 2025 p. 3/80, row 5 |
| 316 | `6AG1223-1PL32-4XB0` | `siemens-6ag12231pl324xb0` | `digital-io` | SM / 36 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:2948d6f08a77daae3e40562ff9b1a1907d12c9495dad3685c73b8ff4817a1e00` | ST 70 2025 p. 3/80, row 7 |
| 317 | `6AG1223-1QH32-4XB0` | `siemens-6ag12231qh324xb0` | `digital-io` | SM / 37 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:500b182a62d29bcdce72d06ee6d92e84731d5a4f64873b061c56fcc763dde3da` | ST 70 2025 p. 3/80, row 9 |
| 318 | `6ES7221-3BD30-0XB0` | `siemens-s7-1200-sb1221-di4-24vdc-200khz-3bd30-0xb0` | `sb1221-di4-24vdc` | SB / 0 | برد سیگنال ورودی دیجیتال | `sha256:66d76bdf80a226d71542785022ea1d55fa693e4ade5ee065558415548fa0923e` | V20 Table 2, row 1 |
| 319 | `6ES7221-3AD30-0XB0` | `siemens-s7-1200-sb1221-di4-5vdc-200khz-3ad30-0xb0` | `sb1221-di4-5vdc` | SB / 1 | برد سیگنال ورودی دیجیتال | `sha256:a916ffd59bedc0d30aca00fe8adf78b6ef94d2330ca0bc372a1462c97474dc20` | V20 Table 2, row 2 |
| 320 | `6ES7222-1BD30-0XB0` | `siemens-s7-1200-sb1222-dq4-24vdc-200khz-1bd30-0xb0` | `sb1222-dq4-24vdc` | SB / 2 | برد سیگنال خروجی دیجیتال | `sha256:1f1535e71dfd69dccbfec3323c5d045a2307b1edf9484af0ff1d0e6a07031e7d` | V20 Table 2, row 3 |
| 321 | `6ES7222-1AD30-0XB0` | `siemens-s7-1200-sb1222-dq4-5vdc-200khz-1ad30-0xb0` | `sb1222-dq4-5vdc` | SB / 3 | برد سیگنال خروجی دیجیتال | `sha256:10a4adef6660e3108f3b84931004dda329911b620f98c0d6299c573049919b41` | V20 Table 2, row 4 |
| 322 | `6ES7223-0BD30-0XB0` | `siemens-s7-1200-sb1223-di2-do2-0bd30-0xb0` | `sb1223-di2-do2-standard` | SB / 4 | برد سیگنال ورودی و خروجی دیجیتال | `sha256:7dd974fe0dccf70791346586977614fc024dc2edca368d8e6a89467c63fc337c` | V20 Table 2, row 5 |
| 323 | `6ES7223-3BD30-0XB0` | `siemens-s7-1200-sb1223-di2-do2-24vdc-200khz-3bd30-0xb0` | `sb1223-di2-do2-24vdc` | SB / 5 | برد سیگنال ورودی و خروجی دیجیتال | `sha256:1c439449f9048593eb97c9ff8c3d4f9330e46d15adb9efa458bcc755b80c0cf6` | V20 Table 2, row 6 |
| 324 | `6ES7223-3AD30-0XB0` | `siemens-s7-1200-sb1223-di2-do2-5vdc-200khz-3ad30-0xb0` | `sb1223-di2-do2-5vdc` | SB / 6 | برد سیگنال ورودی و خروجی دیجیتال | `sha256:e617365a937b290692a42a9a100967212d7ca1a1401797ef64d927356c700eee` | V20 Table 2, row 7 |
| 325 | `6ES7231-4HA30-0XB0` | `siemens-s7-1200-sb1231-ai1-4ha30-0xb0` | `sb1231-ai1` | SB / 7 | برد سیگنال ورودی آنالوگ | `sha256:57e06543972e0afca44a1d4b0b18d696613f3bdc9602f1294a245589f93e9c5b` | V20 Table 2, row 9 |
| 326 | `6ES7231-5PA30-0XB0` | `siemens-s7-1200-sb1231-ai1-rtd-5pa30-0xb0` | `sb1231-rtd` | SB / 8 | برد سیگنال ورودی آنالوگ | `sha256:6546638b48ec828994d5c971f2b4c5691cdde5666314afa4c6475a3a69f29fac` | V20 Table 2, row 11 |
| 327 | `6ES7231-5QA30-0XB0` | `siemens-s7-1200-sb1231-ai1-tc-5qa30-0xb0` | `sb1231-thermocouple` | SB / 9 | برد سیگنال ورودی آنالوگ | `sha256:40a579a1819e1341e0a16fbeb0b3e47c78a76233ffb466a1f4e967adec11d98b` | V20 Table 2, row 10 |
| 328 | `6ES7232-4HA30-0XB0` | `siemens-s7-1200-sb1232-ao1-4ha30-0xb0` | `sb1232-ao1` | SB / 10 | برد سیگنال خروجی آنالوگ | `sha256:4f23b256352daa74644994c9d5c0fe767c956463a45179f2bd3ba6df9552cd40` | V20 Table 2, row 8 |
| 329 | `6AG1221-3AD30-5XB0` | `siemens-siplus-s7-1200-sb1221-di4-5vdc-3ad30-5xb0` | `sb1221-di4-5vdc` | SB / 11 | برد سیگنال ورودی دیجیتال | `sha256:9e52704a93ca7530df19e412360d8a43844426dbce45b30ffeafd27d279dafdf` | ST 70 2025 p. 3/72, row 1 |

### Batch 31 evidence and access limits

- Parsed [classic S7-1200 V20 ordering tables](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/signal-modules-sms-signal-boards-sbs-and-battery-boards-bbs)
  support the exact `6ES7234-4HE32-0XB0` at position 305 (Table 1, data row 21)
  and the eleven SIMATIC signal boards at positions 318–328 (Table 2). The
  [SM 1234 specifications](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/technical-specifications/analog-signal-modules-sms/sm-1234-analog-input/output-module-specifications?contentId=W3qNbVVXroXEd5FBjwpYYA)
  corroborate the newer order in Table 1, Article number. Batch 30's older
  `6ES7234-4HE30-0XB0` remains at position 304.
- Parsed ordering rows from the indexed [Siemens ST 70 2025 PDF](https://support.industry.siemens.com/cs/attachments/109744167/simatic-st70-complete-english-2025.pdf)
  support the twelve exact SIPLUS `-4XB0` signal-module orders at positions
  306–317 and the `6AG1221-3AD30-5XB0` SIPLUS board at position 329. The board
  at 319 is the separate SIMATIC `6ES7221-3AD30-0XB0` order. The direct ST 70
  2025 HEAD request returned HTTP 403, and the 2024
  mirror returned HTTP 404. Visual inspection was
  **NOT OBSERVED**.
- Positions 325–327 preserve the three analog-input board IDs and variants
  with the same general analog-input label. Positions 304 and 330 fall
  outside Batch 31.

Search indexing located the sources. Row locators are one-based data rows
excluding headers. Technical approval covers exact order identity and supported
product type only.

### Batch 31 approvals and state

`2026-12-01T18:38:08.483Z` is the UTC registry recording time for 25
linguistic and 25 technical approval records under `Siemiran`. Both roles bind
the stored hash for each order and cite the supplied review of draft
`d45505605bcea58ad044715724305a9ac6f99d94`. GitHub showed zero submitted reviews at merge.

Approval recording preserved all 285 draft payloads, provenance values, hashes,
and registry positions, along with all 520 earlier review records. All 25 text
mutations and all 25 segment-kind mutations made both approvals stale.

Batches 01–31 are complete privately. The catalog contains 382 Products
(186 S7-1200 and 196 S7-300), with 285 private drafts, 285 current approvals
per role, 285 current dual approvals, zero pending roles, and 97 products
without drafts. Activation remains invalid at `285/285/97` (drafts, dual
approvals, missing drafts). Capability is absent, active overlays are 0/382,
and publication is disabled. All 764 public FA/EN Product copy resolutions
remain canonical English/LTR. Launch requires 382/382 current dual approvals
and separate authorization.

Technical-token overrides remain `10/20/7` (Products, assignments, unique
strings), with an empty global allowlist. The eleven public lifecycle omissions
and the separate S7-300 provenance classification (185 verified and 11
explicitly unverified) remain in effect.

Batch 31 covered 25 products. The standard batch size remains undecided.
Batch 32 remains unstarted and its selection, readiness, and scope require
separate authorization. The dedicated completed-copy website inspection remains
pending, and Admin Panel and Automation remain gated.

**PASS (REUSED)** — `validate:product-copy`, focused ESLint, standalone
TypeScript (`--noEmit --incremental false`), and the production build passed
on the first approval-stage attempt at `aed6fa5a93e413f761dde6c41331bb229f854d4d`.
Standalone TypeScript ran before the build, which generated 774/774 static pages.
The reviewed head and implementation squash share tree
`438b998ab4c124f7ec677f8f4be4d383f812abe1`. Application content is unchanged by
this documentation reconciliation. Reported timings and the two corrected
draft-stage validator failures are in [CHANGELOG.md](CHANGELOG.md#2026-12-01---pr-119-complete-batch-31-private-drafts-and-dual-approvals).

Implementation remote CI is separate. The approved head and squash each had
aggregate `pending` with zero status contexts, check runs, and Actions runs.
A remote CI pass was **NOT OBSERVED**.

<a id="2026-12-01---batch-30-private-product-copy-checkpoint-current-state"></a>

## 2026-12-01 - Batch 30 Private Product-copy Checkpoint (Historical Snapshot)

[PR #117](https://github.com/Siemiran/Siemiran/pull/117) merged as `c11a5e4e983761a229149a9ed5229009144f5a3f`. See
[CHANGELOG.md](CHANGELOG.md#2026-12-01---pr-117-complete-batch-30-private-drafts-and-dual-approvals) for the merge identity, scope, and timings.

The 25 classic S7-1200 signal-module drafts occupy production positions 280–304.
Each `ai-assisted` draft has identical short and single-paragraph long copy.
The first segment contains the verbatim `technical` MLFB. The second is a
`text` segment containing a Persian comma, one space, and the NFC label shown
below. Linguistic approval covers the exact wording, punctuation, and segmentation.

### Batch 30 bindings and stored approval hashes

| Position | Exact MLFB | Stable Product ID | Canonical variant | Classic SM source index | Approved Persian type label | Stored approval hash | Evidence / verifier row |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 280 | `6ES7221-1BF32-0XB0` | `siemens-s7-1200-sm1221-8` | `digital-input` | 0 | ماژول سیگنال ورودی دیجیتال | `sha256:976ad196444d17cdcf961ecadef5675f2826948064b8d499139f5f903acc3ba8` | A / 1 |
| 281 | `6ES7221-1BH32-0XB0` | `siemens-s7-1200-sm1221-16` | `digital-input` | 1 | ماژول سیگنال ورودی دیجیتال | `sha256:fbcc7f37b9a96679fa44c48df9594861662be0cb7cedac44237217ad531cec7c` | A / 2 |
| 282 | `6ES7222-1HF32-0XB0` | `siemens-s7-1200-sm1222-1HF320XB0` | `digital-output` | 2 | ماژول سیگنال خروجی دیجیتال | `sha256:b518586ff8ba9238ec6dd4f3b901e76ff3faff634087d20545f5f6c56336afba` | A / 6 |
| 283 | `6ES7222-1XF32-0XB0` | `siemens-s7-1200-sm1222-1XF320XB0` | `digital-output` | 3 | ماژول سیگنال خروجی دیجیتال | `sha256:10c2a026ff2c382bef8aa16b915a2c50a44868a1be6dc6800640119d547839fd` | A / 7 |
| 284 | `6ES7222-1HH32-0XB0` | `siemens-s7-1200-sm1222-1HH320XB0` | `digital-output` | 4 | ماژول سیگنال خروجی دیجیتال | `sha256:4b1b87d2170813fabda516ff3172a9b43ceace81aae22db610bc54858c6d2ff9` | A / 8 |
| 285 | `6ES7222-1BF32-0XB0` | `siemens-s7-1200-sm1222-1BF320XB0` | `digital-output` | 5 | ماژول سیگنال خروجی دیجیتال | `sha256:6ca502debdc28565dc427f51f0984c8ce934eed99a4e74006ccffe8ef877f270` | A / 3 |
| 286 | `6ES7222-1BH32-0XB0` | `siemens-s7-1200-sm1222-1BH320XB0` | `digital-output` | 6 | ماژول سیگنال خروجی دیجیتال | `sha256:7bd4fe8cb4f73616d0a2b9c9e2da86e525685b47622001db1475962f0dbdf18c` | A / 4 |
| 287 | `6ES7222-1BH32-1XB0` | `siemens-s7-1200-sm1222-1BH321XB0` | `digital-output` | 7 | ماژول سیگنال خروجی دیجیتال | `sha256:d32c5fe74f6fc89d455a818ed5a34c18a4bcfca89b5b5487ed1b8d798df1b059` | A / 5 |
| 288 | `6ES7223-1BH32-0XB0` | `siemens-s7-1200-sm1223-1BH320XB0` | `digital-io` | 8 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:ec91baa7f79fb0538cfeb937d144c2d7cadcb1dd3a0c42c420ef0e5204f4e4cd` | A / 9 |
| 289 | `6ES7223-1BL32-0XB0` | `siemens-s7-1200-sm1223-1BL320XB0` | `digital-io` | 9 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:d05e634882b0147a457fd64afe3fe7002832db0449edd6a7ee8139747a37b3a6` | A / 10 |
| 290 | `6ES7223-1PH32-0XB0` | `siemens-s7-1200-sm1223-1PH320XB0` | `digital-io` | 10 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:f5430d3db9a17b7de5f8660f2b3ca0d18e964bb424a9384a041836b3270d7cb2` | A / 12 |
| 291 | `6ES7223-1PL32-0XB0` | `siemens-s7-1200-sm1223-1PL320XB0` | `digital-io` | 11 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:f5f0b91fb15e2e05ed5bacb69575a063d667123ae7d856051f2e185ea2ecf18f` | A / 13 |
| 292 | `6ES7223-1QH32-0XB0` | `siemens-s7-1200-sm1223-1QH320XB0` | `digital-io` | 12 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:f48a5d0b3a28025486de753cb4e3090a531dd2649e1705da187a716be868de06` | A / 14 |
| 293 | `6ES7223-1BL32-1XB0` | `siemens-s7-1200-sm1223-1BL321XB0` | `digital-io` | 13 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:af75c84dd96c2f09e54ee5174a374da5b4645165df7aae07c06f6596eebcdb3e` | A / 11 |
| 294 | `6ES7226-6BA32-0XB0` | `siemens-s7-1200-sm1226-fdi16` | `fail-safe-input` | 14 | ماژول سیگنال ورودی دیجیتال ایمن در برابر خطا | `sha256:82602581976e9c08d2d272fdf23f289354fd9e3e39d44310c7639ae1ad82abfa` | B / 1 |
| 295 | `6ES7226-6DA32-0XB0` | `siemens-s7-1200-sm1226-fdq4` | `fail-safe-output` | 15 | ماژول سیگنال خروجی دیجیتال ایمن در برابر خطا | `sha256:e3ded85e2680024615c72d21a82cf4ac48e63b12285f167d04555d8368965cb3` | B / 2 |
| 296 | `6ES7226-6RA32-0XB0` | `siemens-s7-1200-sm1226-fdq2-relay` | `fail-safe-output` | 16 | ماژول سیگنال خروجی دیجیتال ایمن در برابر خطا | `sha256:d477ea60a3da0b7288058ac83dd6e932028f7c162aa2ef57a3bfb154195e5f50` | B / 3 |
| 297 | `6ES7231-4HD32-0XB0` | `siemens-s7-1200-sm1231-4HD320XB0` | `analog-input` | 17 | ماژول سیگنال ورودی آنالوگ | `sha256:74cbef9d5caf0054e73d83476ee49247e9725d31a941efa8a11865b258f9f993` | A / 15 |
| 298 | `6ES7231-4HF32-0XB0` | `siemens-s7-1200-sm1231-4HF320XB0` | `analog-input` | 18 | ماژول سیگنال ورودی آنالوگ | `sha256:d900270f972d859ac329053e990da616aeaee07e846e01cbe22e64ac1a476ffc` | A / 16 |
| 299 | `6ES7231-5ND32-0XB0` | `siemens-s7-1200-sm1231-5ND320XB0` | `analog-input` | 19 | ماژول سیگنال ورودی آنالوگ | `sha256:ae17833f851a657ec8b883d528fc68089bd2ab7a5adbcd3f27ffc6f097bbc3c1` | A / 17 |
| 300 | `6ES7231-5PD32-0XB0` | `siemens-s7-1200-sm1231-5PD320XB0` | `analog-input` | 20 | ماژول سیگنال ورودی آنالوگ | `sha256:bd538c99b26625eea4189c3a52633fc3a187075032852704cf09552318752173` | A / 24 |
| 301 | `6ES7231-5QF32-0XB0` | `siemens-s7-1200-sm1231-5QF320XB0` | `analog-input` | 21 | ماژول سیگنال ورودی آنالوگ | `sha256:f1a65934c55f182b3edb80cb76d46ae4fd8e23e1463822542c3a4ef0d9d51504` | A / 23 |
| 302 | `6ES7232-4HB32-0XB0` | `siemens-s7-1200-sm1232-4HB320XB0` | `analog-output` | 22 | ماژول سیگنال خروجی آنالوگ | `sha256:b2a8049ee36fc1d85132ffa1142aba045b63480f6c2eb6bc5ceaebc1c55ab307` | A / 19 |
| 303 | `6ES7232-4HD32-0XB0` | `siemens-s7-1200-sm1232-4HD320XB0` | `analog-output` | 23 | ماژول سیگنال خروجی آنالوگ | `sha256:49018b73ab65739808449f29e17514b5e0578a10db47ae00070ff4dfb4c7bebd` | A / 20 |
| 304 | `6ES7234-4HE30-0XB0` | `siemens-s7-1200-sm1234-4HE300XB0` | `analog-io` | 24 | ماژول سیگنال ورودی و خروجی آنالوگ | `sha256:54813c82644c800b203d189f1f7b0e86baebf0471656d2e25e51e5460fa16435` | C / 17 |

### Batch 30 evidence and access limits

- **A** covers positions 280–293 and 297–303. Evidence is parsed HTML from
  [Classic S7-1200 V20 Signal modules, Table 1](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/signal-modules-sms-signal-boards-sbs-and-battery-boards-bbs).
  Table locators are one-based data rows. The `-0XB0` and `-1XB0` orders have
  separate rows. Positions 300 and 301 retain their own `5PD32` and `5QF32`
  orders and general analog-input labels.
- **B** covers the three SM 1226 orders at positions 294–296 using parsed HTML
  from [Classic S7-1200 V20 Fail-safe signal modules, Table 1](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/fail-safe-signal-modules-sm).
  The labels identify fail-safe product type only, with no safety rating,
  certification, or suitability claim.
- **C** records the exact older `6ES7234-4HE30-0XB0` order and case-sensitive
  ID `siemens-s7-1200-sm1234-4HE300XB0` at position 304. The verifier retains
  locator `C / 17`. The parsed PDF evidence is
  [Siemens Product Information A5E31295273-AA, p. 1, Old order number column](https://support.industry.siemens.com/cs/attachments/68329511/S7-1200_SM_update_product_info_en-US_en-US.pdf),
  where the order is printed as `6ES7 234-4HE30-0XB0`.
  Parsed HTML from [Classic S7-1200 V20 S7-1200 SMs V3.0 and earlier, Table 2](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/device-exchange-and-spare-parts-compatibility/s7-1200-v3.0-and-earlier-terminal-block-spare-kits),
  data row 14, corroborates that old order.
  The PDF screenshot request returned HTTP 403.
  Visual inspection was **NOT OBSERVED**. Position 305's
  newer `6ES7234-4HE32-0XB0` remains excluded.

Search indexing located the ordering material for parsed reads. Technical
approvals cover exact order identity and supported product type only.

### Batch 30 approvals and state

`2026-12-01T17:17:45.477Z` is the UTC registry recording time for 25
linguistic and 25 technical approval records under `Siemiran`. Both roles bind
the stored hash for each order and cite the supplied review of draft
`eb56299a58805f2316a85bf9e68245a48b9e8f70`. GitHub showed zero submitted reviews at merge.

Approval recording preserved all 260 draft payloads, provenance values, hashes,
and registry positions, plus all 470 earlier review records. All 25 text
mutations and all 25 segment-kind mutations made both roles stale.

Batches 01–30 are complete privately. The catalog contains 382 Products
(186 S7-1200 and 196 S7-300), with 260 private drafts, 260 current approvals
per role, 260 current dual approvals, zero pending roles, and 122 products
without drafts. Activation remains invalid at `260/260/122` (drafts, dual
approvals, missing drafts). Capability is absent, active overlays are 0/382,
publication is disabled, and public FA/EN Product copy resolves to canonical
English/LTR. Launch requires 382/382 current dual approvals and separate
authorization.

Technical-token overrides remain `10/20/7` (Products, assignments, unique
strings), with an empty global allowlist. The eleven public lifecycle omissions
and the separate S7-300 provenance classification (185 verified and 11
explicitly unverified) remain in effect.

Batch 30 covered 25 products. The standard batch size remains undecided.
Batch 31 remains unstarted and its selection, readiness, and scope require
separate authorization. The dedicated completed-copy website inspection remains
pending, and Admin Panel and Automation remain gated.

**PASS (REUSED)** — `validate:product-copy`, focused ESLint, standalone
TypeScript (`--noEmit --incremental false`), and the production build passed
on the first approval-stage attempt at `3a9bc3bd3bc1d94f471e4a04c6f662343ea99cb3`.
Standalone TypeScript ran before the build, which generated 774/774 static pages.
The reviewed head and implementation squash share tree
`7550136f5150080710a5af30b205ef1f621e2245`. Application content is unchanged by
this documentation reconciliation. Reported timings are in [CHANGELOG.md](CHANGELOG.md#2026-12-01---pr-117-complete-batch-30-private-drafts-and-dual-approvals).

Implementation remote CI is separate. The approved head and squash each had
aggregate `pending` with zero status contexts, check runs, and Actions runs.
A remote CI pass was **NOT OBSERVED**.

<a id="2026-11-30---batch-29-private-product-copy-checkpoint-current-state"></a>

## 2026-11-30 - Batch 29 Private Product-copy Checkpoint (Historical Snapshot)

[PR #115](https://github.com/Siemiran/Siemiran/pull/115) merged as `b5f8020ff1b39011b812bcb6cdf4bb681eb69891`. See
[CHANGELOG.md](CHANGELOG.md#2026-11-30---pr-115-complete-batch-29-private-drafts-and-dual-approvals) for the squash parent, reviewed tree,
server merge time, implementation scope, and timings.

Each `ai-assisted` draft has identical short and single-paragraph long copy.
The first segment contains the verbatim `technical` MLFB. The second is a
`text` segment containing a Persian comma, one space, and the NFC label shown
below. Linguistic approval covers this exact wording, punctuation, and segmentation.

### Batch 29 bindings and stored approval hashes

| Position | Exact MLFB | Stable Product ID | Canonical variant | Source group / adapter index | Approved Persian type label | Stored approval hash | Parsed ordering row |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 255 | `6AG1215-1HG40-2XB0` | `siemens-s7-1200-cpu-siplus-1215-1hg40-2xb0` | `compact` | Classic CPU / 43 | واحد پردازش مرکزی کامپکت | `sha256:5bae3a203b64f2cdb7c4fc421b3172b42d268a5887ec8d682b733c78fe0f3a4c` | ST 70 2024, p. 3/41, SIPLUS CPU 1215C ordering data |
| 256 | `6AG1215-1HG40-4XB0` | `siemens-s7-1200-cpu-siplus-1215-1hg40-4xb0` | `compact` | Classic CPU / 44 | واحد پردازش مرکزی کامپکت | `sha256:10af8ea7dc9e4ea0bf8d7b20624dc9d3cb7eba9163c53c9eb54b6bc13223ca86` | ST 70 2024, p. 3/41, SIPLUS CPU 1215C ordering data |
| 257 | `6AG1215-1HG40-5XB0` | `siemens-s7-1200-cpu-siplus-1215-1hg40-5xb0` | `compact` | Classic CPU / 45 | واحد پردازش مرکزی کامپکت | `sha256:f267ceceaf2601fbaea842ce5196b3e2baca213ee9c97b32fd99b744204a0751` | ST 70 2024, p. 3/41, SIPLUS CPU 1215C ordering data |
| 258 | `6AG1217-1AG40-2XB0` | `siemens-s7-1200-cpu-siplus-1217-1ag40-2xb0` | `compact` | Classic CPU / 46 | واحد پردازش مرکزی کامپکت | `sha256:88a837e63b27fcaa6fc90fd3f9afbb665808c6bc08ca59688266123203eb80d8` | ST 70 2024, p. 3/47, SIPLUS CPU 1217C ordering data |
| 259 | `6AG1217-1AG40-5XB0` | `siemens-s7-1200-cpu-siplus-1217-1ag40-5xb0` | `compact` | Classic CPU / 47 | واحد پردازش مرکزی کامپکت | `sha256:4930aa2e8b934d76e6feb42bef75d0f0d770b9722bc00af78f615b765cddc08d` | ST 70 2024, p. 3/47, SIPLUS CPU 1217C ordering data |
| 260 | `6AG2212-1AE40-1XB0` | `siemens-s7-1200-cpu-siplus-rail-212-1ae40-1xb0` | `compact` | Classic CPU / 48 | واحد پردازش مرکزی کامپکت | `sha256:5631cc9ab53a2c0acd7ec4c46cb4fbcd82c9b998ee42ab93c14b19e3aa151194` | IC 12 2023, p. 6/5, SIPLUS CPU 1212C ordering data |
| 261 | `6AG2214-1AG40-1XB0` | `siemens-s7-1200-cpu-siplus-rail-214-1ag40-1xb0` | `compact` | Classic CPU / 49 | واحد پردازش مرکزی کامپکت | `sha256:3cb1f02fd2b16f42590b3f2a32730fc317ca1a2049f09ca536a74ced88ec078c` | IC 12 2023, p. 6/9, SIPLUS CPU 1214C ordering data |
| 262 | `6ES7222-5BH50-0XB0` | `siemens-s7-1200-g2-sm1222-16do` | `digital-output` | G2 signal module / 0 | ماژول سیگنال خروجی دیجیتال | `sha256:35283248d8b1eb00ae3e6df07b092ee2b0163ea0997784a4dc7c52870bd8067b` | G2 V4.1 §B.2, p. 498 and Siemens HTML Signal modules Table 1 · PDF/HTML data rows `2/2` |
| 263 | `6ES7222-5HH50-0XB0` | `siemens-s7-1200-g2-sm1222-16relay` | `digital-output` | G2 signal module / 1 | ماژول سیگنال خروجی دیجیتال | `sha256:24a88b71d638ba8eb48b99bfbf9cd6200d683ce3b44d3ac994dab3c92c747c72` | G2 V4.1 §B.2, p. 498 and Siemens HTML Signal modules Table 1 · PDF/HTML data rows `3/3` |
| 264 | `6ES7223-5BH50-0XB0` | `siemens-s7-1200-g2-sm1223-8di8do` | `digital-io` | G2 signal module / 2 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:f007566794004079d05ebcfa2de0b9111158815a56eb5e1b3d129b6648343474` | G2 V4.1 §B.2, p. 498 and Siemens HTML Signal modules Table 1 · PDF/HTML data rows `4/4` |
| 265 | `6ES7223-5PH50-0XB0` | `siemens-s7-1200-g2-sm1223-8di8relay` | `digital-io` | G2 signal module / 3 | ماژول سیگنال ورودی و خروجی دیجیتال | `sha256:0333b316eda478560fc28c211365a18a74736b7cc2a2c9bfdc8cd1b6063ccbb3` | G2 V4.1 §B.2, p. 498 and Siemens HTML Signal modules Table 1 · PDF/HTML data rows `5/5` |
| 266 | `6ES7231-4HF50-0XB0` | `siemens-s7-1200-g2-sm1231-8ai` | `analog-input` | G2 signal module / 4 | ماژول سیگنال ورودی آنالوگ | `sha256:54d723009e283168c1f83ed49a58cf918f8a2c2640f573b754c26f4537517bca` | G2 V4.1 §B.2, p. 498 and Siemens HTML Signal modules Table 1 · PDF/HTML data rows `9/6` |
| 267 | `6ES7231-5QF50-0XB0` | `siemens-s7-1200-g2-sm1231-5QF500XB0` | `analog-input` | G2 signal module / 5 | ماژول سیگنال ورودی آنالوگ | `sha256:60f68feb43401d712fee4501e7274a74980f9438b122ec88c1ab241482398b56` | G2 V4.1 §B.2, p. 498 and Siemens HTML Signal modules Table 1 · PDF/HTML data rows `12/9` |
| 268 | `6ES7231-5PD50-0XB0` | `siemens-s7-1200-g2-sm1231-4ai-rtd` | `analog-input` | G2 signal module / 6 | ماژول سیگنال ورودی آنالوگ | `sha256:0ad938831300549f8056569b6dc1bf750c6a135806a99a0b92934ebcaab22994` | G2 V4.1 §B.2, p. 498 and Siemens HTML Signal modules Table 1 · PDF/HTML data rows `13/10` |
| 269 | `6ES7232-4HF50-0XB0` | `siemens-s7-1200-g2-sm1232-8ao` | `analog-output` | G2 signal module / 7 | ماژول سیگنال خروجی آنالوگ | `sha256:6dcb63fe9a8150dc7187f3c21ad5790585e3be6942457d9e7bac7e7a5dcbe8a6` | G2 V4.1 §B.2, p. 498 and Siemens HTML Signal modules Table 1 · PDF/HTML data rows `10/7` |
| 270 | `6ES7233-4HF50-0XB0` | `siemens-s7-1200-g2-sm1233-4ai4ao` | `analog-io` | G2 signal module / 8 | ماژول سیگنال ورودی و خروجی آنالوگ | `sha256:17b610aa0a640020be0e70f83eb7fd1050ce307a50ae1e265832cb9647e60ea8` | G2 V4.1 §B.2, p. 498 and Siemens HTML Signal modules Table 1 · PDF/HTML data rows `11/8` |
| 271 | `6ES7221-3BF50-0XB0` | `siemens-s7-1200-g2-sb1221-di8-24vdc` | `sb1221-di8-24vdc` | G2 signal board / 0 | برد سیگنال ورودی دیجیتال | `sha256:21b3002d65ce39d9422acdcbae70626a5a3048a7ea4cd4d878834b02693ddb1c` | G2 V4.1 §B.3, p. 499 and Siemens HTML Signal boards Table 1 · PDF/HTML data rows `1/1` |
| 272 | `6ES7222-5BF50-0XB0` | `siemens-s7-1200-g2-sb1222-dq8-24vdc` | `sb1222-dq8-24vdc` | G2 signal board / 1 | برد سیگنال خروجی دیجیتال | `sha256:a5db94f8c94f4b06827c23b96ece53a947669887633d6f4a55e3c47d61657b26` | G2 V4.1 §B.3, p. 499 and Siemens HTML Signal boards Table 1 · PDF/HTML data rows `2/2` |
| 273 | `6ES7223-7BF50-0XB0` | `siemens-s7-1200-g2-sb1223-di4-dq4-24vdc` | `sb1223-di4-dq4-24vdc` | G2 signal board / 2 | برد سیگنال ورودی و خروجی دیجیتال | `sha256:bacdc12643b137342582ac76e4196402b6d950d24355bb737dcda4041101315b` | G2 V4.1 §B.3, p. 499 and Siemens HTML Signal boards Table 1 · PDF/HTML data rows `3/3` |
| 274 | `6ES7223-7AF50-0XB0` | `siemens-s7-1200-g2-sb1223-di4-dq4-5vdc` | `sb1223-di4-dq4-5vdc` | G2 signal board / 3 | برد سیگنال ورودی و خروجی دیجیتال | `sha256:50d11d3047746cd0f6ffe31458da140d5c6309cbfcf533517309923a6373c0f2` | G2 V4.1 §B.3, p. 499 and Siemens HTML Signal boards Table 1 · PDF/HTML data rows `4/4` |
| 275 | `6ES7231-4HD50-0XB0` | `siemens-s7-1200-g2-sb1231-ai4` | `sb1231-ai4` | G2 signal board / 4 | برد سیگنال ورودی آنالوگ | `sha256:3b53eb5369dc72e5129488bcd6d684dda501530c83af602c464bd78260ff9108` | G2 V4.1 §B.3, p. 499 and Siemens HTML Signal boards Table 1 · PDF/HTML data rows `5/5` |
| 276 | `6ES7231-5PB50-0XB0` | `siemens-s7-1200-g2-sb1231-rtd-ai2` | `sb1231-rtd-ai2` | G2 signal board / 5 | برد سیگنال ورودی آنالوگ | `sha256:0f9563aa2d84eabc98d6e6572755db8d9919666bfd0bf5f28b4f0fab23fb4ec6` | G2 V4.1 §B.3, p. 499 and Siemens HTML Signal boards Table 1 · PDF/HTML data rows `9/9` |
| 277 | `6ES7231-5QD50-0XB0` | `siemens-s7-1200-g2-sb1231-tc-ai4` | `sb1231-tc-ai4` | G2 signal board / 6 | برد سیگنال ورودی آنالوگ | `sha256:4a914b440ef99476c022a94ca3c43e65c6f95027ca4bd3efb87e4a5c067a0383` | G2 V4.1 §B.3, p. 499 and Siemens HTML Signal boards Table 1 · PDF/HTML data rows `8/8` |
| 278 | `6ES7232-4HD50-0XB0` | `siemens-s7-1200-g2-sb1232-ao4` | `sb1232-ao4` | G2 signal board / 7 | برد سیگنال خروجی آنالوگ | `sha256:8a7be2835388c517b3c7b0b39fc1952caec5e38c7f61fc5d2913dbbbaeb4f322` | G2 V4.1 §B.3, p. 499 and Siemens HTML Signal boards Table 1 · PDF/HTML data rows `6/6` |
| 279 | `6ES7233-4HD50-0XB0` | `siemens-s7-1200-g2-sb1233-ai2-ao2` | `sb1233-ai2-ao2` | G2 signal board / 8 | برد سیگنال ورودی و خروجی آنالوگ | `sha256:003921eb0f50bffe46f5a4581b0d5bfb396389ccc7b929ce33a49a29d686c48b` | G2 V4.1 §B.3, p. 499 and Siemens HTML Signal boards Table 1 · PDF/HTML data rows `7/7` |

The source group and zero-based index identify the order in its canonical
source array. Positions 255–261 use the [classic CPU source](../apps/web/src/features/products/database/siemens/s7-1200/cpu.ts)
and [CPU adapter](../apps/web/src/features/products/database/siemens/s7-1200/cpu.adapter.ts).
Positions 262–270 use the [G2 signal-module source](../apps/web/src/features/products/database/siemens/s7-1200/g2/sm.ts)
and [signal-module adapter](../apps/web/src/features/products/database/siemens/s7-1200/sm.adapter.ts).
Positions 271–279 use the [G2 signal-board source](../apps/web/src/features/products/database/siemens/s7-1200/g2/sb.ts)
and [signal-board adapter](../apps/web/src/features/products/database/siemens/s7-1200/sb.adapter.ts).
The [registry](../apps/web/src/features/products/copy/product-copy.registry.ts),
[verifier](../apps/web/src/features/products/copy/product-copy.verify.ts), canonical sources, and reviewed
implementation agree on these bindings and stored hashes. Position 267 uses
the case-sensitive ID `siemens-s7-1200-g2-sm1231-5QF500XB0`.

### Batch 29 evidence and access limits

- Positions 255–259 use parsed ordering rows from [Siemens ST 70 2024](https://support.industry.siemens.com/cs/attachments/109744167/simatic-st70-complete-english-2024.pdf).
  Printed p. 3/41 covers CPU 1215C at 255–257 and p. 3/47 covers CPU 1217C at
  258–259. Search indexing located the sections. The direct PDF returned HTTP
  403 during readiness.
- Positions 260 and 261 use their own `6AG2` order rows in parsed
  [Siemens IC 12 2023](https://cache.industry.siemens.com/dl/files/824/109747824/att_1115550/v1/IC12_EN_2023_WEB_II_202209141408233539.pdf),
  printed pp. 6/5 (CPU 1212C) and 6/9 (CPU 1214C). Direct SiePortal reads
  exposed page shells during readiness. A later IC 12 reader request exceeded
  its size limit. Both approvals cover compact CPU type only.
- Positions 262–270 use parsed [G2 V4.1](https://cache.industry.siemens.com/dl/files/791/109997791/att_1350879/v1/S71200_G2_system_manual_en-US_en-US.pdf)
  §B.2, p. 498 and the [Siemens signal-module HTML ordering table](https://docs.tia.siemens.cloud/r/fail_safe_modules_manual_collection_enus_20/device-specific-information/s7-1200-fail-safe-modules/s7-1200-g2-programmable-logic-controller/ordering-information/signal-modules-sms),
  Table 1. Positions 271–279 use parsed §B.3, p. 499 and the
  [Siemens signal-board HTML ordering table](https://docs.tia.siemens.cloud/r/fail_safe_modules_manual_collection_enus_20/device-specific-information/s7-1200-fail-safe-modules/s7-1200-g2-programmable-logic-controller/ordering-information/signal-boards-sbs),
  Table 1. The row pairs above are one-based data rows excluding headers.
  Positions 267 and 268 are distinct analog-input signal modules. Positions
  276 and 277 are distinct analog-input signal boards. All four labels describe
  general analog input.
- G2 PDF screenshot requests returned HTTP 404 during readiness. Visual inspection
  was **NOT OBSERVED**. The evidence covers exact order identity and supported
  product type only. Channel counts, sensor subtypes, electrical and performance
  specifications, safety or rail certification, application suitability,
  compatibility, lifecycle, and availability are outside the approval scope.

### Batch 29 approvals and state

`2026-11-30T18:01:18.113Z` is the UTC registry recording time for 25
linguistic and 25 technical approval records under `Siemiran`. Both roles bind
each stored hash and cite the supplied review of draft
`bc8c599f12871d98e10808e27fc01a4247f5ec4e`. This time records registry entry.
GitHub showed zero submitted reviews at merge.

Approval recording preserved all 235 draft payloads, provenance values, hashes,
and registry positions, plus all 420 earlier review records. Each of the
25 text and 25 segment-kind mutation cases made both roles stale.

Batches 01–29 are complete privately. The catalog contains 382 Products
(186 S7-1200 and 196 S7-300), with 235 private drafts, 235 current approvals
per role, 235 current dual approvals, zero pending reviews, and 147 products
without drafts. Activation remains invalid at `235/235/147` (drafts, dual
approvals, missing drafts). Capability is absent, active overlays are 0/382,
publication is disabled, and public FA/EN Product copy resolves to canonical
English/LTR. Launch requires 382/382 current dual approvals and separate
authorization.

Technical-token overrides remain `10/20/7` (Products, assignments, unique
strings), with an empty global allowlist. The eleven public lifecycle omissions
and the separate S7-300 provenance classification (185 verified and 11
explicitly unverified) remain in effect.

Batch 29 had a scope of 25 products. The standard batch size remains undecided.
Batch 30 remains unstarted and its selection, readiness, and scope require
separate authorization. The dedicated completed-copy website inspection remains
pending, and Admin Panel and Automation remain gated.

**PASS (REUSED)** — `validate:product-copy`, focused ESLint, standalone
TypeScript (`--noEmit --incremental false`), and the production build
passed on the first approval-stage attempt at reviewed head
`4d29562487e729e7eb0794bc78322da314c184b1`. The build generated 774/774 static pages.
The reviewed head and implementation squash share tree
`2f5fdc4956960ba1b90970f3ff8ce639416dc6d3`. This reconciliation changes documentation
only. See [CHANGELOG.md](CHANGELOG.md#2026-11-30---pr-115-complete-batch-29-private-drafts-and-dual-approvals) for draft-stage
corrections and reported timings.

Implementation remote CI is separate. Both the reviewed head and squash had zero
status contexts, check runs, or Actions runs and aggregate `pending`.
A remote CI pass was **NOT OBSERVED**.

<a id="2026-11-28---batch-28-private-product-copy-checkpoint-current-state"></a>

## 2026-11-28 - Batch 28 Private Product-copy Checkpoint (Historical Snapshot)

[PR #113](https://github.com/Siemiran/Siemiran/pull/113) merged as
`6be8ba001951edd6e2de3956b7bf62d0e186c0a1`. See [CHANGELOG.md](CHANGELOG.md#2026-11-28---pr-113-complete-batch-28-private-drafts-and-dual-approvals) for the
squash parent, reviewed tree, server merge time, and implementation scope.

Each `ai-assisted` draft has identical short and single-paragraph long copy.
The first segment contains the verbatim `technical` MLFB. The second contains
a Persian comma, one space, and the NFC `text` label shown below. Linguistic
approval covers the exact wording, punctuation, NFC normalization, and MLFB
segmentation. Technical approval covers exact order identity and CPU type.

### Batch 28 bindings and stored approval hashes

| Position | Exact MLFB | Stable Product ID | Canonical variant | Approved Persian type label | Stored approval hash | Parsed ordering row |
| --- | --- | --- | --- | --- | --- | --- |
| 230 | `6ES7215-1HF40-0XB0` | `siemens-s7-1200-cpu-215-1hf40` | `fail-safe` | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:51845b0d756e0f2265685d244851f8f097f2e0319f2552b2827719a21ffbd3c6` | Classic V20 Fail-safe CPUs, Table 1 · CPU 1215FC |
| 231 | `6AG1214-1AF40-5XB0` | `siemens-s7-1200-cpu-siplus-1214-1af40-5xb0` | `fail-safe` | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:7778ee2d09b3be59f8f658cadb1e7e4f19d63ea37664443db1852dcf5169376f` | ST 70 2024, p. 3/56 · SIPLUS CPU 1214 FC |
| 232 | `6AG1214-1HF40-5XB0` | `siemens-s7-1200-cpu-siplus-1214-1hf40-5xb0` | `fail-safe` | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:01dd9c77c53f100a53c7ca112281c180f81d5056639e185d2479f857af218bda` | ST 70 2024, p. 3/56 · SIPLUS CPU 1214 FC |
| 233 | `6AG1215-1AF40-5XB0` | `siemens-s7-1200-cpu-siplus-1215-1af40-5xb0` | `fail-safe` | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:34d785dfa0c018428ddbe015ad360c9fb495c6393b7bf7f41ba199979b3b4e92` | ST 70 2024, p. 3/56 · SIPLUS CPU 1215 FC |
| 234 | `6AG1212-1AE40-2XB0` | `siemens-s7-1200-cpu-siplus-1212-1ae40-2xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:d1cdc1e04950d3040e63d42db6595685d29d44ab4a5d9e5fbb4e54849716aaa4` | ST 70 2024, p. 3/28 · SIPLUS CPU 1212C |
| 235 | `6AG1212-1AE40-4XB0` | `siemens-s7-1200-cpu-siplus-1212-1ae40-4xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:6b5991eb04337b8ce521f74df9259f8187b39197809dbd226b76cbe36aaa6e20` | ST 70 2024, p. 3/28 · SIPLUS CPU 1212C |
| 236 | `6AG1212-1BE40-2XB0` | `siemens-s7-1200-cpu-siplus-1212-1be40-2xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:6be0a3eb01e2885576c5059fa316edb398478c0f0d2fefcde768a694abc81aa3` | ST 70 2024, p. 3/28 · SIPLUS CPU 1212C |
| 237 | `6AG1212-1BE40-4XB0` | `siemens-s7-1200-cpu-siplus-1212-1be40-4xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:7f38fbe1ce1decabbee0a781e2bddb910fccc17eff37866674fdd1555f3ebf69` | ST 70 2024, p. 3/28 · SIPLUS CPU 1212C |
| 238 | `6AG1212-1HE40-2XB0` | `siemens-s7-1200-cpu-siplus-1212-1he40-2xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:c33558957cb1bcb5acbc1246c28232323294db5e35a87ad5ce280b8dcda7123a` | ST 70 2024, p. 3/29 · SIPLUS CPU 1212C |
| 239 | `6AG1212-1HE40-4XB0` | `siemens-s7-1200-cpu-siplus-1212-1he40-4xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:966d43696cc0b591197248f41520bf854f027b9c4071d4789328780a6908dd30` | ST 70 2024, p. 3/29 · SIPLUS CPU 1212C |
| 240 | `6AG1214-1AG40-2XB0` | `siemens-s7-1200-cpu-siplus-1214-1ag40-2xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:bba37e3ba23d804b83c0aabc0c763ab181b1b1bc864086a1d809cd86df9dfd83` | ST 70 2024, p. 3/33 · SIPLUS CPU 1214C |
| 241 | `6AG1214-1AG40-4XB0` | `siemens-s7-1200-cpu-siplus-1214-1ag40-4xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:6e883e061d7463eb449e692f840b008aa6bea94f21749f557da00c537b25ff5e` | ST 70 2024, p. 3/33 · SIPLUS CPU 1214C |
| 242 | `6AG1214-1AG40-5XB0` | `siemens-s7-1200-cpu-siplus-1214-1ag40-5xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:1f339d286f2ff5b5c823a8f1088af72593b9ee4296a61a5fb4eee8cca6f469fa` | ST 70 2024, p. 3/33 · SIPLUS CPU 1214C |
| 243 | `6AG1214-1BG40-2XB0` | `siemens-s7-1200-cpu-siplus-1214-1bg40-2xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:31dd89c0d790e6c7506adf033aafc70ee30f268b6095cded58c6369d5ed31b72` | ST 70 2024, p. 3/33 · SIPLUS CPU 1214C |
| 244 | `6AG1214-1BG40-4XB0` | `siemens-s7-1200-cpu-siplus-1214-1bg40-4xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:5aadfde8c87d51780c7cf727f399c5b94ff95b8478369cb3d3a132e624ac97a1` | ST 70 2024, p. 3/33 · SIPLUS CPU 1214C |
| 245 | `6AG1214-1BG40-5XB0` | `siemens-s7-1200-cpu-siplus-1214-1bg40-5xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:30cb07151a5e7b8d6ed685ad235510b1c9e8500377a356e4c47b34e4251db1c4` | ST 70 2024, p. 3/33 · SIPLUS CPU 1214C |
| 246 | `6AG1214-1HG40-2XB0` | `siemens-s7-1200-cpu-siplus-1214-1hg40-2xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:c078b412ef1bff2589941ea287f49ea169be45d8033c0eb59055bef3ebb6d4c1` | ST 70 2024, p. 3/34 · SIPLUS CPU 1214C |
| 247 | `6AG1214-1HG40-4XB0` | `siemens-s7-1200-cpu-siplus-1214-1hg40-4xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:2150ccf9c7add40cdbcaf73df7f075827fabb990b164aa4b0f14c3445c142c1d` | ST 70 2024, p. 3/34 · SIPLUS CPU 1214C |
| 248 | `6AG1214-1HG40-5XB0` | `siemens-s7-1200-cpu-siplus-1214-1hg40-5xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:bf10ba7ab80ac4d3279f33ac4d61ae51e43961e64fdcc7619eb5fec8288e5345` | ST 70 2024, p. 3/34 · SIPLUS CPU 1214C |
| 249 | `6AG1215-1AG40-2XB0` | `siemens-s7-1200-cpu-siplus-1215-1ag40-2xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:c52c2000ec3a5b58ad9983b8ab63665fd30966c5956b81e114a69c339b07f9b0` | ST 70 2024, p. 3/40 · SIPLUS CPU 1215C |
| 250 | `6AG1215-1AG40-4XB0` | `siemens-s7-1200-cpu-siplus-1215-1ag40-4xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:9cdda3d84d53774c74ec6b1ed606ca77dce271352274ada0d97b7bf54d19210d` | ST 70 2024, p. 3/40 · SIPLUS CPU 1215C |
| 251 | `6AG1215-1AG40-5XB0` | `siemens-s7-1200-cpu-siplus-1215-1ag40-5xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:39f3a02ef2a67169ed6d75b457fcae7ef57e683fbc2d5e5626533c6ff14deb33` | ST 70 2024, p. 3/40 · SIPLUS CPU 1215C |
| 252 | `6AG1215-1BG40-2XB0` | `siemens-s7-1200-cpu-siplus-1215-1bg40-2xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:dae513e8add1db5588ff1a1df9b43f670d242fac3a8066aa93473f7189b33254` | ST 70 2024, p. 3/40 · SIPLUS CPU 1215C |
| 253 | `6AG1215-1BG40-4XB0` | `siemens-s7-1200-cpu-siplus-1215-1bg40-4xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:5e2005a7768e8b6842692de90d299a71855833a0970a4695ec592c78be62f187` | ST 70 2024, p. 3/40 · SIPLUS CPU 1215C |
| 254 | `6AG1215-1BG40-5XB0` | `siemens-s7-1200-cpu-siplus-1215-1bg40-5xb0` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:b7d2cd268f109496b91e9b0607e8ee968cc34446c76fd36c1888f2e06d771557` | ST 70 2024, p. 3/40 · SIPLUS CPU 1215C |

All 25 orders come from the [classic S7-1200 CPU source](../apps/web/src/features/products/database/siemens/s7-1200/cpu.ts)
and bind to unique canonical Products in production catalog order through the
[S7-1200 CPU adapter](../apps/web/src/features/products/database/siemens/s7-1200/cpu.adapter.ts).
The [registry](../apps/web/src/features/products/copy/product-copy.registry.ts),
[verifier](../apps/web/src/features/products/copy/product-copy.verify.ts), and
reviewed PR agree on the bindings and stored hashes. The four fail-safe labels
(230–233) and 21 compact labels (234–254) describe CPU type only. Safety ratings,
certification, application suitability, compatibility, environmental or
electrical specifications, and performance are outside the approval scope.

### Batch 28 evidence and access limits

- Position 230 uses the exact CPU 1215FC order in the parsed
  [Classic V20 Fail-safe CPUs Table 1](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/fail-safe-cpus-and-signal-modules)
  HTML ordering table.
- Positions 231–254 use parsed ordering rows from
  [Siemens ST 70 2024](https://support.industry.siemens.com/cs/attachments/109744167/simatic-st70-complete-english-2024.pdf).
  Printed p. 3/56 covers the three SIPLUS fail-safe orders. Printed pp. 3/28–29
  cover SIPLUS CPU 1212C, pp. 3/33–34 cover SIPLUS CPU 1214C, and p. 3/40 covers
  SIPLUS CPU 1215C. Each `-2XB0`, `-4XB0`, and `-5XB0` suffix identifies
  its own order row.
- Search indexing located the sections. Parsed rows supplied the evidence.
  The reader returned HTTP 403 for the direct Siemens PDF and HTTP 404 for
  the older Siemens cache URL. The transfer from the
  [English edition mirror](https://dev.lp-form.com/alfa-tech/wp-content/uploads/2025/02/Siemens-catalogue-complete-english-2024.pdf)
  timed out while preparing to render the pages. Visual inspection was unavailable.

### Batch 28 approvals and state

`2026-11-28T19:46:09.708Z` is the shared UTC registry recording time for
50 separate approval records under reviewer ID `Siemiran`, one linguistic
and one technical per order. Both records bind the stored hash and cite the
supplied review of draft `9d0767a1090181746fa4a40c5c39efe13c50565e`.
The recording time is separate from GitHub reviews.

The implementation comparison preserved all 210 draft payloads, provenance
values, hashes, and registry positions, plus both review records on each of
the 185 earlier entries. All 25 text mutations and 25 segment-kind mutations
made both approvals stale.

Batches 01–28 are complete privately. The catalog contains 382 Products
(186 S7-1200 and 196 S7-300), with 210 private drafts, 210 current approvals
per role, 210 current dual approvals, zero pending roles, and 172 products
without drafts. Activation remains invalid at `210/210/172` (drafts, dual
approvals, missing drafts). Capability is absent, active overlays are 0/382,
publication is disabled, and public FA/EN Product copy resolves to canonical
English/LTR. Launch requires 382/382 current dual approvals and separate
authorization.

Technical-token overrides remain `10/20/7` (Products, assignments, unique
strings), with an empty global allowlist. The eleven public lifecycle omissions
and the separate S7-300 provenance classification (185 verified and 11
explicitly unverified) remain in effect.

Batch 28 remains a 25-product experiment. Batch 29 remains unstarted and its
product selection, readiness, and scope require separate authorization.
The dedicated completed-copy website inspection remains pending, and Admin
Panel and Automation remain gated.

**PASS (REUSED)** — The approval-stage implementation report records
`validate:product-copy`, focused ESLint, standalone TypeScript
(`--noEmit --incremental false`), and the production build all exiting `0`
on their first attempts at reviewed head
`11fade0d18bd71744382ee029f2ac1de42ddda05`. The build generated 774/774
static pages. The reviewed head and implementation squash share tree
`d097f32a5b18bcbabcacb245679571bae6f647ad`. See [CHANGELOG.md](CHANGELOG.md#2026-11-28---pr-113-complete-batch-28-private-drafts-and-dual-approvals) for the
reported timings and draft-stage corrections.

The draft, approval head, and squash had zero remote status contexts, check
runs, check suites, or Actions runs. GitHub reported aggregate `pending`
with no CI verdict.

<a id="2026-11-27---batch-27-private-product-copy-checkpoint-current-state"></a>

## 2026-11-27 - Batch 27 Private Product-copy Checkpoint (Historical Snapshot)

[PR #111](https://github.com/Siemiran/Siemiran/pull/111) merged as
`7a3525d59c26ad60105f3fa8c48900afe79118f1`. See the squash parent, reviewed
tree, server merge time, and implementation scope in [CHANGELOG.md](CHANGELOG.md#2026-11-27---pr-111-complete-batch-27-private-drafts-and-dual-approvals).

Each `ai-assisted` draft has identical short and single-paragraph long copy.
The first segment is the exact `technical` MLFB. The second is a `text` segment
with a Persian comma, one space, and the NFC label shown below. Linguistic
approval covers exact wording, punctuation, NFC, and MLFB segmentation.
Technical approval covers exact order identity and CPU type only.

| Position | Exact MLFB | Stable Product ID | Canonical variant | Approved Persian type label | Stored approval hash | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 217 | `6ES7212-1BE40-0XB0` | `siemens-s7-1200-cpu-212-1be40` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:f669a3b2781cb146904783c9df7a683940ac0aaccbf389665f04b0386216fcab` | ST 70 p. 3/9, V20 CPU Table 1 |
| 219 | `6ES7214-1HG40-0XB0` | `siemens-s7-1200-cpu-214-1hg40` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:50c20f479a513a84fbfbfd321aec1cef8b0f776434f6e92c67dbd5a99d2d3cad` | ST 70 p. 3/14, V20 CPU Table 1, datasheet p. 1 |
| 220 | `6ES7214-1BG40-0XB0` | `siemens-s7-1200-cpu-214-1bg40` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:d65c9ac9d7f8cf4ac663d0556d84e60766cc4ef47e0d57b2f6552a5034557352` | ST 70 p. 3/14, V20 CPU Table 1 |
| 222 | `6ES7215-1HG40-0XB0` | `siemens-s7-1200-cpu-215-1hg40` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:d265f196ba97cc51e924a7c01775115de4a55a05f536d502f21f2c2ae47084d4` | ST 70 p. 3/19, V20 CPU Table 1 |
| 223 | `6ES7215-1BG40-0XB0` | `siemens-s7-1200-cpu-215-1bg40` | `compact` | واحد پردازش مرکزی کامپکت | `sha256:f7c4bc28795f2cc18ff2a2a382ea6447330b269e5a7d8833b4b80889c5193da4` | ST 70 p. 3/19, V20 CPU Table 1 |
| 225 | `6ES7212-1AF40-0XB0` | `siemens-s7-1200-cpu-212-1af40` | `fail-safe` | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:f29bac4bb9fc2f9a63007e9d0f5b391c8918d9212eba2501fa2c7667a0bef4c9` | V20 Fail-safe CPU Table 1, CPU 1212FC |
| 226 | `6ES7212-1HF40-0XB0` | `siemens-s7-1200-cpu-212-1hf40` | `fail-safe` | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:726913a47d1b8c520a7ed6ff82fa0cc3029af7fd2ebea44709f418f9ec91bb1f` | V20 Fail-safe CPU Table 1, CPU 1212FC |
| 227 | `6ES7214-1AF40-0XB0` | `siemens-s7-1200-cpu-214-1af40` | `fail-safe` | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:e2fd36ae6321bf27b46f2afc6a6efb0aa5d8c3797de027c5f7a80b221b372ad7` | V20 Fail-safe CPU Table 1, CPU 1214FC |
| 228 | `6ES7214-1HF40-0XB0` | `siemens-s7-1200-cpu-214-1hf40` | `fail-safe` | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:9b202f02d3b1eff68b59376e16de003d12e17ac511328c9bfdc3a849603404b5` | V20 Fail-safe CPU Table 1, CPU 1214FC |
| 229 | `6ES7215-1AF40-0XB0` | `siemens-s7-1200-cpu-215-1af40` | `fail-safe` | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:2fcbbb3fbba6521dc35c56ed8c01dfc18ed65284d84d75afe219854b1e171a15` | V20 Fail-safe CPU Table 1, CPU 1215FC |

All ten entries use the [classic S7-1200 CPU source](../apps/web/src/features/products/database/siemens/s7-1200/cpu.ts)
and bind to unique canonical Products through the
[S7-1200 CPU adapter](../apps/web/src/features/products/database/siemens/s7-1200/cpu.adapter.ts).
The classic `40` orders are distinct from Batch 26’s G2 `50` orders.
The [verifier](../apps/web/src/features/products/copy/product-copy.verify.ts)
checks exact order, bindings, segmentation, token eligibility without overrides,
and the approvals in the [registry](../apps/web/src/features/products/copy/product-copy.registry.ts).

### Original Batch 01 entries at positions 218, 221, and 224

These three classic compact CPUs are excluded from the ten Batch 27 additions.
Each retained one original Batch 01 entry, the same zero-based registry index,
and both current approvals. [Original approvals in PR #56](https://github.com/Siemiran/Siemiran/pull/56)

| Position | Exact MLFB | Stable Product ID | Canonical variant | Registry index | Original hash shared by both approvals |
| --- | --- | --- | --- | --- | --- |
| 218 | `6ES7214-1AG40-0XB0` | `siemens-s7-1200-cpu-214-1ag40` | `compact` | 2 | `sha256:5175b7456d490551af2627bc05aaa26c752555e565205a50fa29751b43b8e3ac` |
| 221 | `6ES7215-1AG40-0XB0` | `siemens-s7-1200-cpu-215-1ag40` | `compact` | 3 | `sha256:fa672b497d742bcc06e87ecb71b1128ad92c7771e968e0889c0954fb88ebe305` |
| 224 | `6ES7217-1AG40-0XB0` | `siemens-s7-1200-cpu-217-1ag40` | `compact` | 4 | `sha256:8d231e613502f35684728b238068d1e59aa1f67d17048dc7914a2469c38197c3` |

### Batch 27 evidence and access limits

- **217, 219–220, 222–223.** Parsed Siemens ST 70 2024 ordering rows
  identify the exact compact CPU orders at printed p. 3/9 (217), p. 3/14
  (219–220), and p. 3/19 (222–223). The parsed classic V20 CPU modules
  Table 1 corroborates each exact MLFB and CPU type.
  [Siemens ST 70 2024](https://cache.industry.siemens.com/dl/files/167/109744167/att_1289050/v1/simatic-st70-complete-english-2024.pdf) · [Classic V20 CPU modules, Table 1](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/cpu-modules)
- **219.** Parsed page 1 of the exact-order `6ES7214-1HG40-0XB0` datasheet
  identifies the compact CPU 1214C.
  [Position 219 Siemens datasheet](https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7214-1HG40-0XB0)
- **225–229.** Parsed classic V20 Fail-safe CPUs Table 1 supplies the exact
  order rows below.
  [Classic V20 Fail-safe CPUs, Table 1](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/fail-safe-cpus-and-signal-modules)

| Position | Exact order in Table 1 | CPU type in the row |
| --- | --- | --- |
| 225 | `6ES7212-1AF40-0XB0` | CPU 1212FC |
| 226 | `6ES7212-1HF40-0XB0` | CPU 1212FC |
| 227 | `6ES7214-1AF40-0XB0` | CPU 1214FC |
| 228 | `6ES7214-1HF40-0XB0` | CPU 1214FC |
| 229 | `6ES7215-1AF40-0XB0` | CPU 1215FC |

The five fail-safe labels describe CPU type only and carry no safety rating,
certification, or application suitability claim.

Indexed search snippets were used for discovery only. The document index
supplied parsed ST 70 ordering text. Direct datasheet requests for 217, 220,
222, and 223 were inaccessible to the reader. The five compact SiePortal
detail pages returned JavaScript-only shells. No visual inspection was performed.

Twenty separate `Siemiran` approvals bind the two review roles to the ten
stored hashes of reviewed draft `419b31ed93f1d7f91c9f0b9bdeebe87f6f95cedd`.
The actual UTC registry recording times were `2026-11-27T14:39:19.074Z` for
linguistic approval and `2026-11-27T14:39:19.088Z` for technical approval.
These times are separate from GitHub reviews.

The implementation comparison preserved the payloads, provenance, registry
order, and production hashes of all 185 drafts, and both review records for
all 175 earlier entries. Each of the ten text mutations and ten segment-kind
mutations made both approvals stale.

Batches 01–27 are complete privately. The catalog contains 382 Products
(186 S7-1200 and 196 S7-300), with 185 private drafts, 185 current approvals
per role, 185 current dual approvals, zero pending roles, and 197 products
without drafts. Activation remains invalid at `185/185/197` (drafts, dual
approvals, missing drafts). Capability is absent, active overlays are 0/382,
publication is disabled, and public FA/EN Product copy resolves to canonical
English/LTR. Launch requires 382/382 current dual approvals and separate
authorization.

Technical-token overrides remain `10/20/7` (Products, assignments, unique
strings), with an empty global allowlist. The eleven public lifecycle omissions
and the separate S7-300 provenance classification (185 verified and 11
explicitly unverified) remain in effect.

Batch 28 remains unstarted. Product selection, readiness, and scope require
separate authorization. The dedicated completed-copy website inspection is
pending, and Admin Panel and Automation remain gated.

**PASS (REUSED)** — `validate:product-copy`, focused ESLint on the two
implementation files, the production build, and standalone TypeScript
(`--noEmit --incremental false`) after the build exited `0` at reviewed head
`0596268ef7d25dcf59952cee53f3408e276baff3`. The build generated 774/774
static pages. The reviewed head and implementation squash share tree
`eac3efca208c13ab49e089aa425e2f2626120544`. This reconciliation changes
documentation only. Application checks, product hash recomputation, and
manufacturer research were not repeated.

Implementation remote CI showed zero Actions runs, check runs, and status
contexts for both the reviewed head and squash. GitHub returned aggregate
`pending` with no reported checks.

<a id="2026-11-27---batch-26-private-product-copy-checkpoint-current-state"></a>

## 2026-11-27 - Batch 26 Private Product-copy Checkpoint (Historical Snapshot)

The Batch 26 checkpoint was `175/175/207`. The following record describes
its implementation and workflow at that checkpoint.

[PR #109](https://github.com/Siemiran/Siemiran/pull/109) merged as
`7ed2bb4a5f5f14f5a85a4f0d1562ed3fc29146df`. See the squash parent, reviewed
tree, merge time, and implementation scope in [CHANGELOG.md](CHANGELOG.md#2026-11-27---pr-109-complete-batch-26-private-drafts-and-dual-approvals).

Each `ai-assisted` draft has identical short and single-paragraph long copy.
The first segment is the exact `technical` MLFB. The second is a `text` segment
with a Persian comma, one space, and the NFC label shown below. Linguistic
approval covers the exact wording, punctuation, NFC, and MLFB segmentation.
Technical approval covers exact order identity and CPU type only.

| Position | Exact MLFB | Stable Product ID | Canonical variant | CPU source group | Approved Persian type label | Stored approval hash | Evidence position |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 205 | `6ES7214-1AH50-0XB0` | `siemens-s7-1200-cpu-214-1ah50` | `compact` | G2 (`g2`) | واحد پردازش مرکزی کامپکت | `sha256:a44295703e6397cf1ae9008c2f6a67609bb339d3bcb8d1b0102bfc91eb25a70b` | [205](#batch-26-evidence-and-access-limits) |
| 206 | `6ES7214-1BH50-0XB0` | `siemens-s7-1200-cpu-214-1bh50` | `compact` | G2 (`g2`) | واحد پردازش مرکزی کامپکت | `sha256:01071e62986baac000d9c009eec5fae100d807f0cdf4aa5220b68f53caa53385` | [206](#batch-26-evidence-and-access-limits) |
| 207 | `6ES7214-1HH50-0XB0` | `siemens-s7-1200-cpu-214-1hh50` | `compact` | G2 (`g2`) | واحد پردازش مرکزی کامپکت | `sha256:50da617b59ec1a4fa3c73a614fccc4ef0d03fd9885b59fc901c2036af425e303` | [207](#batch-26-evidence-and-access-limits) |
| 208 | `6ES7212-1AF50-0XB0` | `siemens-s7-1200-cpu-212-1af50` | `fail-safe` | G2 (`g2`) | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:1f8b790844a850d1ff07f49b3a8fbab140681677abe47f42de7e1fd670d1e160` | [208](#batch-26-evidence-and-access-limits) |
| 209 | `6ES7212-1HF50-0XB0` | `siemens-s7-1200-cpu-212-1hf50` | `fail-safe` | G2 (`g2`) | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:bc4d07af7e9dbe93d2ebd4a77a02b2e66e2fcf233fac56532c4b7b9f45e9f41d` | [209](#batch-26-evidence-and-access-limits) |
| 210 | `6ES7214-1AF50-0XB0` | `siemens-s7-1200-cpu-214-1af50` | `fail-safe` | G2 (`g2`) | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:235bb53045df6cd9af5455090fe035c79f5f7e2cdc3d267ab5ae0e3c7c6caf51` | [210](#batch-26-evidence-and-access-limits) |
| 211 | `6ES7214-1HF50-0XB0` | `siemens-s7-1200-cpu-214-1hf50` | `fail-safe` | G2 (`g2`) | واحد پردازش مرکزی ایمن در برابر خطا | `sha256:dcd4cb5eff1906ff481fba4b2a442155a28ebd7fc54cd6d2c2bca64dd75395b4` | [211](#batch-26-evidence-and-access-limits) |
| 213 | `6ES7211-1HE40-0XB0` | `siemens-s7-1200-cpu-211-1he40` | `compact` | Classic (`classic`) | واحد پردازش مرکزی کامپکت | `sha256:654523c95182f1190c915e51fd555ed3f6d9278cf795b1fd77e85d8b711ac1e6` | [213](#batch-26-evidence-and-access-limits) |
| 214 | `6ES7211-1BE40-0XB0` | `siemens-s7-1200-cpu-211-1be40` | `compact` | Classic (`classic`) | واحد پردازش مرکزی کامپکت | `sha256:7cbc2aeedd96ae283b51c3f5c8c723b81cccabb6fd24b13480cfbfc9fbc0be0d` | [214](#batch-26-evidence-and-access-limits) |
| 216 | `6ES7212-1HE40-0XB0` | `siemens-s7-1200-cpu-212-1he40` | `compact` | Classic (`classic`) | واحد پردازش مرکزی کامپکت | `sha256:33cfd6b0bc1ce7ffe8dc59c7b2e039970723bf4f56fddf83d73a29145d746643` | [216](#batch-26-evidence-and-access-limits) |

Positions 205–211 come from the [G2 CPU source](../apps/web/src/features/products/database/siemens/s7-1200/g2/cpu.ts).
Positions 213, 214, and 216 come from the [classic CPU source](../apps/web/src/features/products/database/siemens/s7-1200/cpu.ts).
Both bind through the [S7-1200 CPU adapter](../apps/web/src/features/products/database/siemens/s7-1200/cpu.adapter.ts)
to unique canonical Products. The [verifier](../apps/web/src/features/products/copy/product-copy.verify.ts)
checks these bindings against the [registry](../apps/web/src/features/products/copy/product-copy.registry.ts).

### Previously approved entries at positions 212 and 215

Both classic compact CPUs retained their original registry entries and both
current approvals. The ten Batch 26 additions exclude these positions.

| Position | Exact MLFB | Stable Product ID | Canonical variant | CPU source group | Original hash shared by both approvals |
| --- | --- | --- | --- | --- | --- |
| 212 | `6ES7211-1AE40-0XB0` | `siemens-s7-1200-cpu-211-1ae40` | `compact` | Classic (`classic`) | `sha256:9f4eb09fec28f71baef3c0ed074486afec042c0a20d779da51fc4a90d518e8f3` |
| 215 | `6ES7212-1AE40-0XB0` | `siemens-s7-1200-cpu-212-1ae40` | `compact` | Classic (`classic`) | `sha256:467e4c69ff60f302f22acc31bdb3521dfb9335d5171cc5131ba3514f5f6c11fb` |

### Batch 26 evidence and access limits

- **205**. Parsed page 1 of the exact Siemens datasheet identifies the compact
  CPU 1214C DC/DC/DC. Visual inspection was reported during readiness.
  [Siemens datasheet](https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7214-1AH50-0XB0)
- **206**. Parsed page 1 of the Siemens-authored DigiKey mirror identifies the
  compact CPU 1214C AC/DC/RLY. Separately, the parsed official Siemens
  S7-1200 G2 V20 ordering information, Table 1, lists the exact
  `6ES7214-1BH50-0XB0` CPU 1214C AC/DC/RLY row.
  [DigiKey mirror](https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/7134/6ES72141BH500XB0datasheeten.pdf) · [Official Table 1](https://docs.tia.siemens.cloud/r/simatic_s7_1200_g2_manual_collection_enus_20/ordering-information/cpus)
- **207**. Parsed page 1 of the exact Siemens datasheet identifies the compact
  CPU 1214C DC/DC/RLY. Visual inspection was reported during readiness.
  [Siemens datasheet](https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7214-1HH50-0XB0)
- **208–211**. The parsed official Siemens S7-1200 G2 V20 ordering
  information, Table 2 (Fail-safe CPUs), supplies these exact rows.
  [Official Table 2](https://docs.tia.siemens.cloud/r/simatic_s7_1200_g2_manual_collection_enus_20/ordering-information/cpus)

  | Position | Exact order | Table 2 CPU row |
  | --- | --- | --- |
  | 208 | `6ES7212-1AF50-0XB0` | CPU 1212FC DC/DC/DC |
  | 209 | `6ES7212-1HF50-0XB0` | CPU 1212FC DC/DC/RLY |
  | 210 | `6ES7214-1AF50-0XB0` | CPU 1214FC DC/DC/DC |
  | 211 | `6ES7214-1HF50-0XB0` | CPU 1214FC DC/DC/RLY |

  The fail-safe labels describe CPU type only and carry no safety rating,
  certification, or application suitability claim.
- **213, 214, 216**. Parsed official Siemens S7-1200 V20 classic CPU module
  ordering information, Table 1, supplies the compact CPU rows. Position 213
  is `6ES7211-1HE40-0XB0`, CPU 1211C DC/DC/Relay. Position 214 is
  `6ES7211-1BE40-0XB0`, CPU 1211C AC/DC/Relay. Position 216 is
  `6ES7212-1HE40-0XB0`, CPU 1212C DC/DC/Relay.
  [Classic Table 1](https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/cpu-modules)

Indexed results were used for discovery only. Visual inspection was reported
only at 205 and 207. The direct Siemens datasheet requests for 206, 213, 214,
and 216 were inaccessible to the reader. The parsed mirror and ordering tables
above supplied the usable evidence.
[206 request](https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7214-1BH50-0XB0) · [213 request](https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7211-1HE40-0XB0) · [214 request](https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7211-1BE40-0XB0) · [216 request](https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7212-1HE40-0XB0)

Twenty separate `Siemiran` approvals bind both review roles to the exact
stored hashes of reviewed draft `4d9ef9d33249f9ea431e3ace193e68b9054af0bf`.
The actual UTC registry recording times were `2026-11-27T12:54:53.814Z` for
linguistic approval and `2026-11-27T12:54:53.827Z` for technical approval,
separate from GitHub reviews.

The implementation comparison preserved the payloads, provenance, registry
order, and production hashes of all 175 drafts, and both review records for
all 165 earlier entries. Each of the ten text mutations and ten segment-kind
mutations made both approvals stale.

Batches 01–26 are complete privately. The catalog contains 382 Products
(186 S7-1200 and 196 S7-300), with 175 private drafts, 175 current approvals
per role, 175 current dual approvals, zero pending roles, and 207 products
without drafts. Activation remains invalid at `175/175/207` (drafts, dual
approvals, missing drafts). Capability is absent, active overlays are 0/382,
publication is disabled, and public FA/EN Product copy resolves to canonical
English/LTR. Launch requires 382/382 current dual approvals and separate
authorization.

Technical-token overrides remain `10/20/7` (Products, assignments, unique
strings), with an empty global allowlist. The eleven public lifecycle omissions
and the separate S7-300 provenance classification (185 verified and 11
explicitly unverified) remain in effect.

Batch 27 remains unstarted. Product selection, readiness, and scope require
separate authorization. The dedicated completed-copy website inspection is
pending, and Admin Panel and Automation remain gated.

**PASS (REUSED)** — `validate:product-copy`, focused ESLint on the two
implementation files, TypeScript (`--noEmit --incremental false`), and the
production build exited `0` at reviewed head
`f3e2de4c7b5981a99b6109d9a4eb34dfed2bcd86`. The build generated 774/774
static pages. The reviewed head and implementation squash share tree
`62379ac4bf780c6b1687d246863e8950e49c070d`. This reconciliation changes
documentation only. Application checks, product hash recomputation, and
manufacturer research were not repeated.

Implementation remote CI showed zero Actions runs, check runs, and status
contexts for both the reviewed head and squash. GitHub returned aggregate
`pending` with no reported checks.

<a id="2026-11-27---batch-25-private-product-copy-checkpoint-current-state"></a>

## 2026-11-27 - Batch 25 Private Product-copy Checkpoint (Historical Snapshot)

The Batch 25 checkpoint was `165/165/217`. The following record describes
its implementation and workflow at that checkpoint.

[PR #107](https://github.com/Siemiran/Siemiran/pull/107) merged as `ec910b0b302483889ffa8651bc859f51f7d6ac4d`. The
merge record includes the parent, merge time, reviewed tree, and implementation
scope. [CHANGELOG.md](CHANGELOG.md#2026-11-27---pr-107-complete-batch-25-private-drafts-and-dual-approvals)

Each `ai-assisted` draft uses the same short and single-paragraph long
description. One verbatim `technical` MLFB segment is followed by a `text`
segment with a Persian comma, one space, and the approved label. Linguistic
approval covers exact wording, punctuation, NFC, and MLFB segmentation.
Technical approval covers exact order identity and product type only.

| Position | Exact MLFB | Stable Product ID | Canonical variant | Source group | Approved Persian type label | Reviewed production hash | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 195 | `6AG1350-1AH03-2AE0` | `siemens-siplus-s7-300-fm350-1-counter-1ah03-2ae0` | `counter` | S7-300 FM | ماژول شمارنده | `sha256:1267799fdb73595a7004d43b156cda280502deb8a553341509d8d25495306fa2` | A |
| 196 | `6ES7357-4AH03-0AE0` | `siemens-s7-300-fm357-2-positioning-4ah03-0ae0` | `multi-axis-positioning` | S7-300 FM | ماژول موقعیت‌دهی چندمحوره | `sha256:56731df80887d1e70aba56d39e1418abd97c1d347577463d881e5abfeaf599e9` | B |
| 197 | `6EP1332-1SH71` | `siemens-s7-1200-pm1207-1sh71` | `pm-1207` | S7-1200 classic power module | ماژول منبع تغذیه | `sha256:eb7647c2a68bccce608462462c7bac788087dad9c6b9aba3812b424ff0c3ef5d` | C |
| 198 | `6AG1332-1SH71-4AA0` | `siemens-s7-1200-siplus-pm1207-1sh71-4aa0` | `pm-1207` | S7-1200 classic power module | ماژول منبع تغذیه | `sha256:cc855604f86ab56a37061dbb8c564a45ba184a9c415dbda73847261bbc5e05a9` | D |
| 199 | `6AG1332-1SH71-7AA0` | `siemens-s7-1200-siplus-pm1207-1sh71-7aa0` | `pm-1207` | S7-1200 classic power module | ماژول منبع تغذیه | `sha256:c81be47698b87486b544c3985ddbf1b99f11a714a5a6ff9fec5336d1297a9cb7` | D |
| 200 | `6EP3333-4SB00-3AX0` | `siemens-s7-1200-g2-pm1207-4sb00-3ax0` | `pm-1207` | S7-1200 G2 power module | ماژول منبع تغذیه | `sha256:2cf19330446b239cc695c68bc918d82150dd81b77707906d38419dc41de9790e` | E |
| 201 | `6EP3333-4SC00-3AX0` | `siemens-s7-1200-g2-pm1207-ex-4sc00-3ax0` | `pm-1207-ex` | S7-1200 G2 power module | ماژول منبع تغذیه | `sha256:80a47f827635ef7184121dbf64e8f7a8abddaedd16798d09f17170f1a488ecd5` | E |
| 202 | `6ES7212-1AG50-0XB0` | `siemens-s7-1200-cpu-212-1ag50` | `compact` | S7-1200 G2 CPU | واحد پردازش مرکزی کامپکت | `sha256:5f2c79ca0a2dd8be24fcf085f4761afa8c08a67c90df58fcaccd5e6cfc95e377` | F |
| 203 | `6ES7212-1BG50-0XB0` | `siemens-s7-1200-cpu-212-1bg50` | `compact` | S7-1200 G2 CPU | واحد پردازش مرکزی کامپکت | `sha256:d5d60bccfd56b8ae6b0897a958cf984cd09e4bd93fdc85ee154a01a3a87facde` | G |
| 204 | `6ES7212-1HG50-0XB0` | `siemens-s7-1200-cpu-212-1hg50` | `compact` | S7-1200 G2 CPU | واحد پردازش مرکزی کامپکت | `sha256:ae2e8b968363818aac9a777226ae77ec1ec728751fc0887e2102c5671b830ed6` | H |

Batch 25 starts immediately after `7MH4910-0AA01`. Positions 195–196 use
the S7-300 FM source and adapter. Positions 197–199 use the classic S7-1200
power-module source, and positions 200–201 use the separate G2 power-module
source through the same power-module adapter. Positions 202–204 use the
G2 CPU source and S7-1200 CPU adapter. Each order has one canonical Product
binding. Position 201's `pm-1207-ex` is binding metadata only. The approved
label describes the power-module type without a hazardous-location or
certification claim.

### Batch 25 evidence and access limits

- **A (195)**. Siemens ST 70 2023, printed p. 5/166, identifies the exact
  SIPLUS FM 350-1 counter module in its own ordering row.
  [Siemens ST 70 2023](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf)
- **B (196)**. Siemens A0359, Appendix Table 3, PDF p. 24, identifies the exact
  `6ES7357-4AH03-0AE0` module order in the FM357 group. The separate FM 357-2
  product brief, printed p. 4, supplies the model-level positioning type. Its
  ordering data lists `6ES7357-4AH01-0AE0` hardware and `6ES7357-4AH03-3AE0`
  firmware as separate orders.
  [Siemens A0359](https://cache.industry.siemens.com/dl/files/374/90468374/att_83125/v1/a0359.pdf#page=24) · [Siemens FM 357-2 product brief](https://cache.industry.siemens.com/dl/files/071/2614071/att_24167/v1/Product_Brief_FM357-2_01_2003.pdf#page=4)
- **C (197)**. Siemens ST 70 2023, printed p. 3/175, identifies the exact
  classic PM 1207 power-module order.
  [Siemens ST 70 2023](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf)
- **D (198–199)**. Siemens ST 70 2023, printed p. 3/177, lists the SIPLUS
  PM 1207 orders in separate `-4AA0` and `-7AA0` article-number columns.
  [Siemens ST 70 2023](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf)
- **E (200–201)**. Printed p. 4 of the G2 PM 1207 equipment manual lists
  `6EP3333-4SB00-3AX0` in the first ordering table and `6EP3333-4SC00-3AX0`
  in the second.
  [Siemens G2 PM 1207 manual A5E53972465-1-76](https://cache.industry.siemens.com/dl/files/715/109987715/att_1328598/v1/A5E53972465-1-76_MANUAL_SIMATIC-PM1207-G2_en-US.pdf#page=4)
- **F (202)**. The exact `6ES7212-1AG50-0XB0` datasheet, printed p. 1,
  identifies a compact CPU.
  [Siemens datasheet](https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7212-1AG50-0XB0)
- **G (203)**. The exact `6ES7212-1BG50-0XB0` datasheet, printed p. 1,
  identifies a compact CPU.
  [Siemens datasheet](https://apim.industry.siemens.cloud/ted/datasheet?caller=PDPS&format=PDF&language=en&mlfbs=6ES72121BG500XB0)
- **H (204)**. The exact `6ES7212-1HG50-0XB0` datasheet, printed p. 1,
  identifies a compact CPU.
  [Siemens datasheet](https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=pdf&language=en&mlfbs=6ES7212-1HG50-0XB0)

The review used parsed evidence for exact identity and type. Indexed results
were used for discovery. Visual inspection was reported only for positions
196, 200, and 201 during readiness. The repository FM 357 attachment and the
support-hosted A0359 screenshot request returned reader HTTP 403. The Siemens
cache copy of A0359 supplied the usable evidence. The direct ST 70 fetch hit
the reader size limit. Its indexed-document view supplied the parsed pages.
Other alternate catalog and datasheet routes were inaccessible or returned
JavaScript-only shells.

Twenty separate `Siemiran` approvals bind the recorded production hashes to
reviewed draft `d499bed2b712f91d77bdf9a8cefc9a808e50b4d9`. The actual UTC
registry recording times were `2026-11-27T07:54:26.515Z` for linguistic
approval and `2026-11-27T07:54:26.764Z` for technical approval. These
recording times are separate from GitHub reviews.

The ten table rows and stored hashes were checked against the merged registry,
verifier, canonical sources, and reviewed PR. The implementation comparison
preserved all 165 payloads, provenance values, production hashes, and registry
order, plus both review records for each of the 155 earlier entries. Ten text
and ten segment-kind mutations each made both roles stale.

Batches 01–25 are complete privately. The catalog contains 382 Products
(186 S7-1200 and 196 S7-300), with 165 private drafts, 165 current approvals
per role, 165 current dual approvals, zero pending roles, and 217 products
without drafts. Activation remains invalid at `165/165/217` (drafts, dual
approvals, missing drafts). Capability is absent, active overlays are 0/382,
publication is disabled, and public FA/EN Product copy resolves to canonical
English/LTR. Launch requires 382/382 current dual approvals and separate
authorization.

Technical-token overrides remain `10/20/7` (Products, assignments, unique
strings), with an empty global allowlist. The eleven public lifecycle omissions
and the separate S7-300 provenance classification (185 verified and 11
explicitly unverified) remain in effect.

Batch 26 remains unstarted. Product selection, readiness, and scope require
separate authorization. The dedicated completed-copy website inspection is
pending, and Admin Panel and Automation remain gated.

**PASS (REUSED)** — `validate:product-copy`, focused ESLint, TypeScript, and
the production build exited `0` at reviewed head
`854d8968488c2622490a8197e4249f8ccb5ef202`. The build generated 774/774
static pages. The reviewed head and implementation squash share tree
`7ecf5e8f2414bb3769ccd3118acc2341cf98e162`, and this reconciliation changes
documentation only.

Implementation remote CI reported zero Actions runs, check runs, and status
contexts for both the reviewed head and the squash. GitHub's aggregate status
was `pending` with no checks reported.

<a id="2026-11-26---batch-24-private-product-copy-checkpoint-current-state"></a>

## 2026-11-26 - Batch 24 Private Product-copy Checkpoint (Historical Snapshot)

The Batch 24 checkpoint was `155/155/227`. The following record describes
its implementation and workflow at that checkpoint.

[PR #105](https://github.com/Siemiran/Siemiran/pull/105) merged as
`ab37f3f05208e027aeb7ac47c1b97b00072d16a8`. The merge record includes the sole
parent, merge time, reviewed tree, and implementation scope. [CHANGELOG.md](CHANGELOG.md#2026-11-26---pr-105-complete-batch-24-private-drafts-and-dual-approvals)

The ten `ai-assisted` drafts use identical short and single-paragraph long
descriptions. Each has one verbatim `technical` MLFB segment followed by one
`text` segment containing a Persian comma, one space, and the approved label.
Linguistic approval covers exact wording, punctuation, NFC, and MLFB segmentation.
Technical approval covers exact order identity and module type only. Family,
capacity, performance, compatibility, interfaces, lifecycle, certification,
and availability are outside the approved copy.

| Position | Exact MLFB | Stable Product ID | Canonical variant | Approved Persian type label | Reviewed production hash | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 185 | `6ES7356-4BM00-0AE0` | `siemens-m7-300-fm356-4-4bm00-0ae0` | `application-function` | ماژول تابع کاربردی | `sha256:35a2e9987a2cc5a19f58c2612334bb0129b464b472cace03aecb98bff468cbd9` | A |
| 186 | `6ES7357-4AH01-0AE0` | `siemens-s7-300-fm357-2-positioning-4ah01-0ae0` | `multi-axis-positioning` | ماژول موقعیت‌دهی چندمحوره | `sha256:5f62768f025bac6f819077f048efe6b9bc34f4d072bac1b9f2956064f96631ba` | B |
| 187 | `6ES7338-4BC01-0AB0` | `siemens-s7-300-sm338-pos-input-4bc01-0ab0` | `position-input` | ماژول ورودی موقعیت | `sha256:8b3eb5cb38d78aedf6eab445b2ca6f361ee3bb66593d08812bf47e0da514fc3b` | C |
| 188 | `7MH4950-1AA01` | `siemens-s7-300-siwarex-u1-4950-1aa01` | `weighing-electronics` | ماژول توزین | `sha256:d63ee959df42bf97cdcd324ce27dcc1d093d529e23b74155293bf7b8a1f757f6` | D |
| 189 | `7MH4950-2AA01` | `siemens-s7-300-siwarex-u2-4950-2aa01` | `weighing-electronics` | ماژول توزین | `sha256:e8c74be63274020fba67c7cf4487ba81403110fdfbbeaeff13643d536b8ffe4e` | D |
| 190 | `6AG1950-2AA01-4AA0` | `siemens-siplus-s7-300-siwarex-u2-1950-2aa01-4aa0` | `weighing-electronics` | ماژول توزین | `sha256:6b8c9c53a81050508031176f9ebe54adb36437a0f3737af90d692720059f5e95` | E |
| 191 | `7MH4900-2AA01` | `siemens-s7-300-siwarex-fta-4900-2aa01` | `weighing-electronics` | ماژول توزین و دوزینگ | `sha256:5f3202390e52bf66a6a479c987ca497f56add38784357607a246570005fbe829` | F |
| 192 | `7MH4900-3AA01` | `siemens-s7-300-siwarex-ftc-4900-3aa01` | `weighing-electronics` | ماژول توزین پیوسته | `sha256:030f93b6d8aa2f69a754dd527971f1d0807f09c96d00bc84cc2814a1890729e7` | G |
| 193 | `7MH4421-1AA01` | `siemens-s7-300-siwarex-a-4421-1aa01` | `weighing-electronics` | ماژول دوزینگ | `sha256:08cd5804f7c1eb52fdef1220ea7d5bb6a334ec5ac93d046598c628c453bdcc92` | H |
| 194 | `7MH4910-0AA01` | `siemens-s7-300-siwarex-cs-4910-0aa01` | `weighing-electronics` | ماژول توزین | `sha256:b248500e5ad5a34009b27d25c6244817b5fe86c6f3006e76f27f2b9716a49bef` | I |

All ten entries use the existing FM adapter in source order. Position 185 is the
exact `4BM00` order, distinct from Batch 23's `4BN00`. Siemens uses **M7-300**
naming in the manual, while the internal FM source groups the product under
`S7-300` for both family and series. The manufacturer name stays in the evidence.
Position 190 preserves its own SIPLUS `6AG` order. Position 193 keeps the
`weighing-electronics` canonical variant and uses the independently supported
dosing label.

### Batch 24 evidence and access limits

- **A (185)**. The scope table on printed page iii identifies the exact `4BM00`
  application function module separately from `4BN00`. [Siemens FM 356 manual C79000-G7076-C356-01](https://cache.industry.siemens.com/dl/files/369/1109369/att_21519/v1/Fm356_e.pdf)
- **B (186)**. Product Summary and Fig. 1-6 on printed page 1-11 identify
  the exact `4AH01` multi-axis positioning module. [Siemens FM 357-2 manual](https://cache.industry.siemens.com/dl/files/537/1803537/att_58245/v1/FM357_2_b.pdf)
- **C (187)**. Section 1 identifies the exact SM 338 position-input module.
  [Siemens SM 338 product information A5E00409892-01](https://cache.industry.siemens.com/dl/files/879/21145879/att_64144/v1/pi_sm388_e.pdf)
- **D (188–189)**. Section 1.3, Table 1-1 on printed page 1-1 lists both
  standard orders explicitly and supports the weighing module type for each.
  [Siemens SIWAREX U device manual](https://cache.industry.siemens.com/dl/files/477/28392477/att_110626/v1/Manual_U_en_38.pdf?download=true)
- **E (190)**. The SIPLUS SIWAREX U overview and ordering data on printed page
  5/170 give the separate `6AG1950-2AA01-4AA0` row and its weighing module type.
  [Siemens ST 70 2023](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf)
- **F (191)**. The exact FTA row gives the weighing and dosing module type.
  Section 1 of the FTA guide corroborates the order.
  [Siemens STEP 7 V5.6 SP1 module table](https://cache.industry.siemens.com/dl/files/423/109760423/att_965430/v1/STEP_7_-_Neue_Baugruppen.pdf) · [Siemens FTA guide](https://cache.industry.siemens.com/dl/files/673/28998673/att_118267/v1/siwarex_fta-en_v01_3.pdf)
- **G (192)**. The exact FTC row gives the continuous-weighing module type.
  The FTC-B guide cover corroborates the order.
  [Siemens STEP 7 V5.6 SP1 module table](https://cache.industry.siemens.com/dl/files/423/109760423/att_965430/v1/STEP_7_-_Neue_Baugruppen.pdf) · [Siemens FTC-B quick guide](https://cache.industry.siemens.com/dl/files/861/44016861/att_108639/v1/SIWAREX_FTC_B_Quick_Guide_V3_3_Siwatool_V2.pdf)
- **H (193)**. The exact SIWAREX A row gives the dosing module type.
  Fig. 10-3 on printed page 10-7 corroborates the order.
  [Siemens STEP 7 V5.6 SP1 module table](https://cache.industry.siemens.com/dl/files/423/109760423/att_965430/v1/STEP_7_-_Neue_Baugruppen.pdf) · [Siemens SIWAREX A manual](https://cache.industry.siemens.com/dl/files/356/7787356/att_51395/v1/manual_a_de_04072001.pdf)
- **I (194)**. The CS quick guide cover identifies the exact weighing module.
  [Siemens SIWAREX CS quick guide](https://cache.industry.siemens.com/dl/files/418/37733418/att_36796/v1/SIWAREX_CS_Quick_Guide_V4_0.pdf)

The review used parsed Siemens evidence for exact identity and type. Indexed
results were used for discovery. Visual inspection was **NOT OBSERVED**.
The repository support attachments at positions 186, 191, 192, and 193 returned
reader HTTP 403 during readiness. Those requests supplied no evidence. The
Siemens-hosted alternatives in B, F, G, and H supplied the parsed evidence.

Twenty separate `Siemiran` approvals bind the recorded hashes to reviewed draft
`541f72f8234fa128362ca5d0e05b3e97d966dbd3`. Actual UTC registry recording times
were `2026-11-26T19:47:24.786Z` (linguistic) and
`2026-11-26T19:47:25.249Z` (technical), separate from GitHub reviews.
The table was checked against the merged registry, verifier, and FM source.
The evidence references and access limits were checked against the reviewed PR.

The catalog contains 382 Products (186 S7-1200 and 196 S7-300). There are 155
private drafts, 155 current approvals per role, 155 current dual approvals, zero
pending roles, and 227 products without drafts. Activation remains invalid at
`155/155/227` (drafts, dual approvals, missing drafts). Capability is absent,
active overlays are 0/382, publication is disabled, and public FA/EN Product
copy remains canonical English/LTR. Launch requires complete 382/382 current
dual approvals and separate authorization.

Overrides remain `10/20/7` (Products, assignments, unique strings), with an
empty global allowlist. Batch 24 added no overrides. The eleven public lifecycle
omissions and separate S7-300 provenance classification (185 verified and 11
explicitly unverified) remain in effect.

Batch 25 remains unstarted. Product selection, readiness, and scope require
separate authorization. Admin Panel and Automation remain gated, and the
dedicated completed-copy website inspection is pending.

**PASS (REUSED)** — `validate:product-copy`, focused ESLint on the two
implementation files, TypeScript, and the production build exited `0` at
reviewed head `9d0681ac81e672c811b82021d0e2ede253707682`. The build generated
774/774 static pages. The reviewed head and implementation squash share tree
`5e143cf8fec1d30dd7836b457f448cbe1a3b22f8`. The application content is unchanged
in this documentation reconciliation. Application checks, product hash
recomputation, and manufacturer research were not run.

Implementation CI reported zero workflow runs, check runs, and status contexts
on both the reviewed head and the squash. GitHub returned aggregate `pending`.

<a id="2026-11-26---batch-23-private-product-copy-checkpoint-current-state"></a>

## 2026-11-26 - Batch 23 Private Product-copy Checkpoint (Historical Snapshot)

The Batch 23 checkpoint was `145/145/237`. The following record describes
the implementation and workflow at that checkpoint.

[PR #103](https://github.com/Siemiran/Siemiran/pull/103) merged as
`84d458642afd1a716449d4f4e0db6aabb0d5354f`. The merge record includes the sole
parent, merge time, reviewed tree, and implementation scope.
[CHANGELOG.md](CHANGELOG.md#2026-11-26---pr-103-complete-batch-23-private-drafts-and-dual-approvals)

The ten `ai-assisted` drafts use identical short and single-paragraph long
descriptions. Each has a verbatim `technical` MLFB segment followed by a `text`
segment with a Persian comma, one space, and the approved type label.
Linguistic approval covers the exact wording, punctuation, NFC, and segment
boundaries. Technical approval covers exact MLFB identity and module type only.
Canonical variants are binding metadata. Model titles, family claims, speed,
performance, compatibility, interfaces, protocols, lifecycle, certification,
and availability are outside the approved copy.

| Position | Exact MLFB | Stable Product ID | Canonical variant | Approved Persian type label | Reviewed production hash | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 175 | `6ES7355-0VH10-0AE0` | `siemens-s7-300-fm355-c-control-0vh10-0ae0` | `closed-loop-control` | ماژول کنترل حلقه‌بسته | `sha256:e52b1cbd8b93ab08f7576c87c5c5b10f09ca6c668710612f800f0d35421c589d` | A |
| 176 | `6ES7355-1VH10-0AE0` | `siemens-s7-300-fm355-s-control-1vh10-0ae0` | `closed-loop-control-step-pulse` | ماژول کنترل حلقه‌بسته | `sha256:f049ff4b268627b899ec7032c027039c304436428ce84300282beab079016af3` | A |
| 177 | `6ES7355-2CH00-0AE0` | `siemens-s7-300-fm355-2-c-temperature-control-2ch00-0ae0` | `temperature-control` | ماژول کنترل دما | `sha256:8b5cf9209048a3a94c6f1c005e964223a7a7113ee37392957f7d6cd2be1f32e9` | A |
| 178 | `6ES7355-2SH00-0AE0` | `siemens-s7-300-fm355-2-s-temperature-control-2sh00-0ae0` | `temperature-control-step-pulse` | ماژول کنترل دما | `sha256:4fb8c160c8cf076df720ea2b9dc2a36cf68dc1ade084533c1f61162cf4b3de23` | A |
| 179 | `6ES7352-5AH01-0AE0` | `siemens-s7-300-fm352-5-high-speed-boolean-5ah01-0ae0` | `high-speed-boolean-processor` | پردازندهٔ منطقی بولی | `sha256:d5655408d6f1d57621afd845a565735fe58acf86eb835fbfcb97abb4508705bc` | A |
| 180 | `6AT1735-0AA01-0AA0` | `siemens-s7-300-cm35-counter-0aa01-0aa0` | `counter` | ماژول شمارنده | `sha256:312bf6c5f69637cefde6b234268c2d8e9f4dcb92777c4c8d0593d4fc4678a6c2` | B |
| 181 | `6ES7352-5AH00-0AE0` | `siemens-s7-300-fm352-5-high-speed-boolean-5ah00-0ae0` | `high-speed-boolean-processor` | پردازندهٔ منطقی بولی | `sha256:e1d4129480c13471e327deb38c9cd91e41d956e92e746e8201f568283738e7ad` | A |
| 182 | `6ES7352-5AH10-0AE0` | `siemens-s7-300-fm352-5-high-speed-boolean-5ah10-0ae0` | `high-speed-boolean-processor` | پردازندهٔ منطقی بولی | `sha256:17877c7fcb514294d034bf0ee62bad80fbc196ee564f81b48abfd503d66f7974` | A |
| 183 | `6ES7352-5AH11-0AE0` | `siemens-s7-300-fm352-5-high-speed-boolean-5ah11-0ae0` | `high-speed-boolean-processor` | پردازندهٔ منطقی بولی | `sha256:e3dddf7bdb0c48945c408f52fbaa17be3f379eefd98b5bbd03abeb879fd5a40e` | A |
| 184 | `6ES7356-4BN00-0AE0` | `siemens-m7-300-fm356-4-4bn00-0ae0` | `application-function` | ماژول تابع کاربردی | `sha256:01fb576958bab91123a6a9c5dd2d0162facbb0901a693c71b523cb9b67ac7da9` | C |

All ten positions use the existing FM adapter and preserve the canonical source
order. Positions 179–181 retain the `AH01 → CM35 → AH00` sequence, including
CM35's `6AT` prefix. Position 184 retains
`siemens-m7-300-fm356-4-4bn00-0ae0`, exact MLFB `6ES7356-4BN00-0AE0`, and
variant `application-function`. Siemens uses M7-300 naming in the manual.
The internal FM source groups the record under S7-300 for both family and series.
The draft contains the exact MLFB and type label only.

### Batch 23 evidence and access limits

- **A** covers positions 175–179 and 181–183 using parsed module-name and
  exact order-number rows on printed page 1/1. Compatibility columns and
  speed wording are outside the reviewed scope. [Siemens Entry 21536617, 28 February 2011](https://cache.industry.siemens.com/dl/files/617/21536617/att_108718/v1/21536617_compatibility_fm_with_profibus_interfacemodules_en.pdf)
- **B** covers position 180 using parsed text from the cover, foreword on
  printed page i, and figure 1-1 on printed page 1-6 to establish the exact
  `6AT` order and counter-module type. [Siemens CM35 manual, June 2000](https://cache.industry.siemens.com/dl/files/297/1911297/att_59462/v1/HB_CM35_d.pdf)
- **C** covers position 184 using the parsed scope table on printed page iii
  for the exact `4BN00` order and application function module type. The M7-300
  name appears in the evidence as manufacturer identity context. [Siemens FM 356 manual C79000-G7076-C356-01](https://cache.industry.siemens.com/dl/files/369/1109369/att_21519/v1/Fm356_e.pdf)

The entries above transcribe the parsed evidence recorded in the implementation
and reviewed PR. Printed page labels are retained. Visual inspection and
successful direct-origin HTTP status were not recorded as evidence for these
approvals. The reconciliation involved no fresh retrieval or manufacturer
research.

The reviewed draft is `a69bd823dfc020e4023827607375d33884739d0a`. Twenty separate
`Siemiran` role approvals bind the hashes in the table. Actual UTC registry
recording times were `2026-11-26T18:46:48.627Z` (linguistic) and
`2026-11-26T18:46:48.974Z` (technical), separate from GitHub reviews.
Each table row was checked against the merged registry and verifier, the FM
source, and the evidence mapping in the reviewed PR.

The catalog contains 382 Products (186 S7-1200 and 196 S7-300). There are 145
private drafts, 145 current approvals per role, 145 current dual approvals, zero
pending roles, and 237 products without drafts. Activation remains invalid at
`145/145/237` (drafts, dual approvals, missing drafts). Capability is absent,
active overlays are 0/382, publication is disabled, and public FA/EN Product
copy remains canonical English/LTR. Launch requires complete 382/382 current
dual approvals and separate authorization.

Overrides remain `10/20/7` (Products, assignments, unique strings), with an
empty global allowlist. Batch 23 added no overrides. The eleven public lifecycle
omissions and the separate S7-300 provenance classification (185 verified and
11 explicitly unverified) remain in effect.

Batch 24 remains unstarted. Product selection, readiness, and scope require
separate authorization. Admin Panel and Automation remain gated, and the
dedicated completed-copy website inspection is pending.

**PASS (REUSED)** — `validate:product-copy`, focused ESLint on the two
implementation files, TypeScript, and the production build exited `0` at
reviewed head `ec7827c4bbe46f2fa170a79deba1f49f3038d0d2`. The build generated 774/774 static pages.
The reviewed head and implementation squash share tree
`3afb60a77c77277ecc74ca63e409bb30017f4b40`. The documentation-only diff preserves those results for
application content. Application checks, product hash recomputation, and
manufacturer research were not run for this reconciliation.

Implementation CI reported zero workflow runs, check runs, and status contexts
on both the reviewed head and the squash. GitHub returned aggregate `pending`.

<a id="2026-11-24---batch-22-private-product-copy-checkpoint-current-state"></a>

## 2026-11-24 - Batch 22 Private Product-copy Checkpoint (Historical Snapshot)

The Batch 22 checkpoint was `135/135/247`. The following record describes
the implementation and workflow at that checkpoint.

[PR #101](https://github.com/Siemiran/Siemiran/pull/101) merged as
`7aa9741f6a80ccccb2a4877567d60bc16e2e6444`. See [CHANGELOG.md](CHANGELOG.md#2026-11-24---pr-101-complete-batch-22-private-drafts-and-dual-approvals)
for the sole parent, exact subject, server merge time, reviewed tree and scope.

Approval covers **exact MLFB plus supported product type only** for every row.
The ten `ai-assisted` entries use identical three-segment short and single-paragraph
long descriptions: `text` introduction `مدل `, one `technical` exact MLFB,
and a `text` type-only suffix. Canonical variants are binding metadata, not
approval of embedded characteristics. Model titles, interfaces, protocols,
performance, compatibility, lifecycle, certification and availability are excluded.

| Canonical position | Exact MLFB | Stable Product ID | Canonical variant | Supported type | Evidence |
| --- | --- | --- | --- | --- | --- |
| 165 | `6AG1343-1GX31-4XE0` | `siemens-siplus-s7-300-cp343-1-advanced-gx31-4xe0` | `industrial-ethernet-advanced` | communication processor | A |
| 166 | `6ES7350-1AH03-0AE0` | `siemens-s7-300-fm350-1-counter-1ah03-0ae0` | `counter` | counter module | B |
| 167 | `6ES7350-2AH00-0AE0` | `siemens-s7-300-fm350-2-counter-2ah00-0ae0` | `counter` | counter module | C |
| 168 | `6ES7350-2AH01-0AE0` | `siemens-s7-300-fm350-2-counter-2ah01-0ae0` | `counter` | counter module | B |
| 169 | `6AG1350-2AH01-4AE0` | `siemens-siplus-s7-300-fm350-2-counter-2ah01-4ae0` | `counter` | counter module | D |
| 170 | `6ES7351-1AH01-0AE0` | `siemens-s7-300-fm351-positioning-1ch01-0ae0` | `positioning` | positioning module | B, E |
| 171 | `6ES7351-1AH02-0AE0` | `siemens-s7-300-fm351-positioning-1ch02-0ae0` | `positioning` | positioning module | B, E |
| 172 | `6ES7352-1AH02-0AE0` | `siemens-s7-300-fm352-cam-controller-1ah02-0ae0` | `cam-controller` | electronic cam controller | B |
| 173 | `6ES7353-1AH01-0AE0` | `siemens-s7-300-fm353-positioning-1ah01-0ae0` | `positioning` | positioning module | B, F |
| 174 | `6ES7354-1AH01-0AE0` | `siemens-s7-300-fm354-servo-positioning-1ah01-0ae0` | `servo-positioning` | servo positioning module | B, F |

Position 165 is the final communication processor in this cohort; positions
166–174 use the existing FM adapter. Preserve the CP-to-FM boundary at 165/166.
FM350-2 `2AH00`, `2AH01` and the SIPLUS `6AG1350-2AH01-4AE0` are separate orders.
Both FM351 stable IDs retain `1ch01`/`1ch02` although the exact MLFBs contain
`1AH01`/`1AH02`; MLFBs must never be derived from those internal ID suffixes.
FM353 positioning and FM354 servo positioning remain distinct. The position-167
performance discrepancy is unchanged, deferred to separate data review and
outside the type-only approval. No characteristics transfer between revisions.

- **A:** [CP 343-1 Advanced manual, 12/2018, C79000-G8976-C202-06](https://cache.industry.siemens.com/dl/files/619/62046619/att_973791/v1/GH_CP343-1-Adv-GX31_76.pdf), printed p4, Validity, is reused **parsed** evidence for the exact SIPLUS communication-processor order.
- **B:** [Siemens Entry 21536617, 28 February 2011](https://cache.industry.siemens.com/dl/files/617/21536617/att_108718/v1/21536617_compatibility_fm_with_profibus_interfacemodules_en.pdf), printed p1/1, is reused **parsed** evidence. Use only each exact module-name/order-number row; compatibility columns are excluded. The exact FM354 row supports servo-positioning type.
- **C:** [Siemens Fichas Técnicas, August 2025](https://assets.new.siemens.com/siemens/assets/api/uuid%3A6b83665d-d50c-409b-8e2e-05ccaa826c49/Fichas-tecnicas-MONTADA-AGO25_original.pdf), printed p17, Módulos de Função table, is reused **indexed-only** evidence for exact FM350-2 `2AH00` counter-module identity/type; it is not a parsed read.
- **D:** The [exact SIPLUS datasheet](https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6AG1350-2AH01-4AE0), printed p1/4, supplies reused **indexed-only** exact counter-module identity/type, with [indexed ST70 2021 ordering-table corroboration](https://cache.industry.siemens.com/dl/files/167/109744167/att_1076941/v1/simatic-st70-complete-english-2021.pdf). Catalog printed pagination is unestablished; neither source is claimed as a parsed read.
- **E:** [FM351 manual, 05/2011, A5E01092700-02](https://cache.industry.siemens.com/dl/files/043/2103043/att_66101/v1/s7300_fm351_operating_instructions_en_en-US.pdf), printed p31 for `1AH01` and p78 for `1AH02`, supplies reused **parsed** exact-order corroboration. No characteristics transfer between the two orders.
- **F:** [Siemens Product Information A5E00390472 AA, August 2004](https://cache.industry.siemens.com/dl/files/415/19659415/att_41963/v1/Produktinformation_FM-Pos.pdf?download=true), English validity table on the **second PDF page**, supplies reused **parsed** FM353/FM354 positioning identity/type evidence. **Printed pagination is unestablished**; the second PDF page is not called printed p2. FM354's narrower servo-positioning type comes from B.

Reader failures remain separate from usable parsed/indexed evidence:

- Position 167 Mall reader request returned 403; no usable evidence.
- Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate.
- Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate.
- ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate.
- FM352 support-manual reader request returned 403; no usable evidence.
- FM353 support-manual URL was inaccessible via the reader; no usable evidence.

Reader 403s and size limits are access observations, not successful Siemens-origin
HTTP status or usable document reads. Printed pages are not assumed viewer indices.
Visual inspection and successful direct-origin HTTP status remain **NOT OBSERVED**.
No fresh retrieval, manufacturer research or lifecycle verification is claimed.

Twenty separate `Siemiran` hash-bound approvals bind the following transcribed
merged-registry hashes. Actual UTC recording observations are
`2026-11-24T19:01:55.331Z` (linguistic) and
`2026-11-24T19:01:55.333Z` (technical): **recording times, not PM review times**,
and separate from GitHub reviews. They bind draft
`fd516cfdd92d494a2b17bc9e1f712734b3e004f1`; approval head
`57141752226e1be1dbbb4baca5bef7834abf6163` retains its reviewed payloads.
Each transcription was checked against merged source, the reviewed head and
PR #101; no production content hash was recomputed.

| Exact MLFB | Production content hash bound by both separate role records |
| --- | --- |
| `6AG1343-1GX31-4XE0` | `sha256:b6f66d381313bed1c6d70277cde4adac4c799a9fce3038bbad312544a26e5bac` |
| `6ES7350-1AH03-0AE0` | `sha256:28f66d2700933ee658907e9650ded8f58e1209755fcd301682395eb35657ff83` |
| `6ES7350-2AH00-0AE0` | `sha256:d298aa7c3eefe248fe8bfb6a33717836d5ee2a51b429ee1ca32d983b1786205b` |
| `6ES7350-2AH01-0AE0` | `sha256:579c10f639520675f95caf0d368be2522e0c3b95181819baa102873653bd0051` |
| `6AG1350-2AH01-4AE0` | `sha256:dfee312de5f9341b2b92e7399b235c3f87e9b3b38a5466d844d14e5a5e7c29e6` |
| `6ES7351-1AH01-0AE0` | `sha256:212f9ed9aa3d3848d251dcb5c88cd9c8f624bcc268a0bc28db621dadca84b467` |
| `6ES7351-1AH02-0AE0` | `sha256:a1b32474533bac0515ad26b3392a8e2d52576d153983c2e81aa140af0bdcffae` |
| `6ES7352-1AH02-0AE0` | `sha256:8f2cd62d9b6190e47c09799db4b8fa5aa173680270132ec91c0cc0c44dd6acb0` |
| `6ES7353-1AH01-0AE0` | `sha256:9b70d41d3cc7cf9dc6c68d7e0101b61d7f1abb5b61e23037a7e042887c9278f4` |
| `6ES7354-1AH01-0AE0` | `sha256:ba2961c36ace7f4f835779673f90eba4218ca74e173d2cfa81d053a09ad0ee7c` |

**PASS (REUSED)** - Batch 22's Product-copy validator, focused lint on both
implementation files and production build each exited `0`, once each on final
changes at reviewed head `57141752226e1be1dbbb4baca5bef7834abf6163`.
The build included TypeScript and 774/774 static pages. Reviewed head and squash
share exact tree `10154b800daadc12c5f53891ded59415bc64dd72`.
This Markdown-only reconciliation leaves all application, canonical data,
dependency and build content unchanged. Application checks, product-hash
recomputation/audits and manufacturer research/retrieval are **NOT RUN** here.

The recorded implementation comparison preserved all 125 prior entries in order,
with unchanged content, review metadata and production hashes. All 135 reviewed
draft payloads, typed segments, bindings, order, provenance and hashes matched
draft `fd516cfdd92d494a2b17bc9e1f712734b3e004f1`. Twenty independent mutations
(one text and one segment-kind case per Product) each staled both approval roles.
These are reused implementation results, not newly executed application checks.
The completed-through-Batch-21 125-entry cohort keeps its separate membership
and ordering assertion. Explicit disjoint membership separates those 125 IDs
from ten Batch 22 IDs; a separate assertion checks membership and order across
the full 135-entry registry. All earlier cohort checks and boundaries remain.

Recorded Batch 22 implementation CI on reviewed head and squash was absent:
zero workflow runs, check runs and statuses, with combined `pending`; this is
absent CI, not passing CI. Fresh documentation audits and documentation PR/CI
observations belong in the task report.

The catalog contains 382 Products (186 S7-1200 / 196 S7-300). There are 135 private
drafts, 135 current approvals per role, 135 current dual approvals, zero pending
roles and 247 products without drafts. Activation remains invalid at
`overlayCount=135`, `approvedCount=135` and `missingIds.length=247`
(`135/135/247`), with capability absent. Active overlays remain 0/382, publication
is disabled, and public FA/EN copy stays canonical English/LTR. Complete
382/382 current dual approvals and separate launch authorization remain required.

Overrides remain 10 Products / 20 assignments / 7 unique strings (`10/20/7`),
with an empty global allowlist; Batch 22 added zero overrides. The eleven
lifecycle omissions, including IM 178-4, and separate S7-300 provenance
classification (185 Siemens-official verified / 11 explicitly unverified) remain.

Batch 23 remains unstarted and outside this documentation task's scope.
Selection, readiness and future scope require separate authorization. Admin
Panel and Automation remain gated; completed-copy website inspection is pending.

<a id="2026-11-22---batch-21-private-product-copy-checkpoint-current-state"></a>

## 2026-11-22 - Batch 21 Private Product-copy Checkpoint (Historical Snapshot)

Historical Batch 21 checkpoint (125/257): the following dated facts, evidence
and prospective workflow are preserved.

[PR #99](https://github.com/Siemiran/Siemiran/pull/99) merged as
`c1c1779a4e019b6a49b8fae96dae0762e0b16d50`. See [CHANGELOG.md](CHANGELOG.md#2026-11-22---pr-99-complete-batch-21-private-drafts-and-dual-approvals)
for the sole parent, server merge time, exact reviewed tree and implementation scope.

Approval covers **exact MLFB plus communication-processor type only** for every row.
Canonical variants are binding metadata, not approval of embedded characteristics.
The ten `ai-assisted` entries retain identical short and single-paragraph long copy:
`text` introduction `مدل `, one `technical` exact MLFB, and `text` suffix
`، پردازندهٔ ارتباطی است.`. Titles, interfaces, protocols, performance, compatibility,
lifecycle, certification and availability remain outside approval.

| Canonical position | Exact MLFB | Stable Product ID | Canonical variant | Evidence / printed reference |
| --- | --- | --- | --- | --- |
| 155 | `6GK7343-1GX21-0XE0` | `siemens-s7-300-cp343-1-advanced-gx21-0xe0` | `industrial-ethernet-advanced` | A / printed p12, CP300 table |
| 156 | `6GK7343-1FX00-0XE0` | `siemens-s7-300-cp343-1-erpc-fx00-0xe0` | `industrial-ethernet-erpc` | A / printed p12, CP300 table |
| 157 | `6FL4343-1CX10-0XE0` | `siemens-s7-300-cp343-1-bacnet-cx10-0xe0` | `bacnet` | A / printed p12, CP300 table |
| 158 | `6GK7343-1CX00-0XE0` | `siemens-s7-300-cp343-1-lean-cx00-0xe0` | `industrial-ethernet-lean` | B type + identity; C predecessor / pp54–55 |
| 159 | `6AG1343-1CX10-2XE0` | `siemens-siplus-s7-300-cp343-1-lean-cx10-2xe0` | `industrial-ethernet-lean` | C / printed p3, exact SIPLUS identity/type |
| 160 | `6GK7343-1EX00-0XE0` | `siemens-s7-300-cp343-1-ex00-0xe0` | `industrial-ethernet` | B type + identity; E / printed p1/2 identity |
| 161 | `6GK7343-1EX10-0XE0` | `siemens-s7-300-cp343-1-ex10-0xe0` | `industrial-ethernet` | B type + identity; E / printed p1/2 identity |
| 162 | `6GK7343-1EX20-0XE0` | `siemens-s7-300-cp343-1-ex20-0xe0` | `industrial-ethernet` | B type + identity; E / printed p1/2 identity |
| 163 | `6GK7343-1HX00-0XE0` | `siemens-s7-300-cp343-1-pn-hx00-0xe0` | `profinet` | B type + identity; E / printed p1/2 identity |
| 164 | `6AG1343-1EX30-7XE0` | `siemens-siplus-s7-300-cp343-1-ex30-7xe0` | `industrial-ethernet` | D / printed p3, exact SIPLUS identity/type |

All ten are S7-300 CP 343-1 communication processors. The IT-to-Advanced boundary
after position 154 and the ERPC, BACnet, Lean, standard, PN and SIPLUS distinctions
remain binding metadata outside copy claims. The `6FL`, `6GK` and `6AG` identities,
both SIPLUS orders versus standard orders, GX20/GX21, CX00/CX10 and the individual
EX00/EX10/EX20/EX30 and HX00 revisions remain distinct. No characteristics are
transferred between prefixes, revisions or variants.

- **A:** [Siemens supplier declaration, February 2025](https://cache.industry.siemens.com/dl/files/142/109983142/att_1315774/v1/c02-suppliers_declaration_of_conformity_2025-02-05.pdf), printed p12, CP300 table, is reused **parsed** evidence for exact GX21, FX00 and BACnet identity/type rows only. The supplier declaration supports identity and type only; no certification claim is made.
- **B:** [Siemens S7-routing note 78906145](https://cache.industry.siemens.com/dl/files/145/78906145/att_76780/v1/78906145.pdf), section 2.3.2.2, provides reused **parsed exact-order rows** for CX00, EX00, EX10, EX20 and HX00. Their communication-processor type comes from the separate **indexed Chinese type heading**; the parsed Chinese heading is garbled. Printed pagination is **unestablished**, not inferred from viewer indices.
- **C:** [Siemens CP 343-1 Lean manual, 12/2018, C79000-G8976-C198-08](https://cache.industry.siemens.com/dl/files/456/23643456/att_973772/v1/GH_CP343-1-Lean-CX10_76.pdf) supplies reused **parsed** exact SIPLUS `6AG1343-1CX10-2XE0` identity/type on printed p3. Section 7.3.2, printed p54, and Table 7-1, printed p55, separately identify standard CX00 as a predecessor; CX00 type comes from B. No CX10 characteristics are transferred to CX00, and SIPLUS and standard orders remain distinct.
- **D:** [Siemens CP 343-1 manual, 12/2018, C79000-G8976-C201-08](https://cache.industry.siemens.com/dl/files/272/24485272/att_973778/v1/GH_CP343-1-EX30_76.pdf), printed p3, supplies reused **parsed** exact SIPLUS `6AG1343-1EX30-7XE0` identity/type. It remains distinct from standard EX30.
- **E:** [Siemens routing overview, Entry 584459](https://cache.industry.siemens.com/dl/files/459/584459/att_109849/v7/584459_overview_cps_en.pdf), printed p1/2, provides reused **parsed identity corroboration only** for separate EX00, EX10, EX20 and HX00 exact orders. Their type evidence comes from B.

The two canonical support-manual reader requests, `IE_CP_S7-300_e.pdf` and
`hy_S7-CPs-IE_76.pdf`, each returned a reader **403** and supplied no usable
evidence. These failures are separate from usable parsed/cache evidence and the
indexed Chinese type heading. Printed pages are not assumed viewer indices.
Visual inspection and successful direct-origin HTTP status remain **NOT OBSERVED**.
No fresh retrieval, manufacturer research or lifecycle verification is claimed;
earlier evidence qualifications remain preserved in their historical records.

Twenty separate `Siemiran` hash-bound approvals, one linguistic and one technical
record per Product, bind the recorded hashes below. Actual UTC recording
observations are `2026-11-22T19:54:14.570Z` (linguistic) and
`2026-11-22T19:54:14.594Z` (technical). These are **recording times, not PM review
times**, and the registry approvals are separate from GitHub reviews. They bind
draft `c267ffa67444d21fdfe816221889246a96571120`; approval commit
`a29da517f2f6b7fa96ed5fc64f5b603f6e597c09` preserves its reviewed payloads.
This table transcribes merged-registry metadata; no production hash is recomputed.

| Exact MLFB | Production content hash bound by both separate role records |
| --- | --- |
| `6GK7343-1GX21-0XE0` | `sha256:88359626f1ad601d449430b1b90dfba03a9280504c9ca14429ec40631a9dd0b1` |
| `6GK7343-1FX00-0XE0` | `sha256:8f0dee9c1b276a78e5b1483357be30bb6a95a7cc2c4f58c610b38aae9a9673ad` |
| `6FL4343-1CX10-0XE0` | `sha256:c57c0c123fbabfe64d0630d6268347caaa00fb2056c14bdee09969cce0e3cbb0` |
| `6GK7343-1CX00-0XE0` | `sha256:6dba0342353992e6f23eee26807b21b47775429eefe35b8968b8d9563e3ef99f` |
| `6AG1343-1CX10-2XE0` | `sha256:95424da2b03ded957fc7e65702fbb6c90a174ed42c3fbe21b4871da4b2edfa94` |
| `6GK7343-1EX00-0XE0` | `sha256:59a970a5f52934f6d312282b0e9f6ce71399335e6b3954371758c5de4ecc9a8e` |
| `6GK7343-1EX10-0XE0` | `sha256:561f3d48f5cc5d386586b9750871d16857a6297b7d9656ce284a32e7867ef3d9` |
| `6GK7343-1EX20-0XE0` | `sha256:ff7cfa1bea74e03d43013facefcc5ca24501b40994540e8a58667401059442d0` |
| `6GK7343-1HX00-0XE0` | `sha256:163daf3e1695e70083332b8e097c862d553855424edc21d6b2fdeff79a6bda54` |
| `6AG1343-1EX30-7XE0` | `sha256:d9497214759749ab080156b63d1cd6ae1ad1012683fdbdc72cccc9ed3be9019d` |

**PASS (REUSED)** - Batch 21's Product-copy validator, focused lint on both
implementation files and production build each exited `0` at reviewed head
`a29da517f2f6b7fa96ed5fc64f5b603f6e597c09`. The build included TypeScript and
774/774 static pages. Reviewed head and squash share exact tree
`83923572a8cf05fc8306873db0eb77e5063bed88`. This documentation change leaves all
application, canonical data, dependency and build content unchanged, preserving
those results' applicability. Application checks, production hash audits and
manufacturer research/retrieval are **NOT RUN** in this documentation task.

The recorded implementation comparison preserved all 115 prior entries in order,
with unchanged content, review metadata and production hashes. All 125 reviewed
draft payloads, typed segments, bindings, order, provenance and hashes remained
unchanged from draft `c267ffa67444d21fdfe816221889246a96571120`.
Twenty independent text/segment-kind mutations, two per Product, each staled
both roles. These are reused implementation results, not new application checks
or hash audits. Batch 19 and Batch 20 cohort ordering checks remain scoped;
the completed-through-Batch-20 cohort retains its exact 115-entry order.
Explicit disjoint membership separates those 115 completed IDs from ten Batch 21
IDs; a separate assertion verifies membership and order across the full 125-entry
registry. Earlier cohort checks and boundaries remain intact.

Recorded Batch 21 implementation CI was absent on the reviewed head and squash:
zero workflow runs, check runs and statuses, with empty rollup and combined
`pending`; this is absent CI, not passing CI. Fresh documentation checks and
documentation PR/CI observations belong in the task report.

The catalog contains 382 Products (186 S7-1200 / 196 S7-300). There are 125 private
drafts, 125 current approvals per role, 125 current dual approvals, zero pending
roles and 257 products without drafts. Activation remains invalid at
`overlayCount=125`, `approvedCount=125` and `missingIds.length=257`, with capability
absent. Active overlays remain 0/382, publication is disabled, and public FA/EN
copy stays canonical English/LTR. Complete 382/382 current dual approvals and
separate launch authorization remain required.

Overrides remain 10 Products / 20 assignments / 7 unique strings with an empty
global allowlist. Batch 21 added zero overrides. The eleven public lifecycle
omissions, including IM 178-4, and separate S7-300 provenance classification
(185 Siemens-official verified / 11 explicitly unverified) remain in effect.

Batch 22 remains unstarted and outside this task's scope. Product selection and
future scope require separate authorization. Admin Panel and Automation remain
gated; the dedicated completed-copy website inspection remains pending.

Batch 20's 115/267 checkpoint and all earlier records below are historical;
their dated scope, evidence qualifications and prospective workflows are preserved.

## 2026-11-22 - Batch 20 Private Product-copy Checkpoint (Historical Snapshot)

Historical Batch 20 checkpoint (115/267): the following scope, counts and
prospective workflow describe Batch 20 at its merge and are superseded above.

[PR #97](https://github.com/Siemiran/Siemiran/pull/97) merged as
`541386b2775cf21270a4708bd37a144cac3b90f7`. See [CHANGELOG.md](CHANGELOG.md#2026-11-22---pr-97-complete-batch-20-private-drafts-and-dual-approvals-historical-snapshot)
for the sole parent, server merge time, exact reviewed tree and implementation scope.

Approval covers **exact MLFB plus communication-processor type only** for every row.
Canonical variants are binding metadata, not approval of embedded characteristics.
The ten `ai-assisted` entries retain identical short and single-paragraph long copy:
`text` introduction `مدل `, one `technical` exact MLFB, and `text` suffix
`، پردازندهٔ ارتباطی است.`. Titles, interfaces, protocols, performance, compatibility,
lifecycle, certification and availability remain outside approval.

| Canonical position | Exact MLFB | Stable Product ID | Canonical variant | Evidence / printed reference |
| --- | --- | --- | --- | --- |
| 145 | `6GK7343-2AH00-0XA0` | `siemens-s7-300-cp343-2-ah00-0xa0` | `as-interface` | A / p19 identity; indexed p94 type |
| 146 | `6GK7343-2AH01-0XA0` | `siemens-s7-300-cp343-2-ah01-0xa0` | `as-interface` | A + B / p19 identity; indexed p2/40 type |
| 147 | `6GK7343-2AH10-0XA0` | `siemens-s7-300-cp343-2p-ah10-0xa0` | `as-interface-plus` | A / p19 identity; indexed p94 type |
| 148 | `6GK7343-2AH11-0XA0` | `siemens-s7-300-cp343-2p-ah11-0xa0` | `as-interface-plus` | A + B / p19 identity; indexed p2/40 type |
| 149 | `6GK7342-2AH00-0XA0` | `siemens-s7-300-cp342-2-ah00-0xa0` | `as-interface` | C / p77 identity; pA-1 and pC-1 |
| 150 | `6GK7342-2AH01-0XA0` | `siemens-s7-300-cp342-2-ah01-0xa0` | `as-interface` | C / p77 identity; glossary pC-1 type |
| 151 | `6GK7343-1BA00-0XE0` | `siemens-s7-300-cp343-1-iso-ba00-0xe0` | `industrial-ethernet-iso` | D / indexed type; parsed identity p1/2 |
| 152 | `6GK7343-1GX00-0XE0` | `siemens-s7-300-cp343-1it-gx00-0xe0` | `industrial-ethernet-it` | E / separate predecessor §7.2, pB3-22 |
| 153 | `6GK7343-1GX11-0XE0` | `siemens-s7-300-cp343-1it-gx11-0xe0` | `industrial-ethernet-it` | E / cover; ppB3-5/B3-22 |
| 154 | `6GK7343-1GX20-0XE0` | `siemens-s7-300-cp343-1it-gx20-0xe0` | `industrial-ethernet-it` | E / cover; ppB3-5/B3-22 |

Positions 145–150 are AS-Interface variants; positions 151–154 are ISO/IT variants.
The boundary at 150/151 is canonical subfamily metadata outside copy claims.
GX00, GX11 and GX20 are separate exact identities, not interchangeable variants;
no newer characteristics are transferred to GX00. AH00 characteristics are not
transferred to AH01, and CP 343-2 / CP 343-2P identities remain distinct.

- **A:** [PCS 7 AS-Interface Library V9.0 SP2](https://cache.industry.siemens.com/dl/files/336/109773336/att_1004103/v1/manual_asi_pcs7_library_v90sp2_en-US.pdf?download=true), section 1.7.2 Supported modules, printed p19, is reused **parsed** evidence for all four exact CP 343-2/2P identities. The separate [AS-Interface system manual](https://cache.industry.siemens.com/dl/files/840/26250840/att_109960/v1/AS-Interface_System-Manual_2008-11_X-2010-09_en-US.pdf), section 6.1.3.2, printed p94, supplies **indexed-only** AH00/AH10 type evidence, not a parsed read.
- **B:** [Siemens IC 10 (2025)](https://cache.industry.siemens.com/dl/files/994/109771994/att_1311260/v1/SIRIUS_IC10_chap02_English_2025_202501240945406042.pdf), selection and ordering data, printed p2/40, is reused **indexed-only** type evidence for exact CP 343-2 AH01 and CP 343-2P AH11. It is not a parsed document read.
- **C:** [Released Modules V8.0](https://cache.industry.siemens.com/dl/files/475/61187475/att_62477/v1/S7pcshwb_en-US.pdf), section 13.2, printed p77, is reused **parsed** evidence for both exact CP 342-2 identities. The [CP 342-2 manual](https://cache.industry.siemens.com/dl/files/328/1123328/att_80869/v1/CP342_e.pdf?download=true), printed pA-1 for AH00 and glossary pC-1 for product type, is reused parsed evidence; AH00 characteristics are not transferred to AH01.
- **D:** The [exact BA00 Siemens SiePortal entry](https://sieportal.siemens.com/en-ww/products-services/detail/6GK7343-1BA00-0XE0?tree=CatalogTree) supplies reused **indexed-only** type text. The [Siemens routing overview](https://cache.industry.siemens.com/dl/files/459/584459/att_109849/v7/584459_overview_cps_en.pdf), printed p1/2, supplies reused **parsed** exact-identity text. The direct-reader JavaScript shell is distinct from indexed type evidence.
- **E:** [Siemens CP 343-1 IT manual, 06/2003](https://cache.industry.siemens.com/dl/files/544/8776544/att_104755/v1/ghb3431it_e.pdf), cover and printed ppB3-5/B3-22, is reused **parsed** evidence. GX00 is separately identified as a predecessor in section 7.2, printed pB3-22; GX00, GX11 and GX20 remain distinct, without transfer of newer characteristics to GX00.

Reported reader **403s** for the canonical AS-Interface library, Released Modules
and `78906145.pdf` supplied no parsed evidence. The IC 10 reader request returned
**404**; its usable evidence remains indexed-only. The system-manual reader
rejected **40,107,922 bytes**: a reader size limit, not a Siemens-origin HTTP status.
Direct BA00 SiePortal access returned a **JavaScript shell**, distinct from indexed
type text. Printed pages are not assumed viewer indices. Visual inspection and
successful direct-origin HTTP status remain **NOT OBSERVED**. No fresh retrieval,
manufacturer research or lifecycle verification is claimed. Earlier evidence
qualifications remain preserved in their historical records.

Twenty separate `Siemiran` hash-bound approvals, one linguistic and one technical
record per Product, bind the recorded hashes below. Actual UTC recording
observations are `2026-11-22T18:39:22.991Z` (linguistic) and
`2026-11-22T18:39:23.902Z` (technical). These are **recording times, not PM review
times**, and the registry approvals are separate from GitHub reviews. They bind
draft `2a3db21d07e60e2f86bbc78f525af3963ca7ba08`; approval commit
`f96e0ea1c6e7ec692d2e9d95d20ce2ff7f196e2c` preserves its reviewed payloads.
This table transcribes merged-registry metadata; no production hash is recomputed.

| Exact MLFB | Production content hash bound by both separate role records |
| --- | --- |
| `6GK7343-2AH00-0XA0` | `sha256:6ec21d4284b83227075b250107e828f28a528048f6d24cda84cf8ba97211535c` |
| `6GK7343-2AH01-0XA0` | `sha256:7bbc35c13b6d09501a026d8691b7b4cd733cdcf3d1925f80909483f8fac64fb5` |
| `6GK7343-2AH10-0XA0` | `sha256:0b5f9facca8df37c940cdc94e91ad4260c7e2e980b4b437847a9e5c73c284b2e` |
| `6GK7343-2AH11-0XA0` | `sha256:e074ff6ed8b1e2944502fdfe868a73ddef692e39dfe0189cd05c259cc1375930` |
| `6GK7342-2AH00-0XA0` | `sha256:4344cfdc77d02e1e21104238889943752cbf04fdb8217c7f0e52dfdfc66b1000` |
| `6GK7342-2AH01-0XA0` | `sha256:e9d6ae394bda5f9796f7f4191b1eadb69680c85a1caf8ce788f5dab4aaede64f` |
| `6GK7343-1BA00-0XE0` | `sha256:d3c8c1652d0daf8f1f8fafd5f3d7c492214cd7906a33fe48950e4b3221969f72` |
| `6GK7343-1GX00-0XE0` | `sha256:50dee404b38d6776774cfd358b2cf9e59318b537fd5eb846ffc97a8e367e3173` |
| `6GK7343-1GX11-0XE0` | `sha256:948ae7bdabeee1f3189079888ecd7347e6115678b071de033dfc9fb2a57d6904` |
| `6GK7343-1GX20-0XE0` | `sha256:6a9b8d5ebeca94afbf10ad0796b2c13347a69d28631727ae6ed14b4210a1f6f3` |

**PASS (REUSED)** - Batch 20's Product-copy validator, focused lint and
production build each exited `0` at reviewed head
`f96e0ea1c6e7ec692d2e9d95d20ce2ff7f196e2c`. The build included TypeScript and
774/774 static pages. Reviewed head and squash share exact tree
`a866bee814bcc6bbbd369712e660dbec0bf1bfaa`. This documentation change leaves all
application, canonical data, dependency and build content unchanged, preserving
those results' applicability. Application checks, production hash audits and
manufacturer research/retrieval are **NOT RUN** in this documentation task.

The recorded implementation comparison preserved all 105 prior entries in order,
with unchanged content, review metadata and production hashes. All 115 reviewed
draft payloads, typed segments, bindings, order, provenance and hashes remained
unchanged from draft `2a3db21d07e60e2f86bbc78f525af3963ca7ba08`.
Twenty independent text/segment-kind mutations, two per Product, each staled
both roles. These are reused implementation results, not new application checks
or hash audits. Earlier cohort checks and boundaries remain intact. Batch 19's
ordering assertion checks its completed cohort; a separate assertion verifies
membership and order across the full 115-entry registry.

Recorded Batch 20 implementation CI was absent on the reviewed head and squash:
zero workflow runs, check runs and statuses, with empty rollup and combined
`pending`; this is absent CI, not passing CI. Fresh documentation checks and
documentation PR/CI observations belong in the task report.

The catalog contains 382 Products (186 S7-1200 / 196 S7-300). There are 115 private
drafts, 115 current approvals per role, 115 current dual approvals, zero pending
roles and 267 products without drafts. Activation remains invalid at
`overlayCount=115`, `approvedCount=115` and `missingIds.length=267`, with capability
absent. Active overlays remain 0/382, publication is disabled, and public FA/EN
copy stays canonical English/LTR. Complete 382/382 current dual approvals and
separate launch authorization remain required.

Overrides remain 10 Products / 20 assignments / 7 unique strings with an empty
global allowlist. Batch 20 added zero overrides. The eleven public lifecycle
omissions, including IM 178-4, and separate S7-300 provenance classification
(185 Siemens-official verified / 11 explicitly unverified) remain in effect.

Batch 21 remains unstarted and outside this task's scope. Product selection and
future scope require separate authorization. Admin Panel and Automation remain
gated; the dedicated completed-copy website inspection remains pending.

Batch 19's 105/277 checkpoint and all earlier records below are historical;
their dated scope, evidence qualifications and prospective workflows are preserved.

## 2026-11-21 - Batch 19 Private Product-copy Checkpoint (Historical Snapshot)

Historical Batch 19 checkpoint (105/277): the following scope, counts and
prospective workflow describe Batch 19 at its merge and are superseded above.

[PR #95](https://github.com/Siemiran/Siemiran/pull/95) merged as
`416495b83f071b9b105d30a35cb04ab5f3b17131`. See
[CHANGELOG.md](CHANGELOG.md#2026-11-21---pr-95-complete-batch-19-private-drafts-and-dual-approvals-historical-snapshot)
for the sole parent, server merge time, identical reviewed tree and implementation scope.

Approval covers **exact MLFB plus communication-processor type only** for every row.
The canonical variant is binding metadata, not approval of its embedded characteristics.
The ten `ai-assisted` entries have identical short and single-paragraph long copy:
`text` introduction `مدل `, one `technical` exact MLFB, and `text` suffix
`، پردازندهٔ ارتباطی است.`. Titles, interfaces, protocols, performance, compatibility,
lifecycle, certification and availability are outside approval.

| Canonical position | Exact MLFB | Stable Product ID | Canonical variant | Evidence / printed reference |
| --- | --- | --- | --- | --- |
| 135 | `6GK7342-5DF00-0XE0` | `siemens-s7-300-cp342-5-fo-df00-0xe0` | `profibus-dp-fo` | A / p12 |
| 136 | `6AG1342-5DA03-7XE0` | `siemens-siplus-s7-300-cp342-5-da03-7xe0` | `profibus-dp` | B / indexed ordering data; page unestablished |
| 137 | `6GK7343-1EX11-0XE0` | `siemens-s7-300-cp343-1-ex11-0xe0` | `industrial-ethernet` | C / cover and pB1–5 |
| 138 | `6GK7343-1EX21-0XE0` | `siemens-s7-300-cp343-1-ex21-0xe0` | `industrial-ethernet` | D / Table 1–1 p29 |
| 139 | `6GK7343-1EX30-0XE0` | `siemens-s7-300-cp343-1-ex30-0xe0` | `industrial-ethernet` | D / Table 1–1 p29 |
| 140 | `6GK7343-1CX10-0XE0` | `siemens-s7-300-cp343-1-lean-cx10-0xe0` | `industrial-ethernet-lean` | D / Table 1–1 p29 |
| 141 | `6GK7343-1GX30-0XE0` | `siemens-s7-300-cp343-1-advanced-gx30-0xe0` | `industrial-ethernet-advanced` | D / Table 1–1 p29 |
| 142 | `6GK7343-1GX31-0XE0` | `siemens-s7-300-cp343-1-advanced-gx31-0xe0` | `industrial-ethernet-advanced` | D / Table 1–1 p29 |
| 143 | `6GK7343-5FA00-0XE0` | `siemens-s7-300-cp343-5-fa00-0xe0` | `profibus-fms` | E / p23 |
| 144 | `6GK7343-5FA01-0XE0` | `siemens-s7-300-cp343-5-fa01-0xe0` | `profibus-fms` | E / pp3 and 23 |

- **A:** [Siemens February 2025 supplier declaration](https://cache.industry.siemens.com/dl/files/142/109983142/att_1315774/v1/c02-suppliers_declaration_of_conformity_2025-02-05.pdf), CP300 table, printed p12. Reused parsed readiness text supports exact identity and type only; no certification claim is inferred.
- **B:** [Siemens ST 70 (2021)](https://cache.industry.siemens.com/dl/files/167/109744167/att_1076941/v1/simatic-st70-complete-english-2021.pdf), SIPLUS CP 342-5 ordering data. Reused **indexed-only** text identifies exact `6AG1342-5DA03-7XE0`; printed page is unestablished. This is not a parsed document read, and the standard `6GK7342-5DA03-0XE0` is not substituted.
- **C:** [Siemens CP 343-1 manual, 02/2003](https://cache.industry.siemens.com/dl/files/308/8777308/att_39695/v1/ghb3431_e.pdf), cover and printed pB1–5. Reused parsed text identifies EX11 separately.
- **D:** [Siemens LCom manual, 02/2013](https://cache.industry.siemens.com/dl/files/385/48955385/att_10839/v2/lcom_communication_library_simatic_v1_2.pdf), section 1.4 Table 1–1 CP types, printed p29. Reused parsed text separately identifies EX21, EX30, CX10, GX30 and GX31.
- **E:** [Siemens CP 343-5 manual, 05/2023](https://cache.industry.siemens.com/dl/files/841/8778841/att_1143234/v1/GHB_CP343-5_76.pdf), section 5.1.1 printed p23 for FA00; printed pp3 and 23 for FA01. Reused parsed text retains their separate identities; no FA01 characteristics are transferred to FA00.

Printed pages are not assumed viewer indices. Reported support-PDF and SIPLUS Mall
reader **403s**, the ST 70 reader size limit (25,626,498 bytes), and the GX30
JavaScript shell supplied no usable evidence. The size limit is not a Siemens-origin
HTTP status. Visual inspection and successful direct-origin HTTP status remain
**NOT OBSERVED**. No fresh retrieval, manufacturer research or lifecycle verification
is performed in this documentation task. Earlier evidence qualifications remain preserved.

Twenty separate `Siemiran` hash-bound approvals bind the unchanged production hashes
below, one linguistic and one technical record per Product. Actual UTC recording
observations are `2026-11-21T19:34:16.592Z` (linguistic) and
`2026-11-21T19:34:43.097Z` (technical). These are **recording times, not PM review
times**, and the records are separate from GitHub reviews. They bind draft
`4a36081e61e9a2ea3fe6e9d403b1edac053f1184`; approval commit
`2a0639e01512e152f3ec6e90517cb8f34d9b8d8a` preserves its payloads.
These values are recorded merged-registry metadata, not newly computed hashes.

| Exact MLFB | Production content hash bound by both separate role records |
| --- | --- |
| `6GK7342-5DF00-0XE0` | `sha256:8a10bbefa9b9dfcba577ee23d8e88e514f94efeb3042f261c079f28d6f4b212d` |
| `6AG1342-5DA03-7XE0` | `sha256:8bca868dafcd12e26879a31eb0464245218ba1b0d4a812a8f38feae971d402d1` |
| `6GK7343-1EX11-0XE0` | `sha256:7c51652d24a1e3dfa619a7c81abdb15e164b5ae572c6ac0a17412156e5655d50` |
| `6GK7343-1EX21-0XE0` | `sha256:eb4c9ad10b1147ae31a3fae2e60b5d86d819dedf0ad4524fec659914c5e34f6a` |
| `6GK7343-1EX30-0XE0` | `sha256:1ecd4cbfd29c2c1155c9ee9ba4910f600484db58b8d7079f024da0d93b5a4c3c` |
| `6GK7343-1CX10-0XE0` | `sha256:7136ddd83d4ffe861db78cc932cc1952e9547d30b1a42da77737c0d02c5c5eff` |
| `6GK7343-1GX30-0XE0` | `sha256:897acc1cae3276fcc331b67cda48c8b779fb82ee2e3c9439a8d364620631603d` |
| `6GK7343-1GX31-0XE0` | `sha256:e23e8f722fc337c9c9c9fc20861f3a53b489369e3ed7dc0d928a756c65660aa2` |
| `6GK7343-5FA00-0XE0` | `sha256:70f50596cc143e6d61be0b890a42961e3bdf786067a5ec8e4efbd9a4b2b935d5` |
| `6GK7343-5FA01-0XE0` | `sha256:e7117ea60b88d95799b82a10acca66e54f1f17a00abe30be4374ab4a514c3f43` |

**PASS (REUSED)** - Batch 19's Product-copy validator, focused lint and
production build each exited `0` at reviewed head
`2a0639e01512e152f3ec6e90517cb8f34d9b8d8a`. The build included TypeScript and
774/774 static pages. Reviewed head and squash share exact tree
`d9ccd47bd094cead4ae7fc84618b312be7f4728f`. Application, canonical data,
dependencies and build content are unchanged by this eight-document task.
Application checks, hash audits and manufacturer research/retrieval are
**NOT RUN** here.

The recorded preservation comparison retained all 95 earlier entries in order,
with unchanged content, review metadata and production hashes. All 105 draft
payloads, typed segments, bindings, order, provenance and hashes remained
unchanged from draft `4a36081e61e9a2ea3fe6e9d403b1edac053f1184`.
Twenty independent text/segment-kind mutation cases each staled both roles.
Completed-batch checks and prior membership boundaries remain intact. Explicit
disjoint membership admits only the 95 completed IDs and ten Batch 19 IDs,
using filtering rather than positional slicing. These are reused implementation
results, not new application checks or production hash audits.

Recorded Batch 19 implementation CI was absent: zero checks, statuses and
workflow runs, empty rollup and combined `pending`; this is not passing CI.
Fresh documentation checks and documentation PR/CI observations belong in the
task report.

The catalog contains 382 Products (186 S7-1200 / 196 S7-300). There are 105 private
drafts, 105 current approvals per role, 105 current dual approvals, zero pending
roles and 277 products without drafts. Activation remains invalid at
`overlayCount=105`, `approvedCount=105` and `missingIds.length=277`, with capability
absent. Active overlays remain 0/382, publication is disabled, and public FA/EN
copy stays canonical English/LTR. Complete 382/382 current dual approvals and
separate launch authorization remain required.

Overrides remain 10 Products / 20 assignments / 7 unique strings with an empty
global allowlist. Batch 19 added zero overrides. The eleven public lifecycle
omissions, including IM 178-4, and separate S7-300 provenance classification
(185 Siemens-official verified / 11 explicitly unverified) remain in effect.

Batch 20 remains unstarted and outside this task's scope. Product selection and
future scope require separate authorization. Admin Panel and Automation remain
gated; the dedicated completed-copy website inspection remains pending.

Batch 18's 95/287 checkpoint below and all earlier checkpoints are historical.
Their records, evidence qualifications and prospective workflows describe their dated context.

## 2026-11-20 - Batch 18 Private Product-copy Checkpoint (Historical Snapshot)

Historical Batch 18 checkpoint (95/287): the following scope, counts and
prospective workflow describe Batch 18 at its merge and are superseded above.

[PR #93](https://github.com/Siemiran/Siemiran/pull/93) merged as
`800094010e6ada6199652168d74274a87f1f6be2`. See
[CHANGELOG.md](CHANGELOG.md#2026-11-20---pr-93-complete-batch-18-private-drafts-and-dual-approvals-historical-snapshot) for its reviewed head, identical tree,
sole parent, server merge time and two-file implementation scope.

Approval covers **exact MLFB plus communication-processor type only** for each
row. Interfaces, performance, compatibility, lifecycle, certification and
availability are excluded. Canonical variants and Product IDs below are bindings,
not approval of interface or behavioral claims embedded in their identifiers.
The ten `ai-assisted` entries retain identical three-segment short descriptions
and single-paragraph long descriptions: Persian introduction, one `technical`
exact MLFB and the Persian communication-processor suffix.

| Canonical position | Exact MLFB | Stable Product ID | Canonical variant | Evidence / printed reference |
| --- | --- | --- | --- | --- |
| 125 | `6ES7340-1CH02-0AE0` | `siemens-s7-300-cp340-rs422-485-1ch02-0ae0` | `rs422-485` | E1 / Table 1-1 p11 |
| 126 | `6ES7341-1AH01-0AE0` | `siemens-s7-300-cp341-rs232-1ah01-0ae0` | `rs232` | E2 / Table 2-7 |
| 127 | `6ES7341-1AH02-0AE0` | `siemens-s7-300-cp341-rs232-1ah02-0ae0` | `rs232` | E3 / Table 1-1 p11 |
| 128 | `6ES7341-1BH01-0AE0` | `siemens-s7-300-cp341-tty-1bh01-0ae0` | `20ma-tty` | E4 / indexed exact entry |
| 129 | `6ES7341-1BH02-0AE0` | `siemens-s7-300-cp341-tty-1bh02-0ae0` | `20ma-tty` | E3 / Table 1-1 p11 |
| 130 | `6ES7341-1CH01-0AE0` | `siemens-s7-300-cp341-rs422-485-1ch01-0ae0` | `rs422-485` | E5 / indexed exact entry |
| 131 | `6ES7341-1CH02-0AE0` | `siemens-s7-300-cp341-rs422-485-1ch02-0ae0` | `rs422-485` | E3 / Table 1-1 p11 |
| 132 | `6GK7342-5DA01-0XE0` | `siemens-s7-300-cp342-5-da01-0xe0` | `profibus-dp` | E6 / section 1.6.1 p21 |
| 133 | `6GK7342-5DA02-0XE0` | `siemens-s7-300-cp342-5-da02-0xe0` | `profibus-dp` | E6 / section 1.6.1 p21 |
| 134 | `6GK7342-5DA03-0XE0` | `siemens-s7-300-cp342-5-da03-0xe0` | `profibus-dp` | E6 / section 1.6.1 p21 |

- **E1:** [Siemens CP 340 manual](https://cache.industry.siemens.com/dl/files/332/1137332/att_24649/v1/s7300_cp340_manual_en_en-US.pdf), Table 1-1, printed p11; reused parsed readiness text for `6ES7340-1CH02-0AE0`.
- **E2:** [Siemens application document](https://support.industry.siemens.com/cs/attachments/25545680/25545680_sms_md720-3_library_v13_v1_0_en.pdf), Table 2-7; reused parsed readiness text for `6ES7341-1AH01-0AE0`.
- **E3:** Siemens CP 341 manual, Table 1-1, printed p11; reused parsed readiness text for the three distinct `1AH02`, `1BH02` and `1CH02` order numbers. It is not substituted for the 01 revisions.
- **E4:** Siemens SiePortal exact entry `6ES7341-1BH01-0AE0`; reused **indexed-only** readiness text, not a parsed document read.
- **E5:** Siemens SiePortal exact entry `6ES7341-1CH01-0AE0`; reused **indexed-only** readiness text, not a parsed document read.
- **E6:** [Siemens CP 342-5 manual](https://support.industry.siemens.com/cs/attachments/67225941/HY_S7-CPs-PB_76.pdf), section 1.6.1, printed p21; reused parsed readiness text for all three distinct 5DA order numbers.

Page references above are printed pages, not assumed viewer indices. Visual
inspection and successful direct-origin HTTP status remain **NOT OBSERVED**.
No fresh retrieval or lifecycle verification is claimed. Earlier batches'
reader 403s, reader size limits and other evidence qualifications remain in
their historical records; those failures are not usable parsed evidence.

Twenty distinct `Siemiran` hash-bound approval records bind the unchanged
production content hashes below: one linguistic and one technical record per
Product. Actual UTC recording observations were `2026-11-20T14:14:07Z`
(linguistic) and `2026-11-20T14:14:12Z` (technical). These are **recording times,
not PM review times**, and the approval records are separate from GitHub reviews.
They bind draft `501d607b7f141317cc72c39ceac94df9107a2c5e`; approval commit
`98cb84045f6e67652953d7121af2928fc9c871eb` preserved all draft payloads.
The values are recorded metadata from the merged registry/PR, not newly
recomputed hashes in this documentation task.

| Exact MLFB | Production content hash bound by both separate role records |
| --- | --- |
| `6ES7340-1CH02-0AE0` | `sha256:aba8acd2bef88ef918679ddbf9d386cf93edf2811e3ddb8ee9a486454b23d69e` |
| `6ES7341-1AH01-0AE0` | `sha256:6f09a7720bdd3e80297ff389346d4d855e6c31a98fa58cb257695781e21244da` |
| `6ES7341-1AH02-0AE0` | `sha256:55ee921e9c25f37520ba51943fa55a2340f108b5293ca71665bed033b0df7e4d` |
| `6ES7341-1BH01-0AE0` | `sha256:c391cd43cb1f39709f582c559fb1eeb4a7a06dfd792e39a7445c953e113fd453` |
| `6ES7341-1BH02-0AE0` | `sha256:eb75b535beed231d7ffb26c0050e589c602155b91d7f9528ed0c7d101d7c1648` |
| `6ES7341-1CH01-0AE0` | `sha256:3bd9511024575a27995e6a1bbafaabb461c44564af5fd67421ac50cef66e0218` |
| `6ES7341-1CH02-0AE0` | `sha256:bb7b8ec933cbfdb272082cdfd52f42140f0cf6b2b3ef5ce9d9b8b4483104da8f` |
| `6GK7342-5DA01-0XE0` | `sha256:f0c2854befb74fd5074f7ecb51cb9fdfc60c62ebb05230b9024cfa6032c8b1de` |
| `6GK7342-5DA02-0XE0` | `sha256:14af9845640ae4ea389a52a7db7dde5f85496da3971aedeba8d1428f97970add` |
| `6GK7342-5DA03-0XE0` | `sha256:1722e4274119a55e66faa33cbd3f44ab63d669554bc8ed4e428809711f2a1a3a` |

**PASS (REUSED)** - Batch 18's Product-copy validator, focused lint and
production build each exited `0` at reviewed head
`98cb84045f6e67652953d7121af2928fc9c871eb`. The build included TypeScript and
774/774 static pages. Reviewed head and squash share exact tree
`623272d76c4e3f22936e10a03533b3aa56fd4d80`. Application, canonical data,
dependencies and build content are unchanged by this eight-document task.
Application checks, hash audits and manufacturer research/retrieval are
**NOT RUN** here.

The recorded preservation comparison retained all 85 earlier entries in order,
with unchanged content, review metadata and production hashes. All 95 draft
payloads, typed segments, bindings, order, provenance and hashes remained
unchanged from draft `501d607b7f141317cc72c39ceac94df9107a2c5e`.
Twenty independent text/segment-kind mutation cases each staled both roles.
Completed-batch checks and prior membership boundaries remain intact. Explicit
disjoint membership admits only the 85 completed IDs and ten Batch 18 IDs,
using filtering rather than positional slicing. These are reused implementation
results, not new application checks or production hash audits.

Recorded Batch 18 implementation CI was absent: zero checks, statuses and
workflow runs, empty rollup and combined `pending`; this is not passing CI.
Fresh documentation checks and documentation PR/CI observations belong in the
task report.

The catalog contains 382 Products (186 S7-1200 / 196 S7-300). There are 95 private
drafts, 95 current approvals per role, 95 current dual approvals, zero pending
roles and 287 products without drafts. Activation remains invalid at
`overlayCount=95`, `approvedCount=95` and `missingIds.length=287`, with capability
absent. Active overlays remain 0/382, publication is disabled, and public FA/EN
copy stays canonical English/LTR. Complete 382/382 current dual approvals and
separate launch authorization remain required.

Overrides remain 10 Products / 20 assignments / 7 unique strings with an empty
global allowlist. Batch 18 added zero overrides. The eleven public lifecycle
omissions, including IM 178-4, and separate S7-300 provenance classification
(185 Siemens-official verified / 11 explicitly unverified) remain in effect.

Batch 19 remains unstarted and outside this task's scope. Product selection and
future scope require separate authorization. Admin Panel and Automation remain
gated; the dedicated completed-copy website inspection remains pending.

Batch 17's 85/297 checkpoint below is historical. Its records and earlier
evidence qualifications remain preserved.

## 2026-11-20 - Batch 17 Private Product-copy Checkpoint (Historical Snapshot)

The following 85/297 checkpoint, records and prospective workflow describe
Batch 17 at its merge. Batches 18 through 20 also remain historical; Batch 21 above is current.

[PR #91](https://github.com/Siemiran/Siemiran/pull/91) completed private Batch 17 at
`33009a15647ff2907c949e58ff779918a5ec60ad`. Approval covers exact MLFB identity and
product type only: interface module for SIPLUS IM 365 and IM 174, drive interface
module for IM 178-4, and communication processor for both CP 340 entries.
Full titles, counts, motion-control behavior, interface standards, electrical
specifications, compatibility, certification, lifecycle and availability remain
outside approval. Exact bindings, hash-bound role records and evidence limits
follow. See [CHANGELOG.md](CHANGELOG.md#2026-11-20---pr-91-complete-batch-17-private-drafts-and-dual-approvals-historical-snapshot)
for merge identity and [SESSION_HANDOFF.md](SESSION_HANDOFF.md) for resume facts.

Each `ai-assisted` short description and single-paragraph long description has
identical three-segment content: Persian introduction, one `technical` exact
MLFB and the approved Persian product type. Product IDs and variants below are
bindings, not approval of behavior or specifications embedded in identifiers.

| Exact MLFB | Stable Product ID | Canonical variant | Approved product type | Evidence / printed pages |
| --- | --- | --- | --- | --- |
| `6AG1365-0BA01-2AA0` | `siemens-siplus-s7-300-im365-0ba01-2aa0` | `rack-interface` | interface module | E1 / p27 and p431 |
| `6ES7174-0AA10-0AA0` | `siemens-s7-300-im174-0aa10-0aa0` | `motion-control` | interface module | E2 / p4 |
| `6ES7178-4BH00-0AE0` | `siemens-s7-300-im178-4-4bh00-0ae0` | `distributed-motion-control` | drive interface module | E3 / cover and p1-1; E4 / p1-1 |
| `6ES7340-1AH02-0AE0` | `siemens-s7-300-cp340-rs232-1ah02-0ae0` | `rs232` | communication processor | E5 / p11 |
| `6ES7340-1BH02-0AE0` | `siemens-s7-300-cp340-tty-1bh02-0ae0` | `20ma-tty` | communication processor | E5 / p11 |

- **E1:** [Siemens S7-300 Module Data, 05/2022, A5E00105505-AK](https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf), section 1.7 Table 1-2, printed p27, and section 8.4, printed p431. Parsed text identifies the exact SIPLUS IM 365 order number as an interface module. The separate canonical Mall reader request returned **403**; that failure is distinct from the usable parsed manual.
- **E2:** [Siemens S7 Easy Motion Control - Driver Blocks for SINAMICS and IM174, V1.0, Entry 40787611](https://support.industry.siemens.com/cs/attachments/40787611/40787611_EMC_additional_Drivers_en.pdf), Table 1-1, printed p4. **Indexed-only text** identifies the exact IM 174 order number as an interface module. The separate direct PDF reader request returned **403**; no successful parsed read was observed.
- **E3:** [German IM 178-4 Drive Interface manual, C79000-G7000-C178-01](https://cache.industry.siemens.com/dl/files/389/1117389/att_22592/v1/IM1784_d.pdf), unnumbered cover and printed p1-1. Parsed text identifies Drive Interface and the exact order number.
- **E4:** [English IM 178-4 manual, C79000-G7076-C178-01](https://cache.industry.siemens.com/dl/files/389/1117389/att_22595/v1/IM1784_e.pdf), printed p1-1. Parsed text corroborates exact identity. The separate support-hosted English reader request returned **403**; it is distinct from the usable cache-hosted parsed manuals.
- **E5:** [Siemens PtP coupling and configuration of CP 340, 04/2011, A5E00369892-03](https://cache.industry.siemens.com/dl/files/332/1137332/att_24649/v1/s7300_cp340_manual_en_en-US.pdf), section 1.1 Table 1-1, printed p11. Parsed text separately lists both exact CP order numbers as communication-processor variants.

These are printed page references, not assumed viewer indices. Visual inspection
and successful direct-origin HTTP status remain **NOT OBSERVED**. This task
reuses reviewed evidence without fresh research, retrieval or lifecycle
verification. Reader failures do not supply parsed evidence. Earlier evidence
qualifications, including Batch 16's distinct reader size error, remain intact.

Ten distinct `Siemiran` approval records bind the five unchanged production
content hashes below: one linguistic and one technical record per row.
Linguistic recording was observed at `2026-11-20T13:07:06Z` UTC and technical
recording at `2026-11-20T13:07:12Z` UTC. These are **recording times, not PM review
times**, and the records are separate from GitHub reviews (PR #91 had none).
They bind draft `65b6682a2471e502a63227e333bbf1c3a58c686b`; approval commit
`a876917ef3939670f068bf99678c0fe5ed7c3cac` preserved wording, typed segments,
bindings, order, provenance and hashes.

| Exact MLFB | Content hash bound by both separate role records |
| --- | --- |
| `6AG1365-0BA01-2AA0` | `sha256:9bc2e9c4ac070faef6a49208c79226fb5eeeca5e77cc3f2281fef0f236eb4946` |
| `6ES7174-0AA10-0AA0` | `sha256:7646442547fe6d820467f951a5da2a2bf3d692dde9de9f1fb8dd876367692a7b` |
| `6ES7178-4BH00-0AE0` | `sha256:d5008ca2271b6562097b90c0fc3b4de2891ea3bad7069ea9b530ee7eeb0c8c4f` |
| `6ES7340-1AH02-0AE0` | `sha256:21a6c7208281c57c32f9963efbe3453f38085adac45faf7bf82b1656d194c747` |
| `6ES7340-1BH02-0AE0` | `sha256:63fa7ba48908fa7905aadcc489f1e552c4253aeca40bd440dea3ed69c6ef2b1a` |

**PASS (REUSED)** - Batch 17's AST comparison, Product-copy validator, focused
lint and production build are accepted implementation evidence at reviewed head
`a876917ef3939670f068bf99678c0fe5ed7c3cac`. Validator, focused lint and build
each exited `0`; the build checked TypeScript and generated 774/774 static pages.
The reviewed head and merged implementation share exact tree
`9a382bcd8a72a208286e399de8c65b9fade1a8c0`. Application, canonical data,
dependencies and build content are unchanged by this eight-document task.
Application checks, AST comparison reruns, hash audits and manufacturer research
are **NOT RUN** here.

The recorded syntax-aware comparison distinguished formatting-only changes
from semantic changes in both implementation files. All 80 prior registry
entries retained order, content, review metadata and production hashes.
The draft-to-base verifier comparison preserved 796 prior statements; its five
replacements and additions were confined to Batch 17 coverage and necessary
membership/count/report assertions. The approval comparison preserved 808 draft
verifier statements and made no further formatting sweep. All 85 draft contents,
bindings, order, provenance and hashes matched draft
`65b6682a2471e502a63227e333bbf1c3a58c686b`. Ten independent text or segment-kind
mutation cases each staled both approval roles. Completed-batch checks and fixed
30/50/55/60/65/70/75 membership boundaries remain intact; the completed-through-
Batch-16 set contains 80 unique current dual-approved IDs and is disjoint from
the explicit five-ID Batch 17 set. Membership uses filtering, not positional slicing.
These are reused implementation results, not new hash or application audits.

Recorded Batch 17 implementation CI was absent: zero check runs, zero statuses,
empty rollup and combined `pending`; this does not establish passing CI.
Fresh documentation checks and documentation PR/CI observations belong in the
task report.

The catalog contains 382 Products (186 S7-1200 / 196 S7-300). There are 85 private
drafts, 85 current approvals per role, 85 current dual approvals, zero pending
roles and 297 missing entries. Activation validation remains invalid at
`overlayCount=85`, `approvedCount=85` and `missingIds.length=297`, with capability
absent. Active overlays remain 0/382, publication is disabled, and public FA/EN
copy stays canonical English/LTR. Complete 382/382 current dual approvals and
separate launch authorization remain required.

Overrides remain 10 Products / 20 assignments / 7 unique strings with an empty
global allowlist. Batch 17 added zero overrides. The eleven public lifecycle
omissions, including IM 178-4, and separate S7-300 provenance classification
(185 Siemens-official verified / 11 explicitly unverified) remain in effect.

Batch 18 is unstarted; its product selection and scope require separate approval.
Admin Panel and Automation remain gated, and the dedicated completed-copy
website inspection remains pending.

Batch 16's 80/302 checkpoint below is historical; its records and evidence
qualifications remain preserved.

## 2026-11-20 - Batch 16 Private Product-copy Checkpoint (Historical Snapshot)

The following 80/302 checkpoint, records and prospective workflow describe Batch 16
at its merge. Batch 17 above is current.

[PR #89](https://github.com/Siemiran/Siemiran/pull/89) merged as
`52f6a336e307254867e4957c14db804105477bd6` at `2026-11-20T10:39:01Z`
(`2026-11-20 14:09:01` Asia/Tehran). See [CHANGELOG.md](CHANGELOG.md#2026-11-20---pr-89-complete-batch-16-private-drafts-and-dual-approvals-historical-snapshot)
for the reviewed head, identical squash tree, sole parent and two-file scope.

Approval covers exact MLFB identity and module type only. Each `ai-assisted`
short description and single-paragraph long description retains the identical
three segments: Persian introduction, one typed exact MLFB, and Persian module
type. Full titles, counts, speed, High-Speed, sender/receiver behavior,
temperature range, other specifications, operating characteristics,
compatibility, certification, lifecycle and availability remain outside approval.
Product IDs and canonical variants below are bindings, not approval of the
specifications or behavior named by their identifier strings.

| Exact MLFB | Stable Product ID | Canonical variant | Approved module type | Evidence / printed pages |
| --- | --- | --- | --- | --- |
| `6ES7335-7HG02-0AB0` | `siemens-s7-300-sm335-ai4-ao4-14bit-7hg02-0ab0` | `analog-io` | mixed analog input/output | E1; E2 / p1/2 |
| `6ES7360-3AA01-0AA0` | `siemens-s7-300-im360-3aa01-0aa0` | `rack-sender` | interface | E3 / §2.9 Table 2-8 p2-42 |
| `6ES7361-3CA01-0AA0` | `siemens-s7-300-im361-3ca01-0aa0` | `rack-receiver` | interface | E3 / §2.9 Table 2-8 p2-42 |
| `6ES7365-0BA01-0AA0` | `siemens-s7-300-im365-0ba01-0aa0` | `rack-interface` | interface | E3 / §2.9 Table 2-8 p2-42 |
| `6ES7365-0BA81-0AA0` | `siemens-s7-300-im365-0ba81-0aa0` | `rack-interface` | interface | E3 / §2.9 Table 2-8 p2-42 |

- **E1:** [Siemens exact-product Mall entry, 6ES7335-7HG02-0AB0](https://mall.industry.siemens.com/mall/en/se/Catalog/Product/6ES7335-7HG02-0AB0).
- **E2:** [Siemens exact-product datasheet, 6ES7335-7HG02-0AB0](https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7335-7HG02-0AB0), printed p1/2.
- **E3:** [Siemens SINUMERIK Safety Integrated, Description of Functions, edition 11.03, 6FC5297-6AB80-0BP2](https://cache.industry.siemens.com/dl/files/938/109474938/att_834764/v1/FBSI_1103_en.pdf), §2.9 Table 2-8, printed p2-42.
- **E4:** [Siemens ST 70, 2021](https://cache.industry.siemens.com/dl/files/167/109744167/att_1076941/v1/simatic-st70-complete-english-2021.pdf), indexed corroboration at printed p5/255.

- **7HG02:** Exact Siemens Mall indexed text and reader-returned HTML, together
  with indexed E2 datasheet text, support mixed analog input/output type. The
  separate datasheet request returned **403 in the reader** and supplied no
  successful PDF read or parsed PDF evidence. Indexed text is not a parsed-PDF read.
- **All four IM entries:** Indexed and parsed cache-hosted E3 manual text lists
  each exact order number separately. This is distinct from the failed
  [support-hosted manual request](https://support.industry.siemens.com/cs/attachments/109474938/FBSI_1103_en.pdf),
  which returned **403 in the reader** and supplied no parsed evidence. The
  three standard IM Mall requests also returned **403 in the reader**; those
  failures are separate from the usable cache-hosted parsed text.
- **Catalog:** E4 is indexed corroboration only. Its reader reported
  `(400) Content length is too large: 25626498`; this was a reader size limit,
  **not a Siemens-origin HTTP status** or a successful catalog PDF read.
- Printed pages are not assumed viewer indices. Visual inspection and successful
  direct-origin HTTP status remain **NOT OBSERVED**. This reconciliation reuses
  reviewed evidence without fresh research, retrieval or lifecycle verification.
  Earlier batches' distinct evidence qualifications remain in their historical records.

Ten separate `Siemiran` linguistic and technical approval records bind the
unchanged production content hashes from draft commit
`64be5ce1cf8f1787a556029844130c0d6d88b2cd`. The UTC observations
`2026-11-20T10:15:48Z` (linguistic) and `2026-11-20T10:15:56Z` (technical)
are **recording times, not PM review times**. These ten hash-bound records are
not GitHub reviews; PR #89's GitHub review list is empty.

Recorded implementation comparison preserved all 75 prior entries, including
order, complete content, review metadata and production hashes. All 80 draft
contents, bindings, order and ai-assisted provenance matched reviewed draft
`64be5ce1cf8f1787a556029844130c0d6d88b2cd`. Each of ten independent text or
segment-kind mutations staled both approvals. Completed-batch checks, fixed
30/50/55/60/65/70 membership boundaries and the separate 75-ID set for completed
Batches 01–15 remain intact. These are reused implementation results, not fresh
hash audits.

The catalog contains 382 Products (186 S7-1200 / 196 S7-300). There are 80 private
drafts, 80 current approvals per role, 80 current dual approvals, zero pending
roles and 302 missing entries. Activation validation remains invalid at
`overlayCount=80`, `approvedCount=80` and `missingIds.length=302`, with capability
absent. Active overlays remain 0/382, publication is disabled, and public FA/EN
copy stays canonical English/LTR. Complete 382/382 current dual approvals and
separate launch authorization remain required.

Overrides remain 10 Products / 20 assignments / 7 unique strings with an empty
global allowlist. Batch 16 added zero overrides. The eleven public lifecycle
omissions and separate S7-300 provenance classification (185 Siemens-official
verified / 11 explicitly unverified) remain in effect.

Batch 17 remains unapproved and unstarted. Admin Panel and Automation remain
gated, and the dedicated completed-copy website inspection remains pending.

Batch 15's 75/307 checkpoint and prospective workflow below are historical.

## 2026-11-19 - Batch 15 Private Product-copy Checkpoint (Historical Snapshot)

The following counts and prospective workflow describe Batch 15 at its merge;
Batch 16 supersedes that checkpoint.

[PR #87](https://github.com/Siemiran/Siemiran/pull/87) merged as
`8e33dd6a895057db175fe7ec496fb4f4486bd0b5` at `2026-11-19T10:07:20Z`
(`2026-11-19 13:37:20` Asia/Tehran). See [CHANGELOG.md](CHANGELOG.md#2026-11-19---pr-87-complete-batch-15-private-drafts-and-dual-approvals-historical-snapshot)
for the reviewed head, identical squash tree, sole parent and two-file scope.

Approval covers exact MLFB identity and module type only. Each `ai-assisted`
short description and single-paragraph long description uses the same three
segments: Persian introduction, one typed exact MLFB, and Persian module type.
Full titles, counts, resolution, speed, electrical or operating characteristics,
compatibility, certification, lifecycle and availability remain outside approval.
Product IDs below are stable bindings, not approval of the specifications in
their identifier strings.

| Exact MLFB | Stable Product ID | Approved module type | Evidence / section / printed pages |
| --- | --- | --- | --- |
| `6AG1332-5HF00-2AB0` | `siemens-siplus-s7-300-sm332-ao8-ui-5hf00-2ab0` | analog output | E1 / §1.7 p28; §6.12 p367 |
| `6ES7334-0CE01-0AA0` | `siemens-s7-300-sm334-ai4-ao2-8bit-0ce01-0aa0` | mixed analog input/output | E1 / §6.16 p395 |
| `6ES7334-0KE00-0AB0` | `siemens-s7-300-sm334-ai4-ao2-12bit-0ke00-0ab0` | mixed analog input/output | E1 / §6.17 p401 |
| `6AG1334-0KE00-7AB0` | `siemens-siplus-s7-300-sm334-ai4-ao2-12bit-0ke00-7ab0` | mixed analog input/output | E1 / §1.7 p28; E2 / p5/104 |
| `6ES7335-7HG01-0AB0` | `siemens-s7-300-sm335-ai4-ao4-14bit-7hg01-0ab0` | mixed analog input/output | E3 / §1.3 Table 7 p13/16 |

- **E1:** [Siemens S7-300 Module Data, 05/2022, A5E00105505-AK](https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf).
- **E2:** [Siemens ST 70, 2023, SIPLUS SM 334](https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf).
- **E3:** [Siemens Front Connector Selection, V2.0, 15 October 2008, ID 23060726](https://cache.industry.siemens.com/dl/files/726/23060726/att_66628/v1/23060726_s7-300_kabel_und_zubehoer_zuordnung_stecker_baugruppe_e.pdf).

- **SIPLUS SM 332:** Parsed Module Data supports exact
  `6AG1332-5HF00-2AB0`, distinct from standard `6ES7332-5HF00-0AB0`.
- **Standard SM 334:** Parsed Module Data supports the two exact standard order
  numbers and both analog directions at the sections above.
- **SIPLUS SM 334:** Exact `6AG1334-0KE00-7AB0` is supported by parsed Module
  Data §1.7 and ST 70. Module Data §6.17 lists a different SIPLUS `-2AB0`
  order number; that listing supplies no evidence for `-7AB0`.
- **SM 335:** The usable source is the indexed and parsed Front Connector
  Selection FAQ, ID 23060726, §1.3 Table 7, printed p13/16. The separate SM 335
  manual request returned **403 in the reader** and supplied no evidence.
- Printed pages are not assumed viewer indices. Visual inspection and successful
  direct-origin HTTP status for parsed material remain **NOT OBSERVED**.
  This record reuses readiness evidence; no fresh manufacturer retrieval or
  lifecycle verification was performed for the documentation reconciliation.

Ten distinct `Siemiran` linguistic and technical records bind the unchanged
production content hashes from draft commit
`55aafe89238e3c68dac886358e9d9fcda753b4a2`. The UTC observations
`2026-11-19T09:57:17Z` (linguistic) and `2026-11-19T09:57:18Z` (technical)
are recording times, **not PM review times**. These ten hash-bound role records
are distinct from GitHub reviews; PR #87's GitHub review list is empty.

Recorded implementation comparison preserved all 70 prior entries, including
order, complete content, metadata and production hashes, and all 75 draft
contents, bindings and ai-assisted provenance against the reviewed draft.
All five bindings, typed MLFB tokens and PM-reviewed hashes passed. Each of the
ten independent text or segment-kind mutations staled both approvals. Fixed
30/50/55/60 membership boundaries and the separate completed-through-Batch-13
65-ID and completed-through-Batch-14 70-ID sets remain intact. These are reused
implementation results, not fresh approval-hash audits.

The catalog contains 382 Products (186 S7-1200 / 196 S7-300). There are 75 private
drafts, 75 current approvals per role, 75 current dual approvals, zero pending
roles and 307 missing entries. Activation validation remains invalid at
`overlayCount=75`, `approvedCount=75` and `missingIds.length=307`, with capability
absent. Active overlays remain 0/382, publication is disabled, and public FA/EN
copy stays canonical English/LTR. Complete 382/382 current dual approvals and
separate launch authorization remain required.

Overrides remain 10 Products / 20 assignments / 7 unique strings with an empty
global allowlist. Batch 15 added zero overrides. The eleven public lifecycle
omissions and separate S7-300 provenance classification (185 Siemens-official
verified / 11 explicitly unverified) remain in effect.

Batch 16 remains unapproved and unstarted. Admin Panel and Automation remain
gated, and the dedicated completed-copy website inspection remains pending.

Batch 14's 70/312 checkpoint below is historical. Its distinct 7ND02 “4 AI”
discrepancy and SIPLUS reader limitation without a numeric status remain in force.

## 2026-11-19 - Batch 14 Private Product-copy Checkpoint (Historical Snapshot)

The following counts and prospective workflow describe Batch 14 at its merge;
Batch 15 is the current checkpoint.

[PR #85](https://github.com/Siemiran/Siemiran/pull/85) merged as
`74668d494683525d8128d9950309b511fc1b373a` on 2026-11-19. The merge identity
and two-file scope are recorded in [CHANGELOG.md](CHANGELOG.md#2026-11-19---pr-85-complete-batch-14-private-drafts-and-dual-approvals-historical-snapshot).

Batch 14 approves exact MLFB identity and analog-output module type only for
all five private entries. The `ai-assisted` short description and single-paragraph
long description use the same three segments: Persian introduction, one
typed exact MLFB, and the Persian analog-output module type. Full titles, counts,
isolation, resolution, Ex, HART, electrical ranges, operating characteristics,
compatibility, certification, lifecycle and availability are outside approval.

| Exact MLFB | Stable Product ID | Section / printed pages | Evidence access |
| --- | --- | --- | --- |
| `6ES7332-7ND02-0AB0` | `siemens-s7-300-sm332-ao4-channel-isolated-16bit-7nd02-0ab0` | E1 / §6.13 / p373 | parsed manual text |
| `6ES7332-5RD00-0AB0` | `siemens-s7-300-sm332-ao4-0-4-20ma-ex-5rd00-0ab0` | E2 / §3.13 / p153 | official indexed excerpts and parsed text |
| `6ES7332-5TB00-0AB0` | `siemens-s7-300-sm332-ao2-hart-5tb00-0ab0` | E2 / §4.4.5 / p183 | official indexed excerpts and parsed text |
| `6ES7332-8TF01-0AB0` | `siemens-s7-300-sm332-ao8-hart-8tf01-0ab0` | E3 / §6.2 / p61 | official indexed and parsed text |
| `6AG1332-5HB01-2AB0` | `siemens-siplus-s7-300-sm332-ao2-ui-5hb01-2ab0` | E1 / §1.7 p28; §6.15 p388 | parsed manual text |

- **E1:** [Siemens S7-300 Module Data, 05/2022, A5E00105505-AK](https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf).
- **E2:** [Siemens S7-300, ET 200M Ex I/O Modules, 04/2022, A5E00172008-AP](https://cache.industry.siemens.com/dl/files/709/1096709/att_885614/v2/s7300_et200m_ex_io_modules_manual_en_en-US.pdf?download=true).
- **E3:** [Siemens HART analog modules, 11/2020, A5E00434623-AG](https://support.industry.siemens.com/cs/attachments/22063748/et200m_hart_analog_modules_manual_en-US_en-US.pdf?download=true).

- **7ND02** — The parsed Module Data manual establishes analog-output type.
  The indexed [Industry Mall entry](https://mall.industry.siemens.com/mall/en/sg/Catalog/Product/6ES7332-7ND02-0AB0)
  says “4 AI”, which conflicts with the manual’s output classification. The
  approval excludes counts. The catalog and canonical data were left intact.
- **5RD00 / 5TB00 / 8TF01** — Official indexed excerpts and parsed text support
  exact order number and analog-output type.
- **SIPLUS 5HB01** — Parsed Module Data identifies `6AG1332-5HB01-2AB0` specifically,
  distinct from `6ES7332-5HB01-0AB0`. The reader could not access the SIPLUS Mall
  or datasheet URLs and reported no numeric status.
- Pages cited are printed pages. Visual inspection and direct-origin HTTP status
  for Batch 14 were **NOT OBSERVED**. Earlier batches' reported 403s are separate
  observations. This checkpoint reuses evidence without fresh retrieval or
  lifecycle verification.

Ten distinct `Siemiran` approval records bind unchanged production hashes.
Linguistic recording was observed at `2026-11-19T09:05:22Z` UTC and technical
at `2026-11-19T09:05:23Z` UTC. These observations record the entry of the
approvals and are separate from PM review and the merge.

Recorded implementation comparisons preserved all 65 previous entries, including
order, content, metadata and production hashes, and all 70 draft contents,
bindings and provenance. Ten independent text or segment-kind mutations each
staled both approvals. The fixed 30/50/55/60 membership boundaries and the
separate 65-ID completed-through-Batch-13 set remain intact. These are reused
implementation results.

The catalog contains 382 Products (186 S7-1200 / 196 S7-300). There are 70 private
drafts, 70 current approvals per role, 70 current dual approvals, zero pending
roles and 312 missing entries. Activation validation remains invalid at
`overlayCount` 70, `approvedCount` 70 and `missingIds.length` 312, with capability
absent. Active overlays remain 0/382, publication is disabled, and public FA/EN
copy stays canonical English/LTR. Complete 382/382 current dual approvals and
separate launch authorization remain required.

Overrides remain 10 Products / 20 assignments / 7 unique strings with an empty
global allowlist. Batch 14 added zero overrides. The eleven public lifecycle
omissions and separate S7-300 provenance classification (185 Siemens-official
verified / 11 explicitly unverified) remain in effect.

Batch 15 remains unapproved and unstarted. Admin Panel and Automation remain
gated, and the dedicated completed-copy website inspection remains pending.

## 2026-11-19 - Batch 13 Private Product-copy Checkpoint (Historical Snapshot)

The 65/317 checkpoint and prospective workflow below describe Batch 13 at its
merge. Batch 14 superseded that checkpoint; Batch 15 is current.

[PR #83](https://github.com/Siemiran/Siemiran/pull/83) merged as `f30da51f62eb8bfeb9ea2b5b9c0a05e0cf7ac6c2`
on 2026-11-19. See [CHANGELOG.md](CHANGELOG.md#2026-11-19---pr-83-complete-batch-13-private-drafts-and-dual-approvals-historical-snapshot) for the exact merge identity and scope.

The five entries approve only exact MLFB identity and the respective module
type: two analog inputs and three analog outputs. The `ai-assisted` copy uses identical three-segment short and
single-paragraph long descriptions: a Persian introduction, one typed exact
MLFB, and the respective Persian module type. Full titles, counts, HART/U/I
characteristics, resolution, diagnostics, electrical ranges, compatibility,
certification, lifecycle, availability and performance are outside approval.

| Exact MLFB | Stable Product ID | Approved module type | Evidence / section / printed pages |
| --- | --- | --- | --- |
| `6ES7331-7TB00-0AB0` | `siemens-s7-300-sm331-ai2-hart-7tb00-0ab0` | analog-input | E1 / §4.4.4 / p176 |
| `6ES7331-7TF01-0AB0` | `siemens-s7-300-sm331-ai8-hart-7tf01-0ab0` | analog-input | E2 / §6.1 / p55 |
| `6ES7332-5HB01-0AB0` | `siemens-s7-300-sm332-ao2-ui-11-12bit-5hb01-0ab0` | analog-output | E3 / §6.15 / pp388–389 |
| `6ES7332-5HD01-0AB0` | `siemens-s7-300-sm332-ao4-ui-diagnostics-5hd01-0ab0` | analog-output | E3 / §6.14 / p382 |
| `6ES7332-5HF00-0AB0` | `siemens-s7-300-sm332-ao8-ui-diagnostics-5hf00-0ab0` | analog-output | E3 / §6.12 / p367 |

- **E1:** [Siemens S7-300, ET 200M Ex I/O Modules, 04/2022, A5E00172008-AP](https://support.industry.siemens.com/cs/attachments/1096709/s7300_et200m_ex_io_modules_manual_en_en-US.pdf).
- **E2:** [Siemens HART analog modules, 11/2020, A5E00434623-AG](https://support.industry.siemens.com/cs/attachments/22063748/et200m_hart_analog_modules_manual_en-US_en-US.pdf).
- **E3:** [Siemens S7-300 Module Data, 05/2022, A5E00105505-AK](https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf).

- **7TB00 / 7TF01 (analog-input):** Reuse readiness-reviewed official indexed
  text. The reported direct tool fetches returned **403 Forbidden** and yielded
  no PDF reads or parsed text. HART measurement modes and nominal counts remain
  outside approval.
- **5HB01 / 5HD01 / 5HF00 (analog-output):** Reuse readiness-accessible parsed
  Siemens S7-300 Module Data text. Voltage/current output configuration and
  nominal counts remain outside approval.
- Printed page references do not establish viewer indices. Visual inspection and
  successful direct-origin HTTP status for the accessible parsed material were
  **NOT OBSERVED**. There was no fresh retrieval or lifecycle verification for
  this checkpoint. The separate input-reference 403 observations still apply.

Ten distinct `Siemiran` role records bind unchanged production hashes. The UTC
recording observations were linguistic `2026-11-17T19:13:24Z` and technical
`2026-11-17T19:13:41Z`. They record role entries separately from PM review
and the November 19 merge.

The recorded implementation checks preserved the previous 60 complete entries
with their metadata, order and production hashes, and all 65 draft contents,
bindings and provenance. Five MLFB technical segments were authorized, and the
two input and three output bindings and Persian suffixes passed. Each of ten
independent text/kind mutations staled both approvals. Fixed 30/50/55/60
membership boundaries and the Batch 12 checks were preserved. These results come from the implementation checkpoint.

The catalog contains 382 Products (186 S7-1200 / 196 S7-300). There are
65 private drafts, 65 current approvals per role, 65 current dual approvals,
zero pending roles and 317 missing entries. Activation validation remains
invalid at `overlayCount` 65, `approvedCount` 65 and `missingIds.length` 317,
with capability absent. Active overlays remain 0/382, publication is disabled,
and public FA/EN copy stays canonical English/LTR. Complete 382/382 current dual
approvals and separate launch authorization remain required.

Overrides remain 10 Products / 20 assignments / 7 unique strings. The global
allowlist is empty and Batch 13 added zero overrides. The eleven public
lifecycle omissions and separate S7-300 provenance classification (185
Siemens-official verified / 11 explicitly unverified) remain in effect.
Batch 14 remains unapproved and unstarted. Admin Panel and Automation remain
gated, and dedicated completed-Persian-copy website inspection remains pending.

## 2026-11-17 - Batch 12 Private Product-copy Checkpoint (Historical Snapshot)

The 60/322 checkpoint and prospective workflow below describe Batch 12 at its
merge. Batch 13 superseded this checkpoint.

[PR #81](https://github.com/Siemiran/Siemiran/pull/81),
`feat: add Batch 12 Persian product copy`, merged at `2026-11-17T18:15:39Z`
/ `2026-11-17 21:45:39` Asia/Tehran as
`b62b5fccebf748d09a0164271bb477be23887570`. Guarded squash and main synchronization
completed; exact merge identities and the two-file +479/-10 scope are in
[CHANGELOG.md](CHANGELOG.md#2026-11-17---pr-81-complete-batch-12-private-drafts-and-dual-approvals-historical-snapshot).

All five approved descriptions cover **only exact MLFB identity and analog-input
module type**. They retain `ai-assisted` provenance and identical three-segment
short/single-paragraph long content: Persian model introduction, one typed exact
MLFB, and Persian analog-input module type. Full canonical titles, channel counts,
RTD/thermocouple characteristics, Ex certification/suitability, resolution,
electrical ranges, performance, compatibility, lifecycle and availability are
outside approval. Canonical titles and normalized counts remain unchanged and
do not constitute approval of those claims.

| MLFB | Stable Product ID | Evidence / section / printed pages |
| --- | --- | --- |
| `6ES7331-7PF01-0AB0` | `siemens-s7-300-sm331-ai8-rtd-7pf01-0ab0` | E1 / §6.9.1, pp316–317; §6.9.4, pp325–328 |
| `6ES7331-7PE10-0AB0` | `siemens-s7-300-sm331-ai6-thermocouple-16bit-7pe10-0ab0` | E1 / §6.11, pp342–343 |
| `6ES7331-7PF11-0AB0` | `siemens-s7-300-sm331-ai8-thermocouple-7pf11-0ab0` | E1 / §6.10, pp329–330; §6.10.3, pp339–341 |
| `6ES7331-7RD00-0AB0` | `siemens-s7-300-sm331-ai4-0-4-20ma-ex-7rd00-0ab0` | E2 / product description and Analog inputs / p1/3 |
| `6ES7331-7SF00-0AB0` | `siemens-s7-300-sm331-ai8-tc-ai4-pt100-ex-7sf00-0ab0` | E3 / product description and Analog inputs / p1/3 |

Ten distinct `Siemiran` linguistic/technical role records bind unchanged
production hashes. Actual UTC recording observations were linguistic
`2026-11-17T17:56:09Z` and technical `2026-11-17T17:56:19Z`; these are
recording observations, **not PM review timestamps**.

Recorded implementation checks preserved all previous 55 complete entries,
metadata and hashes, and all 60 draft contents/bindings/provenance. Five MLFB
technical segments remained authorized; ten independent text/kind mutation cases
each staled both approvals. Fixed 30/50/55 membership boundaries remain intact.
These are reused implementation results, not fresh documentation-task audits.

- **E1:** [Siemens S7-300 Module Data, 05/2022, A5E00105505-AK](https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf).
  Evidence reuses readiness-reviewed parsed text for 7PF01, 7PE10 and 7PF11.
- **E2:** [Siemens exact-product datasheet, 7RD00](https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7331-7RD00-0AB0).
  Evidence is readiness-reviewed official indexed exact-product datasheet text.
  Readiness-reported direct tool retrieval returned **403 Forbidden**; this was
  **not a successful PDF read or parsed-PDF access**. Recorded footer string:
  `1/29/2026`.
- **E3:** [Siemens exact-product datasheet, 7SF00](https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES73317SF000AB0).
  Evidence is readiness-accessed parsed exact-product datasheet text. Recorded
  footer string: `11/4/2025`.

All page references are printed pages, distinct from viewer indices. Footer
strings are document observations without date-format interpretation or lifecycle
inference. Visual inspection and successful direct-origin HTTP status for
accessible parsed documents were **NOT OBSERVED**. The separate 7RD00 403
observation remains preserved. No fresh retrieval or lifecycle verification is
performed here.

Qualifications below are separate from the approved Persian prose:

- **7PF01:** four/eight-channel operating modes; no unconditional usable-channel
  count or performance claim is approved.
- **7PE10:** exact identity and analog-input type established; no additional
  characteristic is approved.
- **7PF11:** four/eight-channel modes and compensation-wiring-dependent usable
  channels; no unconditional count or performance claim is approved.
- **7SF00:** eight thermocouple versus four RTD inputs are mode-dependent
  alternatives outside approval.
- **7RD00:** indexed-text evidence supports only the approved identity/type scope;
  no Ex certification/suitability or lifecycle claim is approved.

Batch 12 totals at merge: 382 Products (186 S7-1200 / 196 S7-300); 60/382 private drafts
and current approvals per role; 60 current dual approvals; zero pending roles;
322 missing entries. Overrides remain 10 Products / 20 assignments / 7 unique
strings, global allowlist empty and zero Batch 12 overrides. Eleven lifecycle
omissions and separate S7-300 provenance of 185 Siemens-official verified / 11
explicitly unverified remain unchanged.

Activation validation remains invalid: `overlayCount` 60, `approvedCount` 60,
`missingIds.length` 322, capability absent. Active published overlays remain
0/382; publication is disabled and public FA/EN copy remains canonical English/LTR.
Full 382/382 current dual approvals plus separate launch authorization remain
required. Canonical data, earlier scopes and deferred issues remain unchanged;
durable qualifications are in
[SESSION_HANDOFF.md](SESSION_HANDOFF.md#outstanding-work-and-evidence-limits).
Batch 13 is unapproved and unstarted; Admin Panel and Automation remain gated.
Dedicated completed-Persian-copy website inspection remains pending.

## 2026-11-16 - Batch 11 Private Product-copy Checkpoint (Historical Snapshot)

The dated Batch 11 55/327 checkpoint, evidence and prospective workflow below
are historical, superseded by merged Batch 12 above.

[PR #79](https://github.com/Siemiran/Siemiran/pull/79),
`feat: add Batch 11 Persian product copy`, merged at `2026-11-16T19:10:14Z`
/ `2026-11-16 22:40:14` Asia/Tehran as
`e1755b027ebf1f869e20b2cb05e45b5e76d61350`. Guarded squash and main synchronization
completed; exact merge identities and two-file scope are in
[CHANGELOG.md](CHANGELOG.md#2026-11-16---pr-79-complete-batch-11-private-drafts-and-dual-approvals-historical-snapshot).
All five approved descriptions cover **only exact MLFB identity and analog-input
module type**. They retain `ai-assisted` provenance and identical three-segment
short/single-paragraph long content: Persian model introduction, one typed exact
MLFB, and Persian analog-input module type. No full canonical title, channel count
or operating characteristic is approved.

| MLFB | Official Module Data section / printed pages |
| --- | --- |
| `6ES7331-1KF02-0AB0` | §6.6, pp283 and 287; §6.6.3, p292 |
| `6ES7331-7KF02-0AB0` | §6.7.1, pp293 and 298–299; §6.7.2, pp301–303 |
| `6ES7331-7HF01-0AB0` | §6.5, p274 |
| `6ES7331-7NF00-0AB0` | §6.3, pp255, 259 and 261 |
| `6ES7331-7NF10-0AB0` | §6.4, pp263–264; §6.4.3, pp270–272 |

Ten distinct `Siemiran` linguistic/technical role records bind unchanged
production hashes. Actual UTC recording observations were linguistic
`2026-11-16T18:54:19Z` and technical `2026-11-16T18:54:26Z`; these are
recording observations, **not PM review timestamps**.

Recorded implementation checks preserved all previous 50 complete entries,
metadata and hashes, and all 55 draft contents/bindings/provenance. Five MLFB
technical segments remained authorized; ten independent text/kind mutation cases
each staled both approvals. The 30- and 50-entry membership boundaries remain
intact. These are reused results, not fresh documentation-task approval or hash
audits.

Evidence reuses readiness-reviewed accessible parsed text of
[Siemens S7-300 Module Data, 05/2022, A5E00105505-AK](https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf).
References above are printed pages, not assumed viewer indices. Visual inspection
and direct-origin HTTP status were **NOT OBSERVED**. No fresh retrieval or
lifecycle verification is performed here; no new HTTP 403 result is claimed.

Qualifications below are separate from the approved Persian prose:

- **1KF02:** the exact Universal label was not observed; PTC mode supplies no
  analog values.
- **7KF02:** eight nominal inputs versus four with resistive transducers;
  resolution depends on integration time; Universal was not observed.
- **7NF10:** distinct four- and eight-channel modes; no unconditional eight-channel
  Fast claim.
- **7HF01 and 7NF00:** approval remains identity/type-only despite documented
  additional characteristics.

Approval deliberately excludes full titles, channel counts, Universal, resolution,
speed, isochronous operation, diagnostics, electrical capabilities, compatibility,
lifecycle and availability. Exclusion does not imply that every characteristic
is false or unsupported. Canonical data remains unchanged. Earlier SM327, 7KB02,
1KF01 SDK and 1BP00 qualifications and older deferred issues remain unchanged;
see the historical checkpoints below and
[SESSION_HANDOFF.md](SESSION_HANDOFF.md#outstanding-work-and-evidence-limits).

Current totals: 382 Products (186 S7-1200 / 196 S7-300); 55/382 private drafts
and current approvals per role; 55 current dual approvals; zero pending roles;
327 missing entries. Overrides remain 10 Products / 20 assignments / 7 unique
strings, global allowlist empty and zero Batch 11 overrides. Eleven lifecycle
omissions and the separate 185 Siemens-official verified / 11 explicitly
unverified S7-300 provenance classification remain unchanged.

Activation-validation `overlayCount` is 55; active published overlays remain
0/382. Publication is disabled, capability absent and public FA/EN copy remains
canonical English/LTR. Full 382/382 current dual approvals plus separate launch
authorization remain required. Batch 12 is unapproved and unstarted; Admin Panel
and Automation remain gated. Dedicated completed-Persian-copy website inspection
remains pending.

## 2026-11-16 - Batch 10 Private Product-copy Checkpoint (Historical Snapshot)

The dated Batch 10 50/332 checkpoint, evidence and prospective workflow below
are historical, superseded by merged Batch 11 above.

[PR #77](https://github.com/Siemiran/Siemiran/pull/77),
`feat: add Batch 10 Persian product copy`, merged at `2026-11-16T17:55:14Z`
/ `2026-11-16 21:25:14` Asia/Tehran as
`8b88ef4eac08d7cbb8e49b315d91f5f2b49ebaa9`. Guarded squash and main synchronization
completed; exact merge identities and two-file scope are in
[CHANGELOG.md](CHANGELOG.md#2026-11-16---pr-77-complete-batch-10-private-drafts-and-dual-approvals-historical-snapshot).
Five private `ai-assisted` entries retain identical short and single-paragraph
long typed content, unchanged production bindings and provenance. Approved
technical scope is limited to:

| MLFB | Approved identifier, module type and channel scope | Evidence / section / printed pages |
| --- | --- | --- |
| `6ES7323-1BH01-0AA0` | Complete canonical identifier `SIMATIC S7-300 SM 323 8 DI / 8 DO 24 V DC`; digital input/output module; 8 inputs and 8 outputs | E1 / 3.38 / 190–192 |
| `6ES7323-1BL00-0AA0` | Complete canonical identifier `SIMATIC S7-300 SM 323 16 DI / 16 DO 24 V DC`; digital input/output module; 16 inputs and 16 outputs | E1 / 3.37 / 187–189 |
| `6ES7327-1BH00-0AB0` | Complete canonical identifier `SIMATIC S7-300 SM 327 8 DI / 8 DX 24 V DC`; digital input/output module; 8 fixed digital inputs plus 8 individually configurable input/output channels | E1 / 3.39 / 193–195 |
| `6ES7331-7KB02-0AB0` | Exact MLFB and analog-input module type only; full canonical title, Universal qualifier and input count are outside approval | E1 / 6.8.1 / 305 and 310; 6.8.2 / 313–314 |
| `6ES7331-1KF01-0AB0` | Complete canonical identifier `SIMATIC S7-300 SM 331 8 AI 13 Bit`; analog-input module; 8 analog inputs | E2 / A.3, Table A-4 / 54 |

Ten distinct linguistic/technical records use reviewer `Siemiran` and unchanged
production content hashes. Actual UTC recording observations were linguistic
`2026-11-16T17:32:37Z` and technical `2026-11-16T17:33:11Z`; these are **not PM
review timestamps**. Linguistic approval covers Product-specific Persian wording,
spacing, punctuation and typed Latin/numeric isolation, including SM327's correct
configuration wording and 7KB02's MLFB-only identifier.

Recorded implementation checks preserved the previous 45 complete entries,
metadata and hashes, and all 50 draft contents/bindings/provenance. All 12 Batch 10
technical segments were authorized; ten independent text/kind mutation cases each
staled both approvals. These are reused implementation results, not new
documentation-task approval or hash audits.

- **E1:** [Siemens Module Data, 05/2022, A5E00105505-AK](https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf).
- **E2:** [Siemens Software Development Kit for EC31, 08/2010, A5E01716340-03](https://cache.industry.siemens.com/dl/files/383/46360383/att_84101/v1/s7_mec_sdk_programming_manual_en-US_en-US.pdf).

Evidence reuses readiness-accessed parsed text; references are printed pages,
not assumed PDF viewer indices. Visual inspection and direct-origin HTTP status
were **NOT OBSERVED**. No fresh manufacturer retrieval or lifecycle verification
is performed here; no new HTTP 403 result is claimed.

SM327's configurable channels are individually selectable as input or output;
approval does **not** assert 8 permanently assigned outputs or infer them from
normalized fields. For 7KB02, the manufacturer's exact **Universal** label was
not observed; two inputs is nominal and resistance measurement uses one
measurement channel. Neither its full canonical title nor that nominal count is
approved Persian copy; canonical data remains unchanged. The 1KF01 SDK table
supports the stated identifier/type/count scope and does **not** authorize
compatibility claims. No additional standalone electrical, lifecycle,
availability, compatibility or operating-performance claims are approved.

Current totals: 382 Products (186 S7-1200 / 196 S7-300); 50/382 private drafts
and current approvals per role; 50 current dual approvals; zero pending roles;
332 missing entries. Overrides remain 10 Products / 20 assignments / 7 unique
strings, global allowlist empty and zero Batch 10 overrides. Eleven lifecycle
omissions and the separate 185 Siemens-official verified / 11 explicitly
unverified S7-300 provenance classification remain unchanged.

Activation-validation `overlayCount` is 50; active published overlays remain
0/382. Publication is disabled, capability absent and public FA/EN copy remains
canonical English/LTR. Full 382/382 current dual approvals plus separate launch
authorization remain required. Batch 11 is unapproved and unstarted; Admin Panel
and Automation remain gated. Dedicated completed-Persian-copy website inspection
remains pending. Batch 09's Ex/RC/1CF00 limits, Batch 08's unresolved 1BP00 issue
and earlier 5GH00, 7TH00, 7BH01, 7BH00 and 1FF10 qualifications remain unchanged;
see the historical checkpoints below and durable limits in
[SESSION_HANDOFF.md](SESSION_HANDOFF.md#outstanding-work-and-evidence-limits).

## 2026-11-14 - Batch 09 Private Product-copy Checkpoint (Historical Snapshot)

The dated Batch 09 45/337 checkpoint, evidence and prospective workflow below
are historical, superseded by merged Batch 10 above.

[PR #75](https://github.com/Siemiran/Siemiran/pull/75) merged at
`2026-11-14T18:38:22Z` / `2026-11-14 22:08:22` Asia/Tehran as
`fca25e9134aae5aa9d42d9437cccefe37196eb39`. Guarded squash and main
synchronization completed; merge identities and scope are in
[CHANGELOG.md](CHANGELOG.md#2026-11-14---pr-75-complete-batch-09-private-drafts-and-dual-approvals-historical-snapshot).
Approved `ai-assisted` copy covers complete canonical titles as identifiers,
digital-output module type and output count only:

| MLFB | Complete canonical title | Outputs | Evidence / section / printed pages |
| --- | --- | --- | --- |
| `6ES7322-5RD00-0AB0` | SIMATIC S7-300 SM 322 4 DO 15 V / 20 mA Ex | 4 | E1 / 2.4.1 / 77–78 |
| `6ES7322-5SD00-0AB0` | SIMATIC S7-300 SM 322 4 DO 24 V DC / 10 mA Ex | 4 | E1 / 2.3.1 / 66–69 |
| `6ES7322-8BF00-0AB0` | SIMATIC S7-300 SM 322 8 DO 24 V DC Diagnostics | 8 | E2 / 3.29 / 151 |
| `6ES7322-1CF00-0AA0` | SIMATIC S7-300 SM 322 8 DO 48/125 V DC | 8 | E2 / 3.30 / 158–159 |
| `6ES7322-5HF00-0AB0` | SIMATIC S7-300 SM 322 8 DO Relay 230 V AC 5 A RC | 8 | E2 / 3.35 / 176 and 180 |

Ten distinct linguistic/technical records use reviewer `Siemiran` and unchanged
production content hashes. Actual UTC recording observations were linguistic
`2026-11-14T18:23:04Z` and technical `2026-11-14T18:23:11Z`; these are **not PM
review timestamps**. Recorded implementation checks preserved the previous 40
complete entries, metadata and hashes; ten independent text/kind mutation cases
each staled both approvals. These results are reused, not new documentation-task
approval or hash audits.

- **E1:** [Siemens S7-300, ET 200M Ex I/O Modules, 04/2022, A5E00172008-AP](https://cache.industry.siemens.com/dl/files/709/1096709/att_885614/v2/s7300_et200m_ex_io_modules_manual_en_en-US.pdf?download=true).
- **E2:** [Siemens S7-300 Module Data, 05/2022, A5E00105505-AK](https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf).

Evidence was parsed text accessed during readiness and reused for approvals.
References above are printed pages, not assumed PDF viewer indices. Visual
inspection and direct-origin HTTP status were **NOT OBSERVED**. This task
performs no fresh manufacturer retrieval or lifecycle verification and makes no
new HTTP 403 observation.

Ex remains within supported complete identifiers, with no independent
installation, certification or hazardous-area suitability claim. Diagnostics adds
no independent performance claim. For 1CF00, the manual describes a **48–125 V DC
range**; the exact canonical title retains **48/125 V DC** as an identifier, with
no canonical correction or standalone voltage assertion. For 5HF00, **RC
protection requires a jumper**; approval adds no unconditional RC protection
claim. No standalone electrical, lifecycle, availability or compatibility claims
are approved. Batch 08's [1BP00 sink/sourcing discrepancy](#2026-11-13---batch-08-private-product-copy-checkpoint-historical-snapshot)
remains unresolved and unverified. Existing 5GH00, 7TH00, 7BH01, 7BH00 and 1FF10
qualifications remain unchanged; durable limits are in
[SESSION_HANDOFF.md](SESSION_HANDOFF.md#outstanding-work-and-evidence-limits).

Current totals: 382 Products (186 S7-1200 / 196 S7-300); 45/382 private drafts
and current approvals per role; 45 current dual approvals; zero pending roles;
337 missing entries. Overrides remain 10 Products / 20 assignments / 7 unique
strings, global allowlist empty and zero Batch 09 overrides. Exactly eleven
lifecycle omissions and the separate 185 Siemens-official verified / 11 explicitly
unverified S7-300 provenance classification remain unchanged.

Activation-validation `overlayCount` is 45; active published overlays remain
0/382. Publication is disabled, capability absent and public FA/EN copy remains
canonical English/LTR. Full 382/382 current dual approvals plus separate launch
authorization remain required. Batch 10 is unapproved and unstarted; Admin Panel
and Automation remain gated. Dedicated completed-Persian-copy website inspection
remains pending; a preview or unreported observation is not inspection PASS.

## 2026-11-13 - Batch 08 Private Product-copy Checkpoint (Historical Snapshot)

The dated Batch 08 40/342 checkpoint, evidence and prospective workflow below
are historical, superseded by merged Batch 09 above.

[PR #73](https://github.com/Siemiran/Siemiran/pull/73) merged at
`2026-11-13T17:31:44Z` / `2026-11-13 21:01:44` Asia/Tehran. Its guarded
squash and main synchronization completed; full merge identity and scope are in
[CHANGELOG.md](CHANGELOG.md). Approved `ai-assisted` copy covers complete
canonical titles as identifiers, digital-output module type and these counts only:

| MLFB | Direction | Outputs | Previously reviewed Module Data section / printed pages |
| --- | --- | --- | --- |
| `6ES7322-5FF00-0AB0` | DO | 8 | 3.32 / 164–165 |
| `6ES7322-1FL00-0AA0` | DO | 32 | 3.22 / 122–124 |
| `6ES7322-1BP00-0AA0` | DO | 64 | 3.19 / 106–108 |
| `6ES7322-1BP50-0AA0` | DO | 64 | 3.20 / 112–115 |
| `6ES7322-8BH10-0AB0` | DO | 16 | 3.24 / 129 |

Ten distinct linguistic/technical approval records use reviewer `Siemiran` and
unchanged production content hashes. Actual UTC recording-time observations were
linguistic `2026-11-13T17:07:03Z` and technical `2026-11-13T17:07:54Z`;
these are **not claimed PM review timestamps**. Recorded machine comparison
preserved the previous 35 complete entries, metadata and hashes. Ten independent
text/kind mutation cases each staled both approvals.

Evidence reuses parsed text of
[Siemens Module Data, 05/2022, A5E00105505-AK](https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf).
Visual PDF inspection was **NOT OBSERVED**; no fresh retrieval or lifecycle
verification is claimed. No standalone voltage/current, operating-feature,
lifecycle, availability or compatibility claims are approved. `Sinking` remains
within 1BP50's supported complete title only.

**Unresolved 1BP00 discrepancy:** `6ES7322-1BP00-0AA0`'s canonical English
description says “sink,” while the reviewed Siemens manual says “sourcing.”
The approved Persian copy asserts neither. The disputed field is **not verified**
and requires a separately scoped canonical-data review; no correction is made here.
Existing qualifications, including 5GH00 evidence/access limits and the deferred
issues below, remain unchanged.

Current totals: 382 Products (186 S7-1200 / 196 S7-300); 40/382 private drafts
and current approvals per role; 40 current dual approvals; zero pending roles;
342 missing entries. Overrides remain 10 Products / 20 assignments / 7 unique
strings, global allowlist empty and zero Batch 08 overrides. Exactly eleven
lifecycle omissions and the separate 185 Siemens-official verified / 11 explicitly
unverified S7-300 provenance classification remain unchanged.

Publication is disabled, capability absent and active overlays zero; public FA/EN
copy remains canonical English/LTR. Full 382/382 current dual approvals plus
separate launch authorization remain required. Batch 09 is unapproved and
unstarted; Admin Panel/Automation remain gated and completed-copy inspection
remains pending. Durable checks are in [SESSION_HANDOFF.md](SESSION_HANDOFF.md).

## 2026-11-13 - Batch 07 Private Product-copy Checkpoint (Historical Snapshot)

The former Batch 07 35/347 checkpoint, review evidence and next-step statements
below are historical, superseded by Batch 08 above.

[PR #71](https://github.com/Siemiran/Siemiran/pull/71) merged at
`2026-11-13T16:06:26Z` / `2026-11-13 19:36:26` Tehran; main synchronization
completed. Full merge identity is in [CHANGELOG.md](CHANGELOG.md).
The five private, `ai-assisted` entries approve complete canonical model
identifiers, digital-output module type and only the following counts:

| MLFB | Direction | Channels | Previously reviewed Module Data section / printed pages |
| --- | --- | --- | --- |
| `6ES7322-1FH00-0AA0` | DO | 16 | 3.27 / 145–146 |
| `6ES7322-5GH00-0AB0` | DO | 16 | 3.26 / 140–142 |
| `6ES7322-1HF01-0AA0` | DO | 8 | 3.34 / 172–173 |
| `6ES7322-1HF10-0AA0` | DO | 8 | 3.36 / 182–185 |
| `6ES7322-1HH01-0AA0` | DO | 16 | 3.33 / 169–171 |

Reviewer `Siemiran` recorded distinct linguistic approvals at
`2026-11-13T15:45:00Z` and technical approvals at `2026-11-13T15:45:06Z`,
bound to unchanged production hashes. Evidence is previously reviewed
[Siemens Module Data, 05/2022, A5E00105505-AK](https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf).
For 5GH00 the manual designation is **UC 24/48 V**; official indexed
exact-product datasheet text supports the canonical identifier. Direct PDF
retrieval returned **HTTP 403**; visual inspection is **NOT OBSERVED**.
Titles remain identifiers. No standalone voltage/current or relay-performance
claims are approved. No fresh manufacturer retrieval or lifecycle verification
is performed for this documentation task; prior deferred technical issues below
remain unchanged.

Catalog remains 382 Products (186 S7-1200 / 196 S7-300). Private drafts and
current approvals per role are 35/382, with 35 current dual approvals, zero
pending roles and 347 missing entries. Recorded machine comparison preserved
the previous 30 complete entries, metadata and hashes. Overrides remain
10 Products / 20 assignments / 7 unique strings; Batch 07 adds zero and the
global allowlist is empty. Eleven lifecycle omissions and the separate
185 Siemens-official verified / 11 explicitly unverified S7-300 classification
are unchanged.

Publication remains disabled, activation capability absent and active overlays
zero; public FA/EN Product copy remains canonical English/LTR. Full 382/382
current dual approvals and separate launch authorization remain required.
Batch 08 readiness/scope is unapproved and unstarted. Admin Panel and Automation
remain gated; dedicated completed-Persian-copy inspection remains pending.
Resume checks are in [SESSION_HANDOFF.md](SESSION_HANDOFF.md).

## 2026-11-13 - Batch 06 Private Product-copy Checkpoint (Historical Snapshot)

The dated counts, review evidence and next-step statements below describe the
former Batch 06 checkpoint, superseded by Batch 07 above.

[PR #69](https://github.com/Siemiran/Siemiran/pull/69) merged Batch 06 at
`2026-11-13T10:42:08Z` / `2026-11-13 14:12:08` Tehran. Merge identity,
review timestamps and reused validation are recorded in [CHANGELOG.md](CHANGELOG.md).
The five private, `ai-assisted` entries cover only full model identifiers,
digital-input/output module type and these canonical channel counts:

| MLFB | Direction | Channels |
| --- | --- | --- |
| `6ES7321-7RD00-0AB0` | DI | 4 |
| `6ES7322-1BF01-0AA0` | DO | 8 |
| `6ES7322-1BH01-0AA0` | DO | 16 |
| `6ES7322-1BH10-0AA0` | DO | 16 |
| `6ES7322-1BL00-0AA0` | DO | 32 |

7RD00's 24 V concerns electronic load supply, not verified `inputVoltage`
semantics; copy approval does not approve Ex application claims. High Speed is
part of the 1BH10 model identifier. Existing deferred issues and evidence
qualifications below are preserved without fresh manufacturer retrieval,
visual inspection or lifecycle verification.

Canonical coverage remains 382 Products (186 S7-1200 / 196 S7-300). Private
drafts and current approvals per role are 30/382, with 30 current dual approvals,
zero pending roles and 352 missing entries. The previous 25 complete entries,
metadata and hashes are preserved by recorded machine comparison. Overrides
remain 10 Products / 20 assignments / 7 unique strings, the global allowlist
is empty and Batch 06 adds zero overrides. Eleven lifecycle omissions and the
185 Siemens-official verified / 11 explicitly unverified S7-300 classification
remain unchanged and separate from copy coverage.

Publication is disabled, activation capability absent and active overlays zero;
public FA/EN Product copy remains canonical English/LTR. Activation requires
382/382 current dual approvals and separate launch authorization. Batch 07
readiness/scope remains unapproved and unstarted; the completed-copy inspection
remains pending. Resume limits are in [SESSION_HANDOFF.md](SESSION_HANDOFF.md).

## 2026-10-02 - Batch 05 Private Product-copy Checkpoint (Historical Snapshot)

The dated coverage and prospective workflow below describe the former Batch 05
checkpoint, superseded by Batch 06 above; technical qualifications remain applicable.

[PR #67](https://github.com/Siemiran/Siemiran/pull/67),
`feat: add Batch 05 Persian product copy`, squash-merged at
`2026-10-02T09:46:57Z` (Tehran `2026-10-02 13:16:57`) as
`04a302c9b587954131289e8624a1f90344b9ffdd`, with sole parent
`3becc93356a3e46780f7f36f947b184c234cc376`. Local main synchronization is
complete. Reviewed head `a3270bb3ef856cff15d54679a65073d5b676f0d2` remains
on `feat/fa-product-copy-batch-05`; reviewed and squash trees are identical at
`199d0286dbb0b80123c4f4b51a7d5b1c9ddaf9ce`. Implementation scope was exactly
the copy registry and verification harness: two modified files, 602 insertions
and 9 deletions, with no canonical Product/source data change.

Batch 05 adds private `ai-assisted` drafts for exactly `6ES7321-7BH01-0AB0`,
`6ES7321-7EH00-0AB0`, `6ES7321-7TH00-0AB0`, `6ES7321-1BH50-0AA0`, and
`6ES7321-7BH00-0AB0`. Approved copy covers complete canonical titles used as
identifiers, digital-input module type, and sixteen inputs. Each Product has
separate linguistic and technical approvals bound to its unchanged production
content hash. Reviewer `Siemiran` recorded linguistic approvals at
`2026-10-01T17:45:15Z` and technical approvals at `2026-10-01T17:45:26Z`.
All prior twenty entries, metadata, and approval hashes remain unchanged.

Canonical coverage remains 382 Products: 186 S7-1200 and 196 S7-300. Current
private copy coverage is 25/382 drafts, 25/382 linguistic approvals, 25/382
technical approvals, and 25 current dual approvals, with zero pending roles and
357 Products missing private entries. Product-specific overrides remain
10 Products / 20 assignments / 7 unique strings; Batches 03–05 added zero,
and the global allowlist remains empty. The exact eleven public lifecycle
omissions and recorded S7-300 185 Siemens-official verified / 11 explicit
unverified provenance classification remain unchanged and separate from copy
coverage.

7TH00 `inputVoltage` semantics remain unresolved and unverified; its complete
title is an identifier and copy approval adds no standalone voltage assertion.
7BH01 HF operation remains conditional. 7BH00's CPU410 source-link
reconciliation remains a separate data task; copy evidence uses its exact PCS 7
row, distinct from 7BH01. Previously reviewed parsed cache-PDF text was
successfully read; visual verification was unavailable. Recorded historical
HTTP 403 responses remain distinct from the later 7BH01 support-hosted
`Internal Error` without an exposed HTTP status. No fresh manufacturer
retrieval or lifecycle verification is claimed.

Active overlays remain 0/382, activation capability is absent, publication is
disabled, and public FA/EN Product copy remains canonical English/LTR.
Activation requires all 382/382 current dual approvals and separate launch
authorization. The new `docs/reconcile-fifth-persian-product-copy-batch` branch
is unmerged; independent documentation review, push/PR, and guarded merge
remain pending. Batch 06 scope/readiness work is unapproved and unstarted.
The maintainer website inspection and existing preview constraints remain
pending; see [SESSION_HANDOFF.md](SESSION_HANDOFF.md).

## 2026-09-28 - Batch 04 Private Product-copy Checkpoint (Historical Snapshot)

PR #65, `feat: add Batch 04 Persian product copy`, merged at
`2026-09-28T18:03:45Z` as `84d4fe14e82e7a922509a5ca8899cd50f1d3167d`.
It added private drafts and current hash-bound linguistic and technical approvals
for exactly `6ES7321-1CH00-0AA0`, `6ES7321-1EL00-0AA0`,
`6ES7321-1FF01-0AA0`, `6ES7321-1FF10-0AA0`, and `6ES7321-1FH00-0AA0`.
Canonical Product/source data remains unchanged: 382 Products, S7-300 196/196,
and S7-1200 186/186. At this checkpoint the registry had 20/382 drafts, 20/382
linguistic approvals, 20/382 technical approvals, and 20 current dual approvals; 362
Products lack complete Persian-copy coverage. This coverage count is separate
from the eleven canonical lifecycle omissions.

Batch 04 added zero overrides; Product-specific technical-token overrides remain
10 Products / 20 assignments / 7 unique strings, with an empty global allowlist.
Review used Siemens-indexed exact-product datasheet text and available Siemens
product HTML, with direct PDF access returning HTTP 403 during review; no fresh
direct PDF access is claimed. The copy approval does not establish 1FF10's
factual current lifecycle. Active overlays remain 0/382, activation capability
is absent, publication is disabled, and public FA/EN Product copy remains
canonical English/LTR. Activation requires all 382/382 current dual approvals
and separate authorization. This dated 20/362 copy checkpoint is historical
and superseded by the merged Batch 05 current state above.

## 2026-09-27 - SM321 1FF10 Lifecycle Uncertainty (Current State)

The maintainer approved recording source lifecycle for
`6ES7321-1FF10-0AA0` as `unverified`; its factual current exact-product lifecycle
remains **UNKNOWN**. PR #64 merged at `2026-09-27T18:29:17Z` as
`00af171572c427dba986340e7efd36f8ca0ad1d7`, and independent verification of
the uncertainty handling returned **PASS**. Previously recorded historical
exact-product [Siemens Mall evidence](https://mall.industry.siemens.com/mall/en/se/Catalog/Product/6ES7321-1FF10-0AA0)
supports phase-out at that time, but does not establish the current
exact-product lifecycle or an individual transition date. The S7-300 family's
planned cancellation does not resolve that gap. This is an explicit unresolved
provenance state, not a newly verified lifecycle category.

The source record remains exposed as the same canonical Product, with
`Product.lifecycle` intentionally omitted. Its legacy label and badge therefore
disappear in both languages; comparison uses its existing missing-value display.
No public `unverified` label is introduced. S7-300 lifecycle provenance is now
185 Siemens-official verified / 11 explicit unverified across the same 196/196
connected Products. The full 382/382 Product-copy activation gate and separate
authorization requirement are unchanged. The policy/representation blocker was
resolved; prior pending-review and Batch 04 drafting-blocker statements are
historical and superseded by PR #64 verification and the completed private
Batch 04. They do not imply that current lifecycle became verified. The
maintainer website inspection remains pending after Persian Product-copy
completion, with its scope and preview constraint in
[SESSION_HANDOFF.md](SESSION_HANDOFF.md).

## 2026-09-25 - S7-300 SM321 Lifecycle Provenance Review (Historical Snapshot)

For `6ES7321-1CH00-0AA0`, source `lifecycle` is corrected from `phase-out`
to `spare-part`. Reviewed indexed content for the [exact-product Siemens
datasheet](https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1CH00-0AA0)
identifies this MLFB as a spare part. The document is dated 2026-02-09;
that is a document date, not a lifecycle effective date. The earlier report
records 2026-09-25 as its evidence-review date and reports HTTP 403 on direct
PDF retrieval that day; no separate retrieval audit record was located for
that response. The subsequent independent review on 2026-09-26 reproduced
HTTP 403 on direct PDF retrieval. The retained [Siemens Mall
product link](https://mall.industry.siemens.com/mall/en/ww/Catalog/Product/6ES7321-1CH00-0AA0)
provides historical PM400 phase-out evidence, not the newer lifecycle evidence.
No current PM code or individual transition date was established.
The supported source lifecycle remains `spare-part`, canonical
`Product.lifecycle` remains `legacy`, and the Mall product URL remains the
public source link.

At this checkpoint, `6ES7321-1FF10-0AA0` remained provisionally `phase-out`.
Its [historical
exact-product Siemens Mall evidence](https://mall.industry.siemens.com/mall/en/se/Catalog/Product/6ES7321-1FF10-0AA0)
supports phase-out, but its current exact-product lifecycle is unverified.
The S7-300 family's planned cancellation does not establish this product's
individual transition. Batch 04 drafting was blocked pending sufficient
evidence or a separately authorized uncertainty-handling decision. This
provisional representation and drafting blocker are historical and superseded
by the maintainer-approved PR #64 uncertainty handling, its independent
verification, and PR #65's private Batch 04 completion. Its factual current
lifecycle remains UNKNOWN, as documented above.

## 2026-09-08 - Task BD: S7-300 Formal Closure (Historical Snapshot)

Task BD independently verified `main` at
`c3378ebdc2a4858b468a99ee49282fea95aeab89`, returned **PASS**, and formally
closed Siemens S7-300 under the current Siemens-only provenance policy.

- S7-300 inventory and Product coverage: 196/196; S7-1200: 186/186; global
  Product: 382; FM: 31/31.
- All six S7-300 source groups are connected and map one-to-one into Product;
  duplicate Product IDs, slugs, and part numbers are all 0.
- Lifecycle provenance: 186 Siemens-official verified, 10 explicit unverified,
  0 noncompliant, and 0 unknown.
- All ten unverified records remain exposed as Products with public lifecycle
  intentionally omitted.
- Source domains: 196 Siemens-controlled URLs and 0 non-Siemens URLs.
- Lifecycle provenance debt remains exactly 10 explicit known gaps after
  closure; closure does not mean all 196 lifecycle values are verified.

## 2026-09-07 - Task BC: S7-300 Provenance Remediation (Historical Snapshot)

Task BB classified the completed S7-300 Product inventory as **PASS WITH
REMEDIATION REQUIRED**. Task BC changes exactly four source lifecycle values
from `discontinued` to `unverified`: Interface Modules
`6ES7365-0BA81-0AA0` and `6ES7178-4BH00-0AE0`, plus Communication Processors
`6GK7343-1FX00-0XE0` and `6FL4343-1CX10-0XE0`.

Their Siemens-controlled URLs remain identity/specification sources, not
lifecycle evidence. All four Products remain exposed with public lifecycle
omitted through the unchanged generic Siemens mapper. No third-party evidence
is used.

- S7-300 inventory and Product coverage: 196/196.
- FM: 31/31; S7-1200: 186/186; global Product: 382.
- Lifecycle provenance: 186 Siemens-official verified, 10 explicit unverified,
  0 noncompliant, and 0 unknown.
- Lifecycle provenance debt: 10 explicit known gaps.

Formal closure remains deferred to the separate read-only Task BD verification.

## 2026-09-07 - Task BA: Explicit Unverified Lifecycle and Full FM Exposure (Historical Snapshot)

Task AZ exhausted reasonable Siemens-only historical lifecycle research and
resolved 0/6 exact lifecycle debts. Third-party evidence remains prohibited
and was not used. The Siemens source contract and validator now require and
accept an explicit `unverified` provenance state. The generic Siemens mapper
omits public `Product.lifecycle` for that state; the public Product contract
and UI are unchanged.

The lifecycle field is now `unverified` for exactly:

- `6AG1350-1AH03-2AE0`
- `6AT1735-0AA01-0AA0`
- `6ES7356-4BN00-0AE0`
- `6ES7356-4BM00-0AE0`
- `6ES7357-4AH03-0AE0`
- `7MH4421-1AA01`

Their existing Siemens-controlled source URLs remain identity/specification
evidence and are not represented as lifecycle evidence. Because all 31 FM
identities are verified, the six-entry exposure gate is removed and all 31
records map directly into Product.

- FM source and exposed: 31/31; identity debt: 0.
- Product collection: 376 to 382.
- S7-300 Product coverage: 190/196 to 196/196, complete.
- S7-1200: 186/186, unchanged.
- Lifecycle provenance debt: 6; not fully verified.

Next work is the separate **STRICT S7-300 CLOSURE / PROVENANCE AUDIT**. It must
include the six unverified FM lifecycles, deferred IM/CP Siemens-only
provenance, the 196-record denominator, Product coverage reconciliation, and
source-domain compliance. It is not part of Task BA.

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

## Canonical Hierarchy

```text
Brand
→ Category
→ Family
→ Series
→ Product Type
→ Product / Variant
```

The canonical UI-facing interface is
`apps/web/src/features/products/types/product.types.ts`.

The Product aggregation is
`apps/web/src/features/products/data/products.ts`.

Product reads are exposed through
`apps/web/src/features/products/repository/product.repository.ts`.

## Current Active Dataset

The application currently aggregates 382 Products:

- 36 mapped S7-300 CPU Products
- 13 mapped S7-300 Power Supply Products
- 66 mapped S7-300 Signal Module Products
- 7 mapped S7-300 Interface Module Products
- 43 mapped S7-300 Communication Processor Products
- 31 mapped S7-300 Function Module Products
- 3 mapped S7-1200 Classic Power Module Products
- 2 mapped S7-1200 G2 Power Module Products
- 10 mapped S7-1200 G2 CPU Products
- 50 mapped S7-1200 Classic CPU Products
- 9 mapped S7-1200 G2 Signal Module Products
- 9 mapped S7-1200 G2 Signal Board Products
- 38 mapped S7-1200 Classic Signal Module Products
- 23 mapped S7-1200 Classic Signal Board Products
- 17 mapped S7-1200 Communication Module Products
- 7 mapped S7-1200 Communication Processor Products
- 3 mapped S7-1200 Communication Board Products
- 8 mapped S7-1200 Special Module Products
- 3 mapped S7-1200 Technology Module Products
- 3 mapped S7-1200 Network Switch Products
- 1 mapped S7-1200 Data Decoupling Module Product

Only records included by `data/products.ts` reach the Product repository and UI.
The presence of a manufacturer source file does not make its records active
application data.

## Siemens Database Layout

Manufacturer source data is under:

`apps/web/src/features/products/database/siemens/`

The current shared Siemens files are:

- `plc.ts`: defines the neutral Siemens PLC source identity, taxonomy, and
  lifecycle boundary and exports the records currently connected to the
  pipeline
- `plc.validator.ts`: validates connected records against that shared
  structural boundary
- `plc.adapter.ts`: maps common validated fields into `Product` and requires an
  explicit product-type specification normalizer
- `verified-taxonomy.ts`: verified Siemens taxonomy contract used by validation

## S7-300 Source Data

| Source class | Records | Connection status |
| --- | ---: | --- |
| CPU | 36 | CONNECTED |
| Power Supply (PS) | 13 | CONNECTED |
| Signal Module (SM) | 66 | CONNECTED |
| Interface Module (IM) | 7 | CONNECTED |
| Communication Processor (CP) | 43 | CONNECTED |
| Function Module (FM) | 31 | CONNECTED |
| **Total** | **196** | **196/196 CONNECTED** |

All six S7-300 source groups flow through the shared Siemens validator and
generic Product mapper with explicit product-type specification normalizers.
Every source record maps to exactly one Product; no current exposure gate
remains. CPU contributes 36 Products, PS 13, SM 66, IM 7, CP 43, and FM 31.

The current lifecycle provenance matrix is 185 Siemens-official verified and 11
explicit unverified, with 0 noncompliant secondary-history claims and 0
unclassified provenance records (the matrix's `unknown` bucket). This classification
does not verify the factual current lifecycle of 1FF10, which remains UNKNOWN.
The eleven known gaps remain exposed without a public lifecycle value. Historical
source and integration milestones are preserved in the dated task sections
below and do not define the current connection state.

## S7-1200 Source Data

| Source module | Records | Connection status |
| --- | ---: | --- |
| CPU | 60 | CONNECTED (50 Classic, 10 G2) |
| Power Module (PM) | 5 | CONNECTED (3 Classic, 2 G2) |
| Signal Module (SM) | 47 | CONNECTED (38 Classic, 9 G2) |
| Signal Board (SB) | 32 | CONNECTED (23 Classic, 9 G2) |
| Communication Module (CM) | 16 | CONNECTED |
| Communication Processor (CP) | 7 | CONNECTED |
| Communication Board (CB) | 3 | CONNECTED |
| Special/technology modules | 11 | CONNECTED (8 Special Module, 3 Technology Module) |
| Other/companion modules | 5 | CONNECTED (1 Communication Module, 3 Network Switch, 1 Data Decoupling Module) |
| **Total** | **186** | **186 CONNECTED; 0 DISCONNECTED** |

The current S7-1200 source files contain 186 unique MLFB declarations. No source
records were added or removed during structural G2 reclassification. Generation
is represented by `seriesId`: 28 existing CPU/SB/SM records are classified as
`S7-1200 G2` (10 CPU, 9 Signal Board, and 9 Signal Module), in addition to the
2 SIMATIC G2 Power Module records that were already classified. The 5 PM records
comprise 1 Classic SIMATIC PM 1207, 2 G2 SIMATIC PM 1207 records, and 2 Classic
SIPLUS PM 1207 records.

The 30 G2 records are physically separated under `s7-1200/g2/`: 10 CPU, 9
Signal Board, 9 Signal Module, and 2 Power Module records. The corresponding
root Classic files contain 50 CPU, 23 Signal Board, 38 Signal Module, and 3
Power Module records. Combined source-module totals remain unchanged.

The 3 Classic and 2 G2 Power Module records are connected through one explicit
PM specification normalizer that supports both structurally compatible source
contracts. Their source arrays and files remain separate, and `seriesId`
preserves the Classic/G2 generation distinction. Classic `baseMlfb` lineage
metadata remains source-only.

The 10 G2 CPU records are connected through an explicit S7-1200 CPU
specification normalizer: 6 compact and 4 fail-safe Products. Their generation
is preserved by `seriesId = S7-1200 G2`.

The 50 Classic CPU source records are connected with 41 `compact` and 9
`fail-safe` functional variants and validate 50/50 against the verified
taxonomy. SIPLUS environmental edition remains represented by source MLFB,
title, and description evidence rather than `variantId`.

The former manual `6ES7214-1AG40-0XB0` Product no longer exists. Its canonical
source-backed record supplies Product identity and content, while a permanent
redirect maps the old manual slug to `6es7214-1ag40-0xb0`. The S7-1200 source
state includes 50 Classic CPUs, 10 G2 CPUs, and 5 Power Modules.

The 9 G2 and 38 Classic Signal Module records are connected through the same
explicit S7-1200 Signal Module specification normalizer. G2 variants comprise
2 digital-output, 2 digital-io, 3 analog-input, 1 analog-output, and 1 analog-io.

The 38 Classic Signal Module records are NORMALIZED, taxonomy-valid 38/38, and
CONNECTED. Their functional variants are: `digital-input` 4,
`digital-output` 11, `digital-io` 11, `fail-safe-input` 1,
`fail-safe-output` 2, `analog-input` 5, `analog-output` 2, and `analog-io` 2.
Source lifecycle is 37 active and 1 spare-part, mapped to 37 active and 1 legacy
Products.

The 32 Signal Board source records comprise 9 G2 and 23 Classic records. All are
connected through the unchanged shared S7-1200 Signal Board specification
normalizer. Each G2 variant has one record:
`sb1221-di8-24vdc`, `sb1222-dq8-24vdc`, `sb1223-di4-dq4-24vdc`,
`sb1223-di4-dq4-5vdc`, `sb1231-ai4`, `sb1231-rtd-ai2`, `sb1231-tc-ai4`,
`sb1232-ao4`, and `sb1233-ai2-ao2`.

The 23 Classic Signal Board records are NORMALIZED, taxonomy-valid 23/23, and
CONNECTED. Their model-specific variants are:
`sb1221-di4-24vdc` 2, `sb1221-di4-5vdc` 2, `sb1222-dq4-24vdc` 2,
`sb1222-dq4-5vdc` 2, `sb1223-di2-do2-standard` 4,
`sb1223-di2-do2-24vdc` 2, `sb1223-di2-do2-5vdc` 2, `sb1231-ai1` 1,
`sb1231-rtd` 2, `sb1231-thermocouple` 1, and `sb1232-ao1` 3. All 23
records map to 23 active Products.

For both Classic datasets, SIPLUS environmental edition remains represented by
MLFB, title, description, and other source evidence rather than functional or
model variant taxonomy. Their shared adapters are unchanged.

S7-1200 current verified source integration is 186/186 connected, with 0
disconnected, and the Product collection total is 382. CPU, Power Module, Signal
Board, Communication Module, Communication Processor, and Communication Board
are fully connected across Classic and G2; Special Module and Technology Module
are also connected, as are Network Switch and Data Decoupling Module.

Communication Module is CONNECTED with 17 active Products: 16 records from
`cm.ts` plus RF120C from `other.ts`. Their variant distribution is:

- `cm1241-rs232`: 4
- `cm1241-rs422-485`: 4
- `cm1242-5`: 3
- `cm1243-2`: 2
- `cm1243-5`: 3
- `rf120c`: 1

Communication Processor is CONNECTED with 7 Products through the unchanged
communication adapter. Its variant distribution is:

- `telecontrol-gprs`: 1
- `industrial-ethernet-telecontrol`: 3
- `lte-eu`: 1
- `lte-us`: 1
- `telecontrol-irc`: 1

Source lifecycle is 6 active and 1 spare-part; mapped Product lifecycle for
these seven is 6 active and 1 legacy. The spare-part CP 1242-7 V2
(`6GK7242-7KX31-0XE0`) is preserved and connected rather than filtered.

Communication Board is CONNECTED with 3 active Products through the unchanged
communication adapter. Lifecycle for these three is 3 active, 0 legacy, and 0
discontinued. All use variant `cb1241-rs485`. Their MLFBs are:

- `6ES7241-1CH30-1XB0`
- `6AG1241-1CH30-5XB1`
- `6AG2241-1CH30-1XB0`

All Communication Module, Communication Processor, and Communication Board
records are now connected: 27/27 communication records.

Special Module is CONNECTED with exactly 8 Products selected from the shared
11-record source array. Variant distribution is:

- `io-link-master`: 3
- `condition-monitoring`: 1
- `simulator-1211-1212`: 1
- `simulator-1214-1215`: 1
- `simulator-1217`: 1
- `battery-board`: 1

Source lifecycle for these eight is 7 active and 1 phase-out; mapped Product
lifecycle is 7 active and 1 legacy. The phase-out SM 1278
(`6ES7278-4BD32-0XB0`) remains connected as a legacy Product. Technology Module
is CONNECTED with all 3 SIWAREX Products:

- WP231 — `7MH4960-2AA01`, variant `weighing-wp231`
- WP241 — `7MH4960-4AA01`, variant `weighing-wp241`
- WP251 — `7MH4960-6AA01`, variant `weighing-wp251`

All three Technology Module Products are active. The shared Special/Technology
source array is fully connected: 8 Special Module plus 3 Technology Module,
or 11/11 records.

Network Switch is CONNECTED with 3 active CSM 1277 Products through the unchanged
dedicated Network Switch adapter. All use variant `csm1277`. Their MLFBs are:

- `6GK7277-1AA10-0AA0`
- `6AG1277-1AA10-2AA0`
- `6AG1277-1AA10-4AA0`

Data Decoupling Module is CONNECTED with DCM 1271, MLFB
`3RK7271-1AA30-0AA0`, variant `dcm1271`, and lifecycle active.

Mixed `other.ts` exposure is complete at 5/5: RF120C Communication Module 1,
Network Switch 3, and Data Decoupling Module 1 connected.

All current S7-1200 source buckets represented in repository aggregation are
connected. This 186/186 statement is scoped to the verified repository dataset.

`Other Module` is no longer used as a source classification. The mixed physical
`other.ts` file remains unchanged: RF120C is connected through the guarded
communication adapter and three CSM 1277 records through the dedicated Network
Switch adapter, while DCM 1271 is connected through the dedicated Data
Decoupling adapter.

Connector values for `6AG1241-1CH32-4XB0` and `6AG1241-1CH32-2XB0` were
verified before exposure as `9-pole D-sub pin`; no source correction was
required.

Current constraints:

- The Classic/G2 CPU, Power Module, Signal Module, and Signal Board arrays plus
  the 17 Communication Module records connect to Product aggregation.
- Disconnected records are not validated during normal application construction.
- Source/reference URL fields exist on the source records.
- Source and taxonomy enforcement occurs only when a record passes through the
  current validator.
- `verified-taxonomy.ts` distinguishes the `S7-1200` and `S7-1200 G2` series
  for the classified CPU, Signal Board, Signal Module, and Power Module
  variants. No S7-1200 G5 series is defined because that generation is not
  established.
- Connected source types use explicit product-type specification normalizers;
  arbitrary specification serialization is not supported.

## Validation and Mapping

For connected S7-300 CPU, Power Supply, and Signal Module records, S7-1200
Classic/G2 Power Module records, and S7-1200 G2 CPU records, validation checks required
identity and classification values, supported lifecycle, MLFB format, HTTPS
source presence, and membership in verified Siemens taxonomy. Invalid connected
records cause adapter mapping to fail.

Manufacturer source interfaces retain their product-type-specific
`specifications` contracts. Common Product mapping does not inspect or
arbitrarily serialize those objects; every connected product type must supply
an explicit specification normalizer. Historical Task C established this boundary
while preserving the then-existing S7-300 CPU mapping and adding no new source
integration in that task.

This enforcement must not be inferred for disconnected source files. Until a
dataset is connected to the validation/adapter/aggregation path, normal builds
do not establish that every record satisfies the active Product contract.

## Data Rules

- Preserve one canonical UI-facing Product interface.
- Access active Products through the repository.
- Treat manufacturer files as source data until explicitly connected.
- Do not invent prices, stock, specifications, taxonomy, or lifecycle values.
- Expose source records only after identity/specification validation and explicit
  integration; an unverified lifecycle remains omitted from public Product data.
- Reconcile taxonomy and validation before controlled dataset integration.

## S7-300 Communication Processor Verification — 2026-09-03 (Historical Snapshot)

The dated CP/FM sections below preserve their historical evidence, counts, and
next steps. Their references to current totals, provisional lifecycle, pending
audits, or disconnected records describe those checkpoints, not the current
382-Product dataset or completed 196/196 S7-300 pipeline.

Task AJ reconciled all 43 Communication Processor identities and found no
taxonomy or adapter blocker, while identifying 30 lifecycle records requiring
verification. Task AK reconciled that set. Three stale values were corrected:
`6GK7343-1CX10-0XE0`, `6GK7343-1EX30-0XE0`, and `6GK7343-1GX31-0XE0` are now
`spare-part`; exact Siemens technical product data also replaced the family
sources for the Lean and Advanced records. All other checked lifecycle values
were retained. Final recorded distribution is 0 active, 1 phase-out, 18
spare-part, and 24 discontinued. Verification resolved 28/30 initial blockers;
ERPC `6GK7343-1FX00-0XE0` and BACnet `6FL4343-1CX10-0XE0` remain unresolved due
to conflicting secondary PLM claims. The dataset remains source-only,
disconnected at 0/43, and not exposure-ready; Product total is 308, S7-300 is
122/197, and S7-1200 is 186/186. Targeted resolution of those MLFBs is next.

Task AL closes both remaining debts without changing lifecycle values. ERPC
`6GK7343-1FX00-0XE0` remains `discontinued` because explicit PM500 evidence and
independent manufacturer-discontinuation evidence supersede stale PM300 mirrors;
its canonical source is upgraded to the exact official Siemens IK PI catalog.
BACnet `6FL4343-1CX10-0XE0` remains `discontinued`: official Siemens data records
sales restriction from 2012-04-30, and later Siemens-derived product data records
cancellation on 2019-07-01, making Phase-Out the earlier lifecycle stage. Its
canonical source is upgraded to the exact Siemens BACnet datasheet. Direct
Siemens PLM pages were inaccessible for both. Lifecycle blockers are now 0 and
the 43-record source is SOURCE/LIFECYCLE VERIFIED, still disconnected 0/43.
The next gate is SIPLUS normalization, taxonomy, and explicit adapter preparation.

Task AM completes that preparation. Four SIPLUS records now use their functional
base variants, reducing Communication Processor taxonomy from 20 source labels
to 16 functional variants. All 43 records validate against the new S7-300
Communication Processor taxonomy and map through a dedicated explicit adapter.
The adapter preserves strings, joins `interfaces` and `protocols` arrays with
`, `, omits undefined fields, and delegates Product construction and lifecycle
mapping to the generic Siemens mapper. Expected future Product lifecycle is 0
active, 19 legacy, and 24 discontinued. CP remains disconnected 0/43; Product
total remains 308, S7-300 remains 122/197, and S7-1200 remains 186/186. The next
task is controlled 43-record CP integration, projected to produce 351 Products
and S7-300 165/197 with Function Module 32 remaining. The projection is not the
current state.

Task AN integrates all 43 Communication Processor records into the canonical
Product collection through the existing dedicated adapter, with no source,
taxonomy, adapter, or generic infrastructure changes. CP is SOURCE/LIFECYCLE
VERIFIED, FUNCTIONALLY NORMALIZED, TAXONOMY-VALID 43/43, ADAPTER-READY, and
CONNECTED 43/43. Product lifecycle is 0 active, 19 legacy, and 24 discontinued.
The current Product total is 351, S7-300 is 165/197, and S7-1200 remains 186/186.
Function Module is the only remaining disconnected S7-300 dataset, with 32
records. Its readiness, source, taxonomy, and adapter work is the next gate.
After its integration and strict S7-300 closure audit, the locked decision gate
requires stopping before another Siemens series and evaluating additional
Siemens data versus Persian-first bilingual site completion.

## 2026-09-04 — S7-300 Function Module Reconciliation (Historical Snapshot)

Task AO audited 32 unique FM records and confirmed the project placement of SM
338 POS as `Function Module` / `position-input` and CM35 as S7-300 `Function
Module` / `counter`. Task AP preserves all 32 MLFBs, titles, specifications,
Product Types, and variants while correcting FM 355 S from active to phase-out,
upgrading the FM 355-2 S and CM35 sources to exact Siemens manuals, and changing
the SIWAREX CS internal ID to `siemens-s7-300-siwarex-cs-4910-0aa01`.

Lifecycle before was 1 active, 13 phase-out, 4 spare-part, and 14 discontinued;
afterward it is 0 active, 14 phase-out, 4 spare-part, and 14 discontinued.
Eleven lifecycle records remain blocked, and SIPLUS FM 350-1 MLFB
`6AG1350-1AH03-4AE0` retains unresolved exact-product provenance. The three
SIPLUS variant normalizations remain deferred. Expected final FM taxonomy is 13
functional variants covering all 32 records, but verified taxonomy and an FM
adapter have not been created. FM remains 0/32, Product remains 351, S7-300
remains 165/197, and S7-1200 remains 186/186.

## 2026-09-04 — FM Targeted Identity/Lifecycle Reconciliation (Historical Snapshot)

Task AQ targets only the 11 open records. The SIPLUS FM 350-1 identity is now
`6AG1350-1AH03-2AE0` with internal ID
`siemens-siplus-s7-300-fm350-1-counter-1ah03-2ae0` and an exact Siemens ST 70
source. FM 353 and FM 354 AH01 are corrected to PM410 spare-part; SIWAREX CS is
corrected to PM410 spare-part and an exact Siemens Mall source; FM 352-5 AH11
is corrected to PM400 phase-out.

FM lifecycle is 0 active / 14 phase-out / 7 spare-part / 11 discontinued.
Identity, placement, and source blockers are zero, while seven lifecycle
blockers remain: `6AG1350-1AH03-2AE0`, `6AT1735-0AA01-0AA0`,
`6ES7354-1AH02-0AE0`, `6ES7356-4BN00-0AE0`, `6ES7356-4BM00-0AE0`,
`6ES7357-4AH03-0AE0`, and `7MH4904-2AA01`. The three SIPLUS source variants,
13-variant taxonomy, and explicit adapter remain deferred. FM remains 0/32,
Product 351, S7-300 165/197, and S7-1200 186/186.

## 2026-09-04 — Function Module Functional Pipeline (Historical Snapshot)

Task AS normalizes the three SIPLUS environmental leaks without changing any
identity or lifecycle: `6AG1350-1AH03-2AE0` and `6AG1350-2AH01-4AE0` now use
`counter`; `6AG1950-2AA01-4AA0` now uses `weighing-electronics`. The source
vocabulary moves from 15 variant IDs to 13 functional IDs with counts: counter
6, positioning 3, cam-controller 1, servo-positioning 2,
closed-loop-control 1, closed-loop-control-step-pulse 1,
temperature-control 1, temperature-control-step-pulse 1,
high-speed-boolean-processor 4, application-function 2,
multi-axis-positioning 2, position-input 1, and weighing-electronics 7.

The verified Function Module taxonomy validates 32/32 records. The dedicated
FM adapter explicitly maps all supported specifications and preserves numeric
zero values; its validation maps 32/32 records with a current projection of 0
active, 21 legacy, and 11 discontinued.

Task AR produced no safe lifecycle correction, so repeated identical research
is stopped. Seven exact lifecycle blockers remain and block Product exposure,
but not functional preparation: `6AG1350-1AH03-2AE0`,
`6AT1735-0AA01-0AA0`, `6ES7354-1AH02-0AE0`, `6ES7356-4BN00-0AE0`,
`6ES7356-4BM00-0AE0`, `6ES7357-4AH03-0AE0`, and `7MH4904-2AA01`. FM remains
0/32 connected; Product 351, S7-300 165/197, and S7-1200 186/186 are unchanged.

## 2026-09-04 — Function Module Verified-Subset Exposure (Historical Snapshot)

Task AS prepared all 32 FM source records structurally. Task AT adds a single
Siemens-official evidence gate in `fm.ts` for the eight lifecycle-unresolved
MLFBs and connects every other record through the FM adapter. The result is 24
exposed and 8 blocked records, with no source-record, lifecycle, taxonomy, or
adapter change.

FM353 `6ES7353-1AH01-0AE0` is verified by Siemens Industry Mall as PM410 from
2017-03-01, and FM352-5 AH11 `6ES7352-5AH11-0AE0` is verified by Siemens
Industry Mall as PM400 from 2023-10-01; both remain exposed. FM354 AH01
`6ES7354-1AH01-0AE0` has official Siemens identity evidence, but its lifecycle
is Siemens-official-unresolved and it is withheld without changing its source
value.

The exposed source distribution is 0 active, 13 phase-out, 6 spare-part, and 5
discontinued; mapped Product lifecycle is 0 active, 19 legacy, and 5
discontinued. Product increases 351 to 375, S7-300 increases 165/197 to
189/197, and S7-1200 remains 186/186.

Current state: FM SOURCE RECORDS 32/32, FUNCTIONALLY NORMALIZED,
TAXONOMY-VALID 32/32, ADAPTER-READY 32/32, PRODUCT-EXPOSED 24/32,
SIEMENS-OFFICIAL LIFECYCLE-DEBT 8, S7-300 CONNECTED 189/197. The blocked
records remain source records, and S7-300 is not complete. Repeated third-party
lifecycle research is prohibited; only official Siemens evidence may remove a
record from the exposure gate.

## 2026-09-04 — Final Eight FM Lifecycle Reconciliation (Historical Snapshot)

The exact Siemens Industry Mall page for FM354 `6ES7354-1AH01-0AE0` states
PM410 "Product cancellation" effective 2017-03-01. Its before/after lifecycle
is `spare-part`; the exact canonical source replaces the identity-only manual,
the gate entry is removed, and exposure is approved.

| MLFB | Model | Before / after | Official Siemens source | Explicit lifecycle / date | Gate / exposure |
| --- | --- | --- | --- | --- | --- |
| `6AG1350-1AH03-2AE0` | SIPLUS FM350-1 | phase-out / phase-out | Siemens ST 70 2023, `cache.industry.siemens.com/.../simatic-st70-complete-english-2023.pdf` | None; identity/catalog context only | kept / no |
| `6AT1735-0AA01-0AA0` | CM35 | discontinued / discontinued | Siemens CM35 manual, `cache.industry.siemens.com/.../HB_CM35_d.pdf` | None; identity/manual context only | kept / no |
| `6ES7354-1AH01-0AE0` | FM354 | spare-part / spare-part | Siemens Industry Mall exact Product page | PM410 "Product cancellation" / 2017-03-01 | removed / yes |
| `6ES7354-1AH02-0AE0` | FM354 | discontinued / discontinued | No exact identity source; Siemens FM354 material names AH00/AH01 | Identity unresolved; lifecycle not established | kept / no |
| `6ES7356-4BN00-0AE0` | FM356-4 8 MB | discontinued / discontinued | Siemens FM356 manual, `cache.industry.siemens.com/.../Fm356_e.pdf` | None; identity/manual context only | kept / no |
| `6ES7356-4BM00-0AE0` | FM356-4 | discontinued / discontinued | Siemens FM356 manual, `cache.industry.siemens.com/.../Fm356_e.pdf` | None; identity/manual context only | kept / no |
| `6ES7357-4AH03-0AE0` | FM357-2 | discontinued / discontinued | Siemens FM357 manual, `support.industry.siemens.com/.../fm357_e.pdf` | None; identity/manual context only | kept / no |
| `7MH4904-2AA01` | SIWAREX A | discontinued / discontinued | Siemens SIWAREX A manual, `support.industry.siemens.com/.../manual_a_en_04072001.pdf` | Model/function only; exact MLFB and lifecycle unresolved | kept / no |

The remaining targets retain their provisional lifecycle and stay gated because
no exact official Siemens lifecycle statement was established: SIPLUS FM350-1
`6AG1350-1AH03-2AE0` (`phase-out`), CM35 `6AT1735-0AA01-0AA0`
(`discontinued`), FM354 AH02 `6ES7354-1AH02-0AE0` (`discontinued`), FM356-4
`6ES7356-4BN00-0AE0` and `6ES7356-4BM00-0AE0` (`discontinued`), FM357-2
`6ES7357-4AH03-0AE0` (`discontinued`), and SIWAREX A `7MH4904-2AA01`
(`discontinued`). Exact identity sources remain valid for five records. FM354
AH02 and SIWAREX A retain identity debt; no effective lifecycle date is claimed
for any of the seven.

Source remains 32 records (0 active / 14 phase-out / 7 spare-part / 11
discontinued). Exposure is 25/32, with mapped lifecycle 0 active / 20 legacy /
5 discontinued. Product is 376, S7-300 is 190/197, and S7-1200 is 186/186.
The next gate is continued Siemens-official-only lifecycle resolution for the
seven remaining gated Function Modules. Only after all seven are exposed and
S7-300 reaches 197/197 does the strict S7-300 closure audit begin. After S7-300
completion, the deferred Siemens-only provenance compliance audit precedes the
locked Persian-first bilingual versus additional-Siemens-series decision.

## 2026-09-04 — Final Seven FM Identity Integrity (Historical Snapshot)

Task AV closed 0/7 lifecycle debts and exposed a malformed FM356-4 8 MB
identity. Task AW replaces that source record and exposure-gate key with exact
Siemens MLFB `6ES7356-4BN00-0AE0`; its internal ID is now
`siemens-m7-300-fm356-4-4bn00-0ae0`. The Siemens FM356 manual explicitly maps
`6ES7356-4BM00-0AE0` to 4 MB and `6ES7356-4BN00-0AE0` to 8 MB. No duplicate ID,
MLFB, generated slug, or Product part number results.

The manual and firmware material contain no explicit lifecycle state for
`4BN00`, so its provisional `discontinued` value is unchanged and it remains
blocked. The seven-item gate is now `6AG1350-1AH03-2AE0`,
`6AT1735-0AA01-0AA0`, `6ES7354-1AH02-0AE0`, `6ES7356-4BN00-0AE0`,
`6ES7356-4BM00-0AE0`, `6ES7357-4AH03-0AE0`, and `7MH4904-2AA01`.

FM354 `6ES7354-1AH02-0AE0` is IDENTITY-UNRESOLVED: exact Siemens material
identifies FM354 AH00/AH01, not AH02. SIWAREX A `7MH4904-2AA01` is also
exact-identity-unresolved because its official manual establishes the
SIWAREX A model/function without displaying that MLFB. Both remain gated and
unchanged pending management review. Source stays 32 unique records; exposure
stays 25/32; Product stays 376; S7-300 stays 190/197; S7-1200 stays 186/186.

## 2026-09-04 — Final Seven FM Exact Identity Closure (Historical Snapshot)

Task AX corrects the SIWAREX A source MLFB from `7MH4904-2AA01` to Siemens
MLFB `7MH4421-1AA01`, corrects its internal ID to
`siemens-s7-300-siwarex-a-4421-1aa01`, and replaces its source with the exact
Siemens SIWAREX A device manual. That manual explicitly displays SIWAREX A and
order number `7MH4421-1AA01`; Siemens STEP 7 S7-300 module and compatibility
tables corroborate the same mapping. No repository collision results. Because
none of the qualifying identity material states lifecycle, provisional
`discontinued` remains and the corrected gate key stays blocked.

FM354 `6ES7354-1AH02-0AE0` remains IDENTITY-NOT-ESTABLISHED. Official Siemens
FM354 material establishes AH00 as predecessor and AH01 as successor/current
revision, while manuals, firmware summaries, compatibility tables, migration
guides, and STEP 7 material do not establish AH02. The record is retained as a
DELETE/INVENTORY-CORRECTION CANDIDATE pending management review; no speculative
rewrite or denominator change is made.

Identity debt falls from two records to one. The seven-item gate now ends with
`7MH4421-1AA01`; FM remains 25/32 exposed, Product remains 376, S7-300 remains
190/197 with denominator status PENDING-IDENTITY-REVIEW, and S7-1200 remains
186/186.
