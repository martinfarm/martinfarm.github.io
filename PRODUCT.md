# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JavaScript PWA backed by Firebase Authentication and Firestore, with IndexedDB for local records and a service worker for offline use.

## Users

The primary user is the farm manager/owner who uses My Farm to manage a cattle farm, track day-to-day activity, and review the farm's overall position.

## Product Purpose

My Farm keeps records for a free-pasture beef and commercial cattle farm in one place: animals and calves, purchases and sales, health treatments, animal costs, farm assets, expenses, and profit/loss reports. Family relationships are recorded with each calf at birth, not as a breeding timeline.

Its user interface should clearly show realistic performance analytics, including profit/loss margins, trends, variations, filters, and action-oriented summary cards.

## Positioning

An approachable cattle-farm ledger connecting herd records, animal costs, health, asset values, sales, and farm finances while supporting offline-first cloud sync.

## Operating Context

- The farm operates in Kenya and records monetary values in Kenyan shillings (KES).
- The current scope is cattle only.
- Records may need to remain usable without internet access, then synchronize with the cloud when connectivity returns.
- The user may need to review individual animal profiles and family relationships.
- The user wants the product to support successful cattle-farm operations and is open to additional functions that are directly useful for that goal.

## Capabilities and Constraints

- Confirmed record areas: cattle and calves, commercial purchases and sales, health and treatment, calf parentage, farm assets, expenses, per-animal costs, and profit/loss reports.
- The farm uses free pasture; it does not need pasture records. Milk, feed, task, and breeding-event workflows are out of scope. Existing records in these categories must remain stored for compatibility and backup/export.
- Breeding contains Newborns, birth-derived Breeding records, and a selectable Family tree. A saved birth creates one animal record with its parentage; no separate breeding event or timeline is written.
- Farm asset records include name, purchase date, value, condition, and notes. Asset purchases are shown separately from running expenses.
- Animal total cost is purchase price (zero for farm-born calves), its own treatment costs, and equal shares of dated shared expenses. All animals present on an expense date, including breeding animals and calves, share that cost equally. Animals receive shares only from their birth or purchase date and stop receiving them after sale or death; past costs remain unchanged. Health costs are counted once.
- Commercial tracks animals for sale, purchases, sales, total spend per animal, and expected or realized profit/loss. Farm profit/loss is animal sales less animal purchases and running expenses; asset purchases are separate and never counted as running expenses.
- Confirmed operational requirements: offline use, later cloud synchronization, backup/restore, CSV export, and individual record management.
- Current implementation is a static PWA with Firebase configured for authentication and Firestore synchronization.
- New records should remain relevant to beef cattle operations and preserve the existing framework, saved data, and offline behavior.

## Brand Commitments

- The application name remains My Farm; the header greeting uses “Welcome back, [user name]” from the saved profile.
- The dashboard uses a navy and blue identity and the manager profile "Martin".
- Confirmed binding voice: practical, direct, and user-friendly.

## Evidence on Hand

- Main application and UI: `index.html`
- Firebase configuration: `firebase-config.js`
- PWA metadata: `manifest.json`
- Offline shell behavior: `sw.js`
- Existing app branding assets: `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`
- Existing visual implementation demonstrates dashboard, animal, milk, health, breeding/family tree, expenses, sales, and analytics/report workflows.

## Product Principles

- Preserve records and make the user confident that important farm information is not lost.
- Keep common farm tasks fast and obvious on phones and desktops.
- Make performance differences visible with truthful, realistic analytics rather than decorative metrics.
- Support both operational detail and management-level summaries.
- Prefer features that help run a successful cattle farm and defer scope that does not serve that goal.

## Accessibility & Inclusion

No established accessibility requirements or user limitations have been recorded yet.
