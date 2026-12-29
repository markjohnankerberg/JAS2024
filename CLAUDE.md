# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A HubSpot CMS theme ("The John Ankerberg Show 2024", ATRI) built from the HubSpot CMS Boilerplate. Templates and modules are HubL (Jinja-like) + HTML, plain CSS, and vanilla JS/jQuery. `README.md` has the full directory map, external-service list, and `ATRICart` API — read it before larger changes.

## Commands

There is no build, lint, or test tooling. Files are uploaded as-is with the HubSpot CLI (`hubspot.config.yml` holds credentials and must not be committed):

```bash
hs upload . JAS2024     # one-time push
hs watch . JAS2024      # upload on save
hs fetch JAS2024 .      # pull the portal's current theme
```

**Uploads go straight to the live portal.** Don't run `hs upload`/`hs watch` unless asked; verify changes on `templates/dev-test.html`, `templates/qa-test.html`, or a draft page first. `.hsignore` excludes `docs/`, `.github/`, and `README.md` from uploads.

## Architecture

- **Page rendering:** Almost every template does `{% extends "./layouts/base.html" %}` (the audio bible template uses `base-audio-bible.html`). `base.html` loads jQuery, Splide, fonts, `css/main.css` → optional `template_css` → `css/theme-overrides.css`, renders the global `partials/header-v2.html` and `partials/footer.html`, and on every page includes the `x-mass-cart-drawer` module plus `js/main.js` and `js/cart.js`.
- **Exception:** `templates/christmas-2026.html` is a standalone full HTML document (no `extends`). It defines its own `:root` color tokens inline, places `x-mass-*` modules by hard-coded `{% module %}` calls, and loads `cart.js` itself. Changes to `base.html` do not reach it, and vice versa.
- **CSS:** `css/main.css` is a HubL file that `{% include %}`s the ITCSS partials (generic → variables → objects → elements → components → utilities). `theme-overrides.css` maps the theme settings in root `fields.json` onto CSS. Module-specific styles belong in each module's `module.css`.
- **Modules:** each `modules/<name>.module/` folder has `module.html`, `module.css`, `module.js`, `fields.json` (editor-facing options — put configurable values here, not hard-coded in HTML), and `meta.json` (includes a portal-assigned `module_id`; don't invent or change it). Templates reference modules by path without the `.module` suffix.
- **Cart:** `js/cart.js` exposes `window.ATRICart` (state in `localStorage` key `atri_cart_v1`) and fires `atri:cart` events on `window`. Header badges, the cart drawer, product sections, the audio-bible banner, and the pop-up form modules all communicate only through this API/event — don't keep separate cart state in a module.
- **Donations:** donation modules talk to an external Heroku backend (Stripe publishable key at `GET /`, PaymentIntent at `POST /create-payment-intent`). HubSpot form fields are routed to checkout steps via `step = N` in each field's help text. See `modules/README.md`.

## Conventions

- New templates need the annotation comment at the top (`templateType`, `label`, `isAvailableForNewContent`, `screenshotPath`) or they won't appear in the page editor.
- Module folders ending in `v1-backup`, `DEV`, or a person's name (e.g. `button Mark`, `search_input mark-d`) are experiments/working copies, not production. Current header is `HeaderV2` (via `partials/header-v2.html`).
- Don't use `header` / `footer` as class names inside modules: the theme fixes every `header.header` to the top of the viewport (`css/components/_header.css`) and styles `.footer` globally (`css/components/_footer.css`).
- `docs/TODO.md` holds the current prioritized website work orders (Christmas campaign, homepage, Audio Bible, checkout).
