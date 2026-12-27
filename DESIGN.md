# Design System: My Farm

---
name: My Farm
description: A practical, offline-first cattle-farm operations ledger
colors:
  forest-green: "#2E7D32"
  forest-green-deep: "#1b5e20"
  warm-brown: "#8D6E63"
  maize: "#FBC02D"
  soft-cream: "#FAF8F3"
  paper: "#ffffff"
  ink: "#2d2924"
  muted: "#6d655d"
  line: "#e8e1d7"
  soft-earth: "#eee9df"
  field-green: "#eaf1e6"
  positive-surface: "#e4f2ea"
  warning-surface: "#fff4dc"
  danger-surface: "#ffeded"
  table-head: "#f5faf6"
  input-border: "#cfdcd3"
  red: "#8b3028"
  amber: "#785400"
typography:
  display:
    fontFamily: "Inter, Roboto, Nunito, Segoe UI, system-ui, -apple-system, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Inter, Roboto, Nunito, Segoe UI, system-ui, -apple-system, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: "Inter, Roboto, Nunito, Segoe UI, system-ui, -apple-system, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Inter, Roboto, Nunito, Segoe UI, system-ui, -apple-system, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.45
rounded:
  button: "9px"
  control: "10px"
  panel: "12px"
  dialog: "18px"
  pill: "20px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "26px"
components:
  button-primary:
    backgroundColor: "{colors.forest-green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    padding: "10px 14px"
  button-secondary:
    backgroundColor: "{colors.soft-earth}"
    textColor: "{colors.forest-green-deep}"
    rounded: "{rounded.button}"
    padding: "10px 14px"
  panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "16px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px"
---

## Overview

**Creative North Star: "The Working Farm Ledger"**

My Farm presents cattle-farm operations as a practical, trustworthy record for a manager in the field or at a desk. Herd and health information leads; tasks, feed movements, production, breeding, and finance remain easy to reach without making the dashboard feel decorative. Information density should earn its place by helping someone check a record or complete a real task.

The visual language is grounded in forest green, warm brown, maize, and soft cream. It favors flat, bordered surfaces, line icons, readable labels, and direct actions over glossy effects, abstract AI imagery, or invented farm metrics.

The interface works offline and reports local/cloud sync state alongside the last-updated time. An optional dark theme keeps the same restrained hierarchy while shifting work surfaces and text for low-light use.

**Key Characteristics:**
- Forest green anchors navigation, primary actions, and active states.
- Cream and quiet earth-toned surfaces keep operational records readable.
- Panels organize related work without nested card decoration.
- Maize and red identify real focus, warning, and overdue states.
- Empty states invite a real record; the interface does not seed sample farm data.

## Colors

The palette pairs the requested forest green, warm brown, and maize with a soft cream work surface; white panels keep dense records clear.

