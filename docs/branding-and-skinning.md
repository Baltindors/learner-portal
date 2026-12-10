# Branding & PRISM Skinning

This prototype demonstrates how a single codebase supports **two distinct brand experiences**—**Standard PRIME** and **PRISM Lite**—controlled by a simple context toggle.

## How Production Will Work (Context Only)

In production, **Admin 2 (LMS)** passes a brand/project flag (such as `legal_domain_footer`) or routes traffic via a brand-specific hostname. Admin 2 is outside the scope of this repository, but the prototype mirrors its contract so developers can see how the UI adapts.

## How the Prototype Simulates It

Brand state is managed centrally in `src/composables/usePrismContext.js`:

- **`isPrism`** (`ComputedRef<boolean>`): `true` when running in PRISM Lite mode, `false` for Standard PRIME.
- **`setPrismContext(enabled)`**: Persists the toggle in `sessionStorage` (`prismContext`).
- **Hostname Detection:** Automatically enables PRISM mode when served from `healthcareimprovement.care` (`isPrismHost`).
- **Route & Query Sync (`syncPrismFromRoute`):**
  - `?context=prism` switches to PRISM Lite.
  - `?context=prime` switches to Standard PRIME.
  - Entering directly on an activity whose mock Admin 2 flags in `src/data/projectFlags.js` include `legal_domain_footer: true` (e.g., activity `9990`) automatically activates PRISM mode.

## Where Brand Differences Apply

- **Global Shell (`src/App.vue`):**
  - Renders `PrismHeader` and `PrismFooter` when `isPrism` is `true`; otherwise renders `AppHeader` and `AppFooter`.
  - Hides the PRIME global search panel when `isPrism` is `true`.
- **Auth Redirects (`src/router/index.js`):**
  - Preserves `context=prism` on login redirects when `isPrism` is active.
- **View-Level Adaptations:**
  - Any view or component that needs brand-specific styling, copy, or layout should read `const { isPrism } = usePrismContext()`.

## Testing Brand Variations Live

Open the floating **Prototype** button in the bottom-left corner (`src/components/dev/PrototypeControls.vue`) to:

1. Toggle between **Standard PRIME** and **PRISM Lite** in real time.
2. Launch a PRISM-flagged activity in a new tab to test deep-link brand activation.
3. Combine brand context with different session states (`Signed out`, `MUID soft login`, `Full sign-in`).
