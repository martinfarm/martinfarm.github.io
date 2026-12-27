# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JavaScript PWA backed by Firebase Authentication and Firestore, with IndexedDB for local records and a service worker for offline use.

## Users

The primary user is the farm manager/owner who uses My Farm to manage a cattle farm, track day-to-day activity, and review the farm's overall position.

## Product Purpose

My Farm keeps farm records in one place and makes it possible to record cattle and calves, purchases, sales, milk production, health treatments, breeding and family lineage, expenses, and reports.

Its user interface should clearly show realistic performance analytics, including profit/loss margins, trends, variations, filters, and action-oriented summary cards.

## Positioning

An approachable cattle-farm operations record that combines herd management, production and breeding history, health reminders, finance, and offline-first cloud-synced records without requiring users to maintain separate spreadsheets.

## Operating Context

- The farm operates in Kenya and records monetary values in Kenyan shillings (KES).
- The current scope is cattle only.
- Records may need to remain usable without internet access, then synchronize with the cloud when connectivity returns.
- The user may need to review individual animal profiles and family relationships.
- The user wants the product to support successful cattle-farm operations and is open to additional functions that are directly useful for that goal.

## Capabilities and Constraints

- Confirmed record areas: cattle and calves, milk, health and treatment, breeding and family trees, expenses, sales, and reports.
- Confirmed operational requirements: offline use, later cloud synchronization, backup/restore, CSV export, and individual record management.
- Current implementation is a static PWA with Firebase configured for authentication and Firestore synchronization.
- Future features are open to proposal, but should remain relevant to cattle-farm operations and preserve the existing record model and offline behavior.

## Brand Commitments

- The application name is My Farm.
- The incumbent interface uses a green, farm-oriented identity and the manager profile "Martin".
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
