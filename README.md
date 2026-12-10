# Learner Portal — UI Prototype (PRIME & PRISM)

A high-fidelity Vue 3 UI/UX prototyping tool built to align stakeholders and developers on the look, feel, navigation, and interactive workflows of the new **Learner Portal**—including the **PRISM** branding and skinning initiative.

> **Scope Note:** This repository is a **UI/UX prototype only**. In production, all activity content, learner records, authentication, and brand configuration are driven by **Admin 2 (LMS)**, which is outside the scope of this project. All data and API calls here are mocked locally to demonstrate realistic end-to-end flows.

## Documentation

- [Project Overview & Scope](docs/project-overview.md) — Goals, stakeholder/developer intent, and in-scope vs. out-of-scope boundaries.
- [Architecture & Directory Guide](docs/architecture.md) — Tech stack, folder structure, composable state management, and routing.
- [Branding & PRISM Skinning](docs/branding-and-skinning.md) — How the dual-brand (Standard PRIME vs. PRISM Lite) toggle and prototype controls work.
- [UI Glossary, Page Element Map & Business Flows](docs/ui-glossary-and-flows.md) — Maps domain terms (frontmatter, activity snapshot, CME, MUID soft login, surveys) to files and documents all prototype rules.

## Key Capabilities Demonstrated

- **Dual-Brand Skinning (PRIME vs. PRISM Lite):** Switch between two distinct brand experiences within the same application via a single context flag (mirroring the Admin 2 LMS variable toggle).
- **Portal Navigation & Discovery:** Home dashboard with featured hero, dynamic therapeutic-area activity rails, global search/filter panel, and personalized center views (`/your-center`, `/center/:name`).
- **Activity & Player Workflows:** Activity frontmatter (`/activity/:id/info`) and full interactive media player (`/activity/:id`) with sidebar, transcript/AI chat, and right panel.
- **Auth & Learner Profile Flows:** Signed-out, MUID soft-login (email link), and full Passport sign-in states, plus a schema-driven learner profile editor with validation and mock API failure simulation.
- **Prototype Controls Drawer:** Floating bottom-left control panel (`src/components/dev/PrototypeControls.vue`) allowing stakeholders to toggle session state, brand context, and mock API behavior live.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local dev server:
   ```bash
   npm run dev
   ```
3. Build for production or deploy to GitHub Pages:
   ```bash
   npm run build
   npm run deploy
   ```
4. Format source files:
   ```bash
   npm run format
   ```
