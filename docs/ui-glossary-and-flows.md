# UI Glossary, Page Element Map & Business Flows

This guide maps domain terminology used during prototyping directly to the files and UI regions in the codebase, and documents the behavioral rules implemented across the Learner Portal.

---

## Terminology & Page Element Map

| Term | What It Refers To | Primary File(s) & Route |
| --- | --- | --- |
| **Frontmatter page** / **Activity overview** | The landing/info page for an activity before entering the player or live session. Contains the left nav rail, hero banner, funding disclosure, middle accordions, and right-hand Activity Snapshot card. | `src/views/ActivityFrontmatter.vue` (`/activity/:id/info`) |
| **Activity Snapshot** | The sticky right-hand summary card on the Frontmatter page showing activity metadata, credits (live), CTA button (**Start Activity** / **Register**), credit disclosure, and MUID soft-login notice. | Right column (`lg:col-span-4`) in `src/views/ActivityFrontmatter.vue` |
| **PRIME LIVE** / **PRISM LIVE** banner | The light top header strip inside the Activity Snapshot card. Only shown on **live** activities (never on podcasts). Swaps `PRIME LIVE` → `PRISM LIVE` when in PRISM mode. | Top of Activity Snapshot in `src/views/ActivityFrontmatter.vue` |
| **CME** (all CME elements) | All accreditation/credit UI on the Frontmatter page: (1) **CME** link in the left nav rail, (2) **CME/CE** pill in the hero banner & mobile header, (3) **CME/CE Information & Instructions** accordion in the middle column, (4) **Continue Education Credits** breakdown in the live Activity Snapshot, and (5) credit disclosure line under the CTA. | `src/views/ActivityFrontmatter.vue`, `src/composables/useAccreditation.js` |
| **LS avatar / Account menu** | Top-right header account control. Shows **LS** initials + dropdown (**Profile**, **Log out**) **only** when fully signed in. Shows a **Log in** button (which opens the Login/Register modal) when signed out or soft-logged in. | `src/components/layout/UserAvatarMenu.vue` (used in `AppHeader.vue` & `PrismHeader.vue`) |
| **Login / Registration modal** | Popup dialog for **Register** and **Log in** with floating-label `email *` / `password *` inputs, eye toggle, `Forgot password?`, and switching between new user and existing user. | `src/components/auth/RegistrationModal.vue` (also used by `src/views/auth/LoginView.vue`) |
| **Registration survey** | Post-registration survey step shown for **live** activities before the confirmation modal, with a `% Complete` progress bar and selectable blue option cards. | `step === 'survey'` (`isLive: true`) in `src/components/auth/RegistrationModal.vue` |
| **Pre-activity survey** | Survey step shown for **on-demand** activities before entering the activity player (no registration survey or confirmation modal). | `step === 'survey'` (`isOnDemand: true`) in `src/components/auth/RegistrationModal.vue` |
| **Confirmation modal** ("Thank You") | Final step for **live** activity registration showing confirmation email, calendar links (iCal, Gmail, Outlook), and peer sharing (PRIME only; social share hidden in PRISM). | `step === 'confirmation'` in `src/components/auth/RegistrationModal.vue` |
| **Prototype Controls** | Floating bottom-left drawer for stakeholders to toggle Session, Brand Context (PRIME / PRISM), Accreditation (Accredited / Not accredited), and Mock API / Profile states. | `src/components/dev/PrototypeControls.vue` |

---

## Core Business Rules & Flows

### 1. Live vs. On-Demand Registration Flows
- **Live Activities (`isLive: true`):**
  1. **Register / Log in** (skipped if already signed in).
  2. **Registration Survey** (`0%`–`100% Complete` progress bar).
  3. **Registration Confirmed ("Thank You") Modal** with calendar links.
     - **Standard PRIME:** Includes social media sharing (**Email**, **X**, **Facebook**, **LinkedIn**).
     - **PRISM Lite:** Social media sharing is **hidden**; uses PRISM navy (`#0b1f5e`) accents.
- **On-Demand Activities (`isOnDemand: true`):**
  1. **Register / Log in** (skipped if already signed in or MUID soft-logged in).
  2. **Pre-Activity Survey** only (no registration survey and no confirmation modal).
  3. Immediately enters the activity player upon completion.

### 2. Accredited vs. Not Accredited (`useAccreditation`)
- Controlled globally via the **Accreditation** radio toggle in `PrototypeControls.vue`.
- When set to **Not accredited**, all 5 CME/CE elements on the Frontmatter page are hidden, the remaining middle accordions renumber cleanly (`01`–`04`), and CE credit amounts are omitted from the on-demand registration modal summary.

### 3. Authentication & MUID Soft Login
- **Full Sign-In:** Displays the top-right **LS** avatar with **Profile** and **Log out**.
- **Signed Out:** Displays a **Log in** button in the top-right header (no **LS** credentials avatar) that opens the Login/Register popup modal.
- **MUID Soft Login (`?muid=...`):**
  - Only activates at the **Frontmatter** (`activity-frontmatter`) level—never on the Home page.
  - Displays an obfuscated email disclaimer under the Activity Snapshot CTA (`"Continuing via email link as l***z@primeinc.org."`) with a **"Not you? Sign in with another account"** action that clears the soft login and opens the Login modal.

### 4. One-Time Missing Profile Details & Supporter Preview Link
- **Missing Profile Details (`profession`, `specialty`, `setting`):**
  - Controlled by the **Prompt missing profile in survey** setting in `PrototypeControls.vue` (`mockApiSettings.enforceProfileInSurvey`).
  - If any of the 3 fields is missing on the learner's profile, a special **One-Time Profile Update** section appears as the first item of the survey.
  - Submitting permanently updates the learner's profile (`saveProfileDetailsSync` in `src/services/profileApi.js`) so they are never asked again.
  - `N/A` is included as a valid **Specialty** option (`src/data/profileOptions.js`).
- **Supporter Preview Link (`?supporter_preview=1`):**
  - Organic visitors have **no way to bypass** pre- or post-activity surveys (even if they select `Industry` as their setting).
  - Instead, grant supporters receive a unique link parameter (`?supporter_preview=1`, managed by `src/composables/useSupporterPreview.js`). Entering via that link activates **Supporter Preview Mode**, bypassing surveys so outcomes data is not impacted and displaying a clear notice that the preview is not eligible for CME/CE credit when the activity is accredited.
