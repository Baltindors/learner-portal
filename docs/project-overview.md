# Project Overview & Scope

## Purpose

The **Learner Portal** project is an interactive, high-fidelity UI prototyping tool designed to:

1. **Align Stakeholders:** Showcase the intended look, feel, layout, and user journeys of the redesigned Learner Portal before or alongside production engineering.
2. **Guide Developers:** Serve as a living reference for component structure, responsive layouts, interaction patterns, navigation flows, and dual-brand skinning behavior.
3. **Explore Variations:** Allow rapid iteration and side-by-side demonstration of UI variations, authentication states, and branding modes without waiting on backend or LMS changes.

## Dual-Brand Vision (PRIME & PRISM)

A core goal of this prototype is demonstrating the **PRISM branding and skinning** effort. The same website codebase must support **two distinct brands**:

- **Standard PRIME** (default Learner Portal experience)
- **PRISM Lite** (alternate brand skin with dedicated header, footer, and tailored chrome)

In production, the active brand is determined by a simple variable/flag passed from **Admin 2 (LMS)** (for example, project-level flags such as `legal_domain_footer` or domain routing). In this prototype, that toggle is simulated via `usePrismContext`, URL query parameters (`?context=prism` / `?context=prime`), mock project flags (`src/data/projectFlags.js`), and the floating **Prototype Controls** drawer.

## In Scope vs. Out of Scope

| In Scope (This Prototype) | Out of Scope (Production / LMS) |
| --- | --- |
| Visual design, typography, spacing, and responsive layouts | Admin 2 (LMS) backend, database, and configuration UI |
| Navigation flows, routing, and multi-step user journeys | Real API integrations, authentication servers, or Passport SSO |
| Dual-brand (PRIME / PRISM) skinning and layout variations | Production data pipelines, real learner records, or CME credit tracking |
| Realistic mock data, loading skeletons, and simulated error states | Production analytics, security hardening, or deployment infrastructure |
| Interactive controls for stakeholder demos (`PrototypeControls.vue`) | Automated backend testing or LMS integration contracts |
