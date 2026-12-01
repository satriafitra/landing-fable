# DESIGN.md: GRIDLAB Visual Direction

## Brand Identity
- **Name:** GRIDLAB
- **Domain:** Toko Perlengkapan Desk Setup & Gadget Minimalis
- **Personality:** Industrial, presisi, faktual, tidak berisik. Setiap produk ditampilkan seperti lembar spesifikasi arsitektur yang dipadukan dengan fotografi studio nyata.
- **Dial:** ENERGY 2 / RHYTHM 3 / MOTION 1

## Color System (Strict Palette)
- **Canvas Primary:** `#FFFFFF`
- **Surface Secondary:** `#F4F5F7`
- **Hairline Divider:** `#E5E7EB` (strictly for structural borders, not text or active control outlines)
- **Text Secondary / Control Border:** `#525866` (7.13:1 on `#FFFFFF`, 6.53:1 on `#F4F5F7`)
- **Ink Primary / Dark Accent Surface:** `#0F1115` (18.90:1 on `#FFFFFF`)
- **Action Accent:** `#2563EB` (5.17:1 white text contrast, 3.66:1 UI contrast on `#0F1115`, reserved for primary actions and active indicators)

## Typography
- **Display & UI Sans:** `Plus Jakarta Sans` (clean geometric neo-grotesque suited for Indonesian copy and sharp display hierarchy, avoiding AI defaults).
- **Technical Spec & Pricing Mono:** `IBM Plex Mono` (`font-variant-numeric: tabular-nums` for prices, dimensions, tolerances, and serial markers).

## Geometry & Elevation
- **Radius:** `4px` for interactive buttons, inputs, and product frames; `2px` for spec tags; `0px` for structural section dividers. Never uniform pill shapes.
- **Shadows:** Flat ground plane by default. Elevation shadow reserved strictly for floating overlays (Search dialog, Quick-View modal, Cart drawer).
- **Glassmorphism & Glow:** None (0% blur, 0% glow). Solid surfaces ensure crisp legibility.

## Identity Motif
- Precision spec-sheet callouts (`01 / ...`, monospaced dimension bars, tabular Rupiah pricing) framed by crisp 1px `#E5E7EB` structural grid hairlines.
