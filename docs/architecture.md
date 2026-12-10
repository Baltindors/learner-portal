# Architecture & Directory Guide

## Tech Stack

- **Framework:** Vue 3 (Composition API with `<script setup>`)
- **Build Tool:** Vite (`vite.config.js` with `@/` alias pointing to `src/`)
- **Routing:** Vue Router 5 (`createWebHistory` with GitHub Pages SPA deep-link restoration via `public/404.html` and `index.html`)
- **Styling:** Tailwind CSS (loaded via CDN in `index.html`) + Google Fonts (`IBM Plex Sans`, `Roboto Flex`, `Inter`)
- **Formatting:** Prettier (`.prettierrc.json`: single quotes, no semicolons, 100-char print width)

## Directory Structure

```text
src/
├── App.vue                    # Root shell: swaps PRIME/PRISM header & footer, search drawer, PrototypeControls
├── main.js                    # Vue app bootstrap
├── router/
│   ├── index.js               # Main routes, PRISM context sync, MUID soft-login & auth guards
│   └── profileRoutes.js       # Learner profile & auth routes
├── views/                     # Page-level route components
│   ├── HomeView.vue           # Dashboard with FeaturedHero and ActivityRails
│   ├── SearchView.vue         # Search results grid
│   ├── ActivityFrontmatter.vue# Activity overview / info page (/activity/:id/info)
│   ├── ActivityView.vue       # Full interactive player (/activity/:id)
│   ├── CenterView.vue         # Therapeutic area center (/center/:name)
│   ├── YourCenterView.vue     # Personalized center (/your-center)
│   ├── auth/LoginView.vue     # Mock sign-in view
│   └── profile/LearnerProfileView.vue
├── components/
│   ├── layout/                # AppHeader, PrismHeader, PrismFooter
│   ├── ui/                    # Reusable UI (ActivityCard, ActivityRail, FilterBar, FeaturedHero, modals, toasts)
│   ├── player/                # PlayerSidebar, PlayerCenter, PlayerRightPanel, AIChatPanel
│   ├── profile/               # Schema-driven profile form, cards, skeleton, expansion panels
│   └── dev/PrototypeControls.vue # Floating demo toolbar for session, brand, and mock API toggles
├── composables/               # Lightweight module-scoped global state (no Pinia/Vuex)
│   ├── useActivities.js       # Activities list, filters, search panel, and player state
│   ├── useAuth.js             # Mock session state (none | muid | full)
│   ├── usePrismContext.js     # Brand skinning state (Standard PRIME vs. PRISM Lite)
│   └── useLearnerProfile.js   # Profile state & save/validation lifecycle
├── data/                      # Local mock datasets (activities, projectFlags, profileOptions)
├── services/                  # Mock async APIs (profileApi.js with simulated latency/failure)
├── config/                    # Declarative schemas (profileSchema.js)
└── utils/                     # Pure helpers (profileValidation.js, safeRedirect.js)
```

## State Management Pattern

Instead of Pinia or Vuex, shared prototype state lives in **module-scoped refs** inside `src/composables/`. Any component importing a composable shares the same reactive state.

## Routing & Deployment

- `vite.config.js` sets `base: '/learner-portal/'` for GitHub Pages deployment (`npm run deploy`).
- `public/404.html` and the inline script in `index.html` restore SPA deep links on GitHub Pages before Vue Router boots.
