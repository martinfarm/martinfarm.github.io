---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# My Farm dashboard and field workflows

Mode: Operate. Primary target: `index.html`.

Scope: Refresh the existing static PWA and add practical task, feed inventory, and consumption-record workflows. Keep the existing dashboard, animal profiles, health, breeding, milk, finance, reports, IndexedDB, and Firebase sync working. Do not add a separate React or native app.

Audience: Martin and other farm managers checking records on a phone in the yard or at a desk.

Job: Check the active herd and urgent animal care first, then complete today's tasks and record feed received or used. Review stock and consumption without connectivity.

Proof: Use actual IndexedDB/Firestore records, derived counts, and real empty states. New feed, feed-movement, and task records must persist offline and sync through the existing generic record path. Never invent farm data or performance claims.

Constraints: Preserve existing data and workflows, KES and cattle-specific terms, responsive navigation, backup/export, and offline behavior. Use the requested forest green, brown, maize, and cream palette; practical humanist sans type; labeled, keyboard-accessible controls; large phone targets; clear success/error recovery.

Open decisions: None. User selected the assigned feed-stock-card direction and requested functional offline-first records.

## Direction contract

**THESIS:** A clear feed-room stock card keeps herd care and feed movements visible together, refusing decorative metrics with no traceable record.

**OWN-WORLD:** Use forest green `#2E7D32`, warm brown `#8D6E63`, maize `#FBC02D`, and cream `#FAF8F3` for navigation, supporting details, due/selected states, and the work surface. Use a readable system sans stack, flat bordered panels, compact record rows, and consistent line icons. Red and amber remain reserved for real urgency.

**STORY:** A manager sees herd and health first, follows a due care item to its animal, records a task or feed movement, and can tell whether changes are saved locally or synced. Feed balances are derived from receipt/use movements, not guessed.

**FIRST VIEWPORT:** Retain the familiar sidebar and sticky header. Show page title, sync state, and last-updated time above herd and health summaries. Place care due/overdue beside today's tasks; put feed stock and its latest movements directly below, with one clear record action. On phones, keep each row intact and make its controls easy to tap.

**FORM:** Build candidate 6, Feed stock card; assigned by `seed:64655df32cf6ffc3`. Signature interaction: a dated receipt/use movement updates the feed balance and its consumption trend. The top grounded alternative was Vet register; it was not selected.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
