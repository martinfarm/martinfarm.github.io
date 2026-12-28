# Design System: My Farm

---
name: My Farm
description: A focused, offline-first beef-cattle investment and operations ledger
colors:
  navy: "#06184A"
  active-blue: "#0B5ED7"
  blue: "#1A73E8"
  page: "#F3F5FB"
  white: "#FFFFFF"
  ink: "#0F1B4C"
  muted: "#6B7390"
  line: "#E6E9F2"
  green: "#22B33A"
  orange: "#FF9800"
  purple: "#7B4DE8"
  pink: "#EC1E79"
  teal: "#10B5B0"
  red: "#E5243B"
typography:
  family: "Inter, Poppins, sans-serif"
  page-title:
    fontSize: "22px"
    fontWeight: 700
  card-title:
    fontSize: "14px"
    fontWeight: 600
  body:
    fontSize: "12px"
    fontWeight: 400
  kpi:
    fontSize: "24px"
    fontWeight: 700
rounded:
  control: "8px"
  card: "10px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  card-padding: "16px"
components:
  navigation:
    backgroundColor: "{colors.navy}"
    activeColor: "{colors.active-blue}"
  panel:
    backgroundColor: "{colors.white}"
    borderColor: "{colors.line}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  page:
    backgroundColor: "{colors.page}"
    padding: "{spacing.md}"
---

## Overview

**Creative North Star: "The Cattle Investment Ledger"**

My Farm presents an honest financial view of a free-pasture beef cattle farm. The dashboard connects each animal's saved purchase, direct costs, shared-cost allocation, and expected or realized sale value. Record counts and KES totals come from the farm's records; empty data is stated plainly rather than replaced with samples.

The interface is an operational tool for Martin, used at a desk and in the field. Its navy navigation keeps orientation stable, while a pale blue-gray work surface, compact white panels, and restrained chart colors make dense financial records easy to scan.

**Key characteristics:**
- Navy is reserved for the application frame; active navigation and primary actions use blue.
- A consistent Inter type system emphasizes values without oversized decorative metrics.
- Six colorful KPI cards quickly summarize current cattle and the selected year's farm position.
- Compact data tables expose costs and profitability directly, with green and red status cues.
- No milk, feed, pasture, task, or breeding-timeline workflows appear in the interface.

## Color

### Primary
- **Navy** (#06184A): Header, sidebar, and primary text emphasis.
- **Active Blue** (#0B5ED7): Selected navigation item.
- **Blue** (#1A73E8): Primary actions, links, and selected controls.

### Data and Status
- **Green** (#22B33A): Revenue, profit, and positive outcomes.
- **Orange** (#FF9800): Costs and animal purchases.
- **Purple** (#7B4DE8): Active cattle and key herd totals.
- **Pink** (#EC1E79): Annual running expenses.
- **Teal** (#10B5B0): Positive net farm result.
- **Red** (#E5243B): Losses, overdue care, and negative outcomes.

### Neutrals
- **Page** (#F3F5FB): Main work surface.
- **White** (#FFFFFF): Cards, tables, and form controls.
- **Ink** (#0F1B4C): Main copy and values.
- **Muted** (#6B7390): Supporting copy, labels, and captions.
- **Line** (#E6E9F2): Card borders, table rules, and chart guides.

Status is never communicated by color alone: labels and signed amounts remain visible.

## Typography

Use the self-hosted Inter font with a sans-serif fallback.

- **Page titles:** 22px, weight 700.
- **Card titles:** 14px, weight 600.
- **Body and labels:** 12px, weight 400; use 600 for compact table headers.
- **KPI values:** 24px, weight 700, tabular numerals for money and counts.

## Layout

The 72px navy header and 180px navy navigation rail frame the dashboard. The work area uses 12px page padding and a 12px grid gap. Cards have 16px internal padding and 10px corners.

The first dashboard row contains six KPIs. Performance, expense categories, and herd composition share the next row; commercial animals, health reminders, and assets follow. Three recent-record panels close the page. On narrow screens, panels stack and wide tables retain their column structure inside horizontal scroll containers.

The sidebar becomes an off-canvas drawer at the compact breakpoint. On desktop, its menu control collapses or restores the rail. Interactive controls retain visible keyboard focus and touch-sized mobile targets.

## Components

### Navigation and Header

The top bar contains a personalized “Welcome back, [user name]” greeting, menu toggle, record search, notifications, and the user's profile. The dark navy rail uses white icons and labels; the active destination is bright blue. Its farm introduction reads “My Farm” and “Plan • Manage • Grow.”

### Actions

The dashboard's direct actions add an animal, record a birth, buy or sell cattle, record health, and add an expense. Primary actions are blue; secondary actions use white surfaces, navy text, and a full border. Controls name their action and retain keyboard focus styling.

### Cards and Tables

Panels use a white surface, full 1px border, 10px radius, and 16px padding. KPI cards use the dashboard's six specified solid-to-tinted gradients with white type and record-derived sparkline trends. Tables use compact typography, clear column headings, and horizontal scrolling rather than truncating financial detail.

### Charts

Farm performance compares monthly revenue and costs with a year selector. Expense categories show recorded animal purchases, labour, health, and other costs. Empty charts explain that records are needed; they do not invent amounts.

## Financial Rules

- Animal total cost equals purchase price (zero for a farm-born animal), its own treatment costs, and equal shares of shared expenses among all animals present on each expense date. Animals start receiving shares on their birth or purchase date and stop after sale or death.
- Profit for a sold animal equals sale price less total spend.
- Farm profit/loss equals cattle sales less cattle purchases and running expenses.
- Health costs are counted once; asset purchases are tracked separately and excluded from running expenses.
- Currency displays as KES. Expected profit on unsold commercial cattle depends on a saved expected sale price.

## Record sections

- Commercial separates animals for sale, purchases, and sales; each view reports the animal's total spend and the appropriate expected or realized profit/loss.
- Breeding separates newborns, records derived from saved births, and a selectable family tree showing parents, grandparents, and offspring. A birth is saved once as an animal record; it does not create a separate breeding event.
- Total animal cost is visible in the Animals list, animal profile, and Commercial table.

## Responsive and Empty States

Cards stack on mobile, compact actions form a two-column grid, and each wide table scrolls sideways. Empty states identify the relevant record to add and preserve dashboard structure without showing placeholder totals as real data.

## Do and Don't

### Do
- Keep every financial figure traceable to saved records.
- Show KES amounts and signed profit/loss consistently.
- Keep sales, expenses, and assets distinct in both navigation and calculations.
- Preserve offline records, synchronization status, and backup/restore behavior.
- Use text alongside color for health and financial states.

### Don't
- Add milk, feed, pasture, task, or breeding-timeline workflows.
- Seed fake cattle, costs, charts, or activity.
- Count a health expense twice or classify asset purchases as running expenses.
- Hide table columns on phones; allow horizontal scrolling instead.