### Primary
- **Forest Green** (#2E7D32): Sidebar, primary actions, selected navigation, and positive emphasis.
- **Deep Forest Green** (#1b5e20): Supporting text and readable green states on pale surfaces.

### Secondary
- **Warm Brown** (#8D6E63): Feed-consumption bars and supporting agricultural detail.
- **Maize** (#FBC02D): Keyboard focus, selected tree nodes, and accent emphasis; use darker text for legibility.

### Neutral
- **Soft Cream** (#FAF8F3): Main page background.
- **Paper** (#ffffff): Panels, tables, menus, dialogs, and inputs.
- **Ink** (#2d2924): Primary copy and values.
- **Muted** (#6d655d): Supporting copy, labels, and captions.
- **Rule** (#e8e1d7): Borders, dividers, and chart guides.
- **Soft Earth** (#eee9df) and **Field Green** (#eaf1e6): Secondary controls and quiet status surfaces.
- **Red** (#8b3028) and **Amber** (#785400): Real danger, overdue, or warning states only.

### Named Rules

**The Operational Color Rule.** Green identifies the farm and successful action; brown and maize support the work; red and amber are reserved for meaningful status.

**The Record-First Rule.** A metric or trend appears only when it can be traced to saved farm records; empty states explain what record would make it useful.

## Typography

**Display / Body / Label Fonts:** Inter, Roboto, Nunito, then Segoe UI and system sans-serif fallbacks. The stack is familiar and human-readable, with firm weight changes and clear numerals for field records.

### Hierarchy
- **Display** (24px, weight 700, 1.2 line-height): Short dashboard and prominent page messages.
- **Title** (22px, weight 700, 1.15 line-height): Page headers and profile titles.
- **Body** (15px, weight 400, 1.45 line-height): Forms, records, and supporting explanations.
- **Label** (13px, weight 600, 1.45 line-height): Table headers, controls, captions, and status terms.

## Layout

The desktop app uses a fixed 236px sidebar and a centered content area capped at 1280px, with 26px horizontal padding. At 900px the sidebar becomes a drawer; at 700px dense tables become labeled rows and report grids collapse; at 600px dashboard metrics use a two-column layout.

The dashboard puts herd and care reminders before tasks, stock, and recent feed use. Panels use a 14px working gap and 16px internal padding. Forms use responsive columns; action controls keep a 44px minimum height for phone use. Feed balances are derived from opening stock and recorded movements, while feed units remain separate in consumption charts.

## Elevation & Depth

Ordinary panels are flat and separated by borders and surface tone. Shadows clarify only menus, toasts, and small selectable family-tree cards; the sticky header has no backdrop blur.

**Shadow Vocabulary:**
- `0 12px 30px #0f2a1c26`: User menu and toast overlays.
- `0 2px 6px #0f2a1c10`: Selectable family-tree cards.
- `0 1px 3px #0f2a1c0d`: Compact mobile record rows.

**The Structural Depth Rule.** If a border or surface tint can group a record, do not add a shadow.

## Shapes

Primary buttons use a 9px radius; inputs use 10px; panels use 12px; dialogs use 18px; status pills use 20px. Thin full borders and soft tinted fills create grouping. Maize outlines indicate keyboard focus or a selected family-tree node; color is not the only status cue.

## Components

### Navigation

The sidebar is the app's signature orientation surface: forest-green, text-forward, and paired with consistent line icons. Its active item uses a pale overlay and border; on phones it becomes an off-canvas drawer with a scrim.

### Buttons

Primary actions use forest green with white text; secondary actions use soft earth with deep-green text; danger actions use a pale red fill. Buttons have clear action names, keyboard focus rings, and a 44px minimum height for field use.

### Panels and Summary Cards

Panels use white surfaces, a 1px rule, 12px corners, and 16px padding. Summary cards remain flat and readable rather than using gradients; figures come from stored records.

### Inputs and Forms

Inputs use white surfaces, a 1px `#cfdcd3` border, 10px corners, and 10px padding. Labels are programmatically associated with fields. Dialog forms focus their first field, contain keyboard focus, close on Escape, and restore focus to the opener.

### Chips and Status Pills

Tags and status pills use compact text and 20px corners. Green denotes active/positive status; maize and amber denote warning or due status; red denotes urgent or overdue status. Status remains textual as well as colored.

### Tables

Tables use pale headers, thin horizontal rules, 13px text, and horizontal overflow on wide screens. On phones, each row becomes a labeled card with its actions retained.

### Feed Stock Card

The feed stock view is the signature operational surface: recorded opening stock plus received and used movements produce the balance; low stock is compared with a user-entered reorder level. Consumption is charted by feed type without combining unlike units. A feed unit is locked after movements exist.

## Do's and Don'ts

### Do:
- **Do** use forest green (#2E7D32), warm brown (#8D6E63), maize (#FBC02D), and soft cream (#FAF8F3) for their established roles.
- **Do** put herd and health checks ahead of secondary farm analytics.
- **Do** keep farm records in compact tables or clearly labeled panels.
- **Do** preserve KES currency context and cattle-specific terminology.
- **Do** keep offline records on-device and make cloud-sync status visible.
- **Do** preserve keyboard focus, labeled controls, and phone-sized actions.

### Don't:
- **Don't** use glossy finance-app decoration, neon gradients, or abstract AI imagery.
- **Don't** use emoji as interface icons; use the shared line-icon treatment.
- **Don't** show invented herd counts, production values, or efficiency claims.
- **Don't** combine feed quantities recorded in different units.
- **Don't** use shadows alone to communicate grouping or status.
- **Don't** replace familiar record-management patterns with purely ornamental interactions.
