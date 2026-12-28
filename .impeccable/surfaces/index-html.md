---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# My Farm beef cattle dashboard

Mode: Operate. Primary target: `index.html`.

Scope: Redesign the existing static offline-first PWA dashboard and its navigation for beef/commercial cattle. Keep IndexedDB, Firebase sync, existing animal and finance records, backup/export, and responsive navigation. Add farm-asset records and the calculations needed to show commercial-animal costs and profit. Retain old milk, feed, task, and breeding-event records but remove those workflows from the visible app.

Audience: Martin, managing a free-pasture beef cattle farm in Kenya on a phone or desktop.

Job: Review herd composition, animal-level investment, farm expenses/assets, sales, health follow-ups, births, and overall profit/loss, then quickly add the corresponding record.

Proof: All counts and KES values derive from saved records. Animal total cost is purchase price (zero for farm-born calves), its own treatment costs, and equal shares of dated shared expenses across all animals present on the farm on that date, including breeding animals and calves. Cost shares begin on birth or purchase and stop after sale or death; health costs are counted once. Farm profit/loss is sales less animal purchases and running expenses; assets are tracked separately. Show honest empty states; never seed sample data.

Constraints: Preserve existing data and offline behavior. No milk, feed, pasture, task, or breeding-timeline interface. Commercial has for-sale, purchases, and sales views. Breeding has newborns, records derived only from saved births, and a selectable family tree; saving a birth creates one animal record with its parentage. Keep records in the existing framework and generic persistence/sync path. Accessible controls, KES formatting, horizontally scrollable tables, phone-stacked panels.

Open decisions: None. User confirmed to proceed from written specification, preserve legacy data while hiding its workflows, and track assets with name, purchase date, value, condition, and notes.

## Direction contract

**THESIS:** A cattle investment ledger connects every animal's recorded cost to its expected or realized value, instead of presenting activity metrics without financial context.

**OWN-WORLD:** Use the requested navy `#06184A`, active blue `#0B5ED7`, pale blue-gray `#F3F5FB`, white bordered panels, and distinct data colors for revenue, cost, and status. Compact tables and simple line icons keep operating records clear; gradient KPI cards carry the six key totals.

**STORY:** Martin checks the live herd and yearly position, sees revenue against cost, understands animal-level spend before sale, reviews treatments and assets, then records a purchase, birth, sale, health treatment, or expense.

**FIRST VIEWPORT:** A 72px navy header with brand, menu, search, notifications, and profile sits above a 180px navy navigation rail. The work area opens with “Welcome back, Martin”, five record actions, six gradient KPIs, then a three-panel monthly performance / expense-category / herd-summary row. Below it are commercial animal costs, health reminders, assets, and three recent-record panels. Cards stack on mobile; every wide table scrolls horizontally.

**FORM:** `seed: none (pinned)` — the user pinned the palette, dimensions, card order, labels, and data roles: “Header and sidebar: dark navy #06184A; active menu item: bright blue #0B5ED7” and the complete four-row dashboard specification in the request. The visual world and first-surface experience are already specified.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
