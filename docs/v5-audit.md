# V5 audit — 3 December 2026

## Verified in this review

- The uploaded apple-luxury archive contains .env, node_modules and macOS metadata; it was not imported into GitHub.
- The target repository uses a pnpm/Turborepo monorepo, not the archive layout. Existing architecture is retained.
- Shared CSS tokens now use midnight navy; dialogs, readonly controls and icon hover surfaces use theme-aware backgrounds.
- Git exclusions cover environment files, dependencies, archive metadata and private key extensions. Ignore rules do not remove previously tracked secrets.

## Catalog evidence policy

Use https://www.apple.com/iphone/compare/ and https://www.apple.com/newsroom/ for official device specifications and announcements. Record source URL, verification date, exact variant and region. Nepal price, stock, warranty and retailer authorization require separate evidence. Never represent concepts as confirmed products or reservations as confirmed payments. No individual product facts were externally verified in this review.

## Release gates — pending

- Install locked dependencies and run pnpm check, pnpm test:e2e and pnpm test:pwa in an isolated environment.
- Audit tracked files and history for secrets; rotate exposed credentials if necessary.
- Verify all catalog variants and local commercial terms.
- Test tenant isolation, checkout idempotency, payment reconciliation, repair and trade-in flows.
- Check both themes, mobile layouts and accessibility across routes.
- Do not merge or deploy until reviewed and approved.

Direct Git transport from the review environment was unavailable; changes were made through GitHub's contents API. Build and browser tests have not been executed in this review. Existing architecture and route documentation are not independent proof of runtime behavior.
