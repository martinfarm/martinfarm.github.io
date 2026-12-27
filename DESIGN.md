# Design System: My Farm

---
name: My Farm
description: A professional cattle-farm operations dashboard for records, reports, and field management
colors:
  farm-green: "#0f5f3b"
  farm-green-deep: "#0c5a36"
  farm-green-bright: "#1b7a4b"
  farm-mint: "#dcebe2"
  paper: "#ffffff"
  canvas: "#f2f7f3"
  ink: "#1b2a22"
  muted: "#68786f"
  line: "#e3ebe6"
  red: "#b33b35"
  amber: "#9a6812"
typography:
  body:
    fontFamily: "\"Segoe UI\", system-ui, -apple-system, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  title:
    fontFamily: "\"Segoe UI\", system-ui, -apple-system, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.15
  display:
    fontFamily: "\"Segoe UI\", system-ui, -apple-system, Arial, sans-serif"
    fontSize: "27px"
    fontWeight: 700
    lineHeight: 1.2
  label:
    fontFamily: "\"Segoe UI\", system-ui, -apple-system, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.45
rounded:
  sm: "10px"
  md: "16px"
  pill: "30px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "26px"
components:
  button-primary:
    backgroundColor: "{colors.farm-green-bright}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  button-secondary:
    backgroundColor: "#e6f0ea"
    textColor: "{colors.farm-green}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "16px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px"
---

## Overview

**Creative North Star: "The Working Farm Ledger"**

My Farm presents the business of running a cattle farm as a practical, trustworthy operations record. The visual language is professional and field-oriented: clear green navigation, calm pale surfaces, compact data, and direct controls. Information density should feel useful rather than decorative, and every screen should support a quick record check or a complete management task.

The system rejects glossy finance-app ornament, playful farm illustration, and childish character cues. It favors the familiar conventions of a well-run office ledger adapted for a phone or laptop in the field.

**Key Characteristics:**
- Green establishes identity and navigation hierarchy.
- Pale, neutral backgrounds keep dense operational information readable.
- Rounded panels and controls create approachability without reducing professionalism.
- Status, alerts, and financial data use compact color-coded labels.

## Colors

The palette is built around farm green and a neutral, low-chroma canvas. Tinted surfaces organize information while the white panels preserve records and tables.

### Primary
- **Farm Green** (#0f5f3b): Primary brand color, sidebar foundation, selected navigation, and secondary emphasis.
- **Farm Green Bright** (#1b7a4b): Interactive green, active states, and positive data.
- **Deep Farm Green** (#0c5a36): Deep sidebar and treatment endpoint.

### Neutral
- **Canvas** (#f2f7f3): Main application background.
- **Paper** (#ffffff): Cards, panels, tables, inputs, menus, and dialogs.
- **Ink** (#1b2a22): Primary copy and values.
- **Muted Green Gray** (#68786f): Supporting text and captions.
- **Rule** (#e3ebe6): Borders, dividers, and chart guides.

### Named Rules

**The Operational Color Rule.** Green communicates brand, positive status, and active controls; muted green grays are reserved for supporting copy. Red and amber are alert colors, not decorative accents.

## Typography

**Body / Title / Display Fonts:** Segoe UI, followed by system UI, Apple system fonts, and Arial fallbacks.

The interface uses a familiar sans serif with firm weight changes, strong numeric legibility, and compact line spacing. It avoids expressive display faces and technical monospace styling.

### Hierarchy
- **Display** (27px, weight 700, 1.2 line-height): Dashboard and major page messages.
- **Title** (22px, weight 700, 1.15 line-height): Page headers and prominent headings.
- **Body** (15px, weight 400, 1.45 line-height): Default operational copy.
- **Label** (13px, weight 600, 1.45 line-height): Captions, table headings, controls, and status terms.

## Layout

The app uses a fixed 236px desktop sidebar and a full-width content area. Main content is centered with a 1280px maximum width and 26px horizontal padding on desktop. The sidebar becomes a slide-out drawer below 900px.

Cards and data groups use responsive auto-fit grids. Tables remain the primary dense record surface on wide screens and become labeled rows below 700px. Reports are split into responsive grids, and two-column layouts collapse to one column on narrow screens.

Spacing is rhythmically compact: 10-12px gaps between adjacent controls, 14-16px gaps between panels, and 22-26px outer page padding.

## Elevation & Depth

The incumbent system is flat or lightly tonal rather than heavily shadowed. Panels are separated from the canvas primarily by borders and slight surface color differences. The top bar uses a translucent background and subtle backdrop blur.

**Shadow Vocabulary:**
- `0 12px 30px #0f2a1c26`: Elevated menus and overlays.
- `0 2px 6px #0f2a1c10`: Small family-tree cards.
- `0 1px 3px #0f2a1c0d`: Mobile table cards.

Depth should remain structural: shadows may clarify an overlay or elevated record, not dramatize an ordinary panel.

## Shapes

Controls use gently rounded 10px corners. Panels and dialogs use 16px corners. Circular treatments are reserved for icons, avatars, and compact status geometry. User menus and tags use pill shapes.

Borders are thin and muted (`#e3ebe6`). Full borders and tinted surfaces are preferred over one-sided accent bars or decorative outlines.

## Components

### Navigation

The left sidebar is the app's signature navigation surface. It is a green, fixed rail with a strong centered brand block, text-forward icon buttons, and a clear pale-tint active state. On mobile it becomes an off-canvas menu with a scrim.

### Buttons

Primary actions use bright farm green with white 600-weight text and 10px radius. Secondary actions use a pale green fill and green text. Danger actions use a pale red fill with red text. Row actions are compact, low-emphasis buttons.

### Cards and Panels

Cards and panels use white surfaces, 1px muted-green borders, 16px radius, and 16px padding. Summary cards may use soft tint gradients, but ordinary record containers remain flat. Nested cards should be avoided.

### Inputs

Inputs use white backgrounds, 1px `#cfdcd3` borders, 10px radius, 10px padding, and 15px inherited text. Selects follow the same anatomy and should remain native-feeling.

### Chips and Status Pills

Tags and status pills use 20px pill radii and compact 12px bold text. Green denotes success or active status, amber denotes warning or monitoring, and red denotes danger or overdue state.

### Tables

Tables use pale green-gray headers, thin horizontal rules, 11-12px cell padding, 13px text, and clear horizontal overflow when needed. On phones, each table row becomes a labeled card.

### Dialogs

Dialogs use white surfaces, 18px corners, 20px padding, a protected overlay, and a scrollable max-height of 90vh. Dialog headers keep title and close/actions in one tight row.

## Do's and Don'ts

### Do:
- **Do** use green as the identity, navigation, positive-state, and interactive foundation.
- **Do** keep farm records in compact tables or clearly labeled panels.
- **Do** use calm tint gradients for summary states, but reserve white panels for detailed records.
- **Do** preserve KES currency context and cattle-specific terminology.
- **Do** keep action labels direct and recovery-oriented.
- **Do** preserve keyboard focus and labeled controls in responsive layouts.

### Don't:
- **Don't** use glossy finance-app decoration or playful or childish farm illustration.
- **Don't** introduce expressive display typography or generic technical monospace styling.
- **Don't** use a single accent bar to decorate a rounded card.
- **Don't** rely on shadow alone to communicate grouping.
- **Don't** use decorative gradients as a substitute for clear hierarchy.
- **Don't** replace familiar record-management patterns with purely ornamental interactions.
