# Keycloak staging pilot

**PASS** for the live checks and teardown on December 23, 2026.

The Sakoo staging pilot used one Keycloak 26.6.4 node and synthetic data. Keycloak administration and PostgreSQL stayed private.

## Live checks

- Browser sign-in used the OIDC authorization code flow with S256 PKCE and the exact HTTPS callback. A password-only lookup returned `401` with zero inquiry queries. Completing TOTP let the browser retrieve the synthetic inquiry with `200` and one inquiry query.
- After staff membership was removed, the very next lookup in the same browser session returned `403`. Keycloak still accepted the original session's access token, and the lookup issued zero inquiry queries.
- The lookup failed closed during a simulated directory failure, returning `503 LOOKUP_UNAVAILABLE` with zero inquiry queries.

## Teardown and spend

Provisioning began at 18:11:11 UTC. By 18:42:13 UTC, Sakoo confirmed that the gateway, Keycloak, PostgreSQL, and the private registry had been removed. The final project inventory was empty, and direct reads of all four resource IDs returned `404`.

Sakoo posted **693 tomans including VAT** for the gateway, Keycloak, and PostgreSQL. Separate registry settlement remains unverified. The wallet ledger showed no separate registry debit at closeout.
