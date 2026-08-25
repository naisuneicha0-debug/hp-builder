# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A browser-based tool for building a single static HTML page ("ホームページ") without code: pick one of six visual templates, drop in images and text on a canvas, then export a self-contained `page.html`. There is no backend — everything (image handling, HTML generation, download) happens client-side.

## Commands

```bash
npm install      # install deps
npm run dev       # start Vite dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
npm run lint       # oxlint (see .oxlintrc.json — react/rules-of-hooks and react/only-export-components are enforced)
```

There is no test suite configured.

## Tech stack

- Vite 8 + React 19, plain JSX (no TypeScript, no router, no state library — just `useState`/`useRef`/`useEffect`)
- Tailwind CSS v4 via the `@tailwindcss/vite` plugin (no `tailwind.config.js` — v4 auto-detects content from the project)
- `lucide-react` for icons
- oxlint for linting

## Architecture

Almost the entire application lives in **`src/TemplateBuilder.jsx`** (~1300 lines, default export mounted by `src/App.jsx`). It is intentionally a single file; when making changes, look there first before assuming logic is split elsewhere.

### Data-driven templates

`TEMPLATES` is an array of 6 template definitions (`hero`, `profile`, `gallery`, `notice`, `apple`, `lens`). Each template defines:

- `bg` / `accent` / `text` colors and an `effect` (scroll-reveal animation style — see `REVEAL_VARIANTS`/`REVEAL_TIMING`/`revealCss()`)
- `sections`: an ordered list of layout blocks for **desktop** (canvas width `CW = 700`)
- `mobileSections`: the same, independently laid out for **mobile** (canvas width `MW = 375`)

Each section has `required: boolean` and a list of absolutely-positioned `slots` (`{ id, type, x, y, w, h, ... }`) where `type` is `image`, `lens` (the cursor-color-reveal image), `text`, or `link`. Section `height` is used for vertical stacking, not measured from content.

**When adding or editing a template, both `sections` and `mobileSections` must be updated together** — they are independent layouts, not derived from one another.

### One layout model, four renderers

The same slot data is rendered in four different places, and they must be kept in sync by hand since none of them share code:

1. `StaticSlotPreview` — static (non-interactive) thumbnail used on the template-picker gallery card (`TemplateCard`)
2. `ImageSlot` / `TextSlot` / `LinkSlot` — the live editable canvas in the "edit" view
3. `ScrollPreview` (+ `LensLayer`) — the in-app scrollable preview modal, using `IntersectionObserver` to trigger reveal animations
4. `renderSlotsHtml` / `buildHtml` — generates the final exported HTML as a **string** (inline `style=""` attributes, a vanilla-JS reveal-animation script, a resize/scale script, and a lens cursor-tracking script), independent of React entirely

Renderer 4 is a from-scratch reimplementation of the visual behavior in renderers 2/3 using plain HTML/CSS/JS (since the export must run with no framework and no build step). Any visual change to how a slot renders generally needs to be made in both the React path and `renderSlotsHtml`.

### Section visibility ("grows/shrinks with content")

`flattenSections(sections, getSlotValue, onlyActive, gap)` stacks a template's sections top-to-bottom into a flat list of slots with resolved `y` offsets. When `onlyActive` is true, optional (`required: false`) sections with no filled-in content (`sectionHasContent`) are dropped entirely — so the exported page's length reflects only what the user actually filled in. The live edit canvas always shows all sections (`onlyActive: false`); the exported HTML and the scroll preview only show active ones (`onlyActive: true`).

### State shape

All user input lives in one flat `values` object in `TemplateBuilder`, keyed by `` `${templateId}:${slotId}` ``, so switching templates doesn't lose previously entered data for other templates. Value shape depends on slot type: `image`/`lens` → `{ dataUrl, name?, href? }` (images are read via `FileReader` into base64 data URLs — never uploaded anywhere), `link` → `{ label, href }`, `text` → a plain string.

### Responsive strategy in exported HTML

The exported page ships **two full fixed-width stages** (`#wrap-desktop` at 700px, `#wrap-mobile` at 375px), toggled by a `@media (max-width: 639px)` rule, and each is scaled to fit the actual viewport via a small inline `transform: scale()` script rather than fluid/responsive CSS. This preserves exact template pixel layouts at any screen size instead of reflowing.

## Working notes

- `SAMPLE_DATA` provides per-template placeholder content (including `picsum.photos` image URLs) inserted by the "サンプルを挿入" button — useful for quickly previewing a template fully filled in.
- UI copy is in Japanese; keep new user-facing strings consistent with that.
