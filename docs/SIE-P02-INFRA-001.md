# SIE-P02-INFRA-001 - Sakoo Cloud trial

**PASS** on 18 December 2026. The trial ran in `ir-thr-1` on Aghaz. Production inquiry persistence and Persian publication stayed disabled.

- The private registry manifest and Sakoo deployment matched the audited OCI image `sha256:2ea1522ee3fc3c540dd25df98df6d979f0f9050eb36bbc8083b3887d89c2c89b`. Anonymous registry access was denied. Rollback succeeded between two registry references to the same audited image.
- The tester-only allowlist was verified before the workload went live. An independent connection received `403`. From the allowlisted connection in Iran, HTTPS certificate validation, health and port 3000 routing, and FA and EN pages passed. The synthetic inquiry returned `503 INQUIRY_DELIVERY_UNAVAILABLE`.
- App responses carried `X-Robots-Tag: noindex, nofollow`. Sakoo-generated HTTP redirects (`308`), ingress denials (`403`), and upstream-unavailable responses (`503`) omitted the header.
- Both private PostgreSQL instances required TLS. Runtime checks negotiated TLS 1.3, validated the trusted hostname, and rejected a mismatched hostname. A logical backup restored into a separate instance with all three synthetic records, matching tracking references, uniqueness, and read-only grants. A separate trial login verified read access and write and schema-change denials on the restored instance.
- Live app responses took 33-342 ms across two small functional samples. Peak observed CPU throttling was 71.6% in the provider samples.
- About 23 minutes after provisioning, Sakoo showed zero apps, databases, disks, registries, and backups, including zero backups pending deletion. The wallet ledger showed **15 tomans posted when last checked**. Final settlement was unverified.
