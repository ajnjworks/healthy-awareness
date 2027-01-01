# Healthy Awareness — Android & iOS Mobile App Plan

> **Baseline Today:** [src/app/manifest.ts](../src/app/manifest.ts) already defines a standalone Web App Manifest (`display: 'standalone'`, `theme_color: '#16a34a'`), while full icon sets and a Service Worker have not been added yet.

---

## Rollout Strategy (3 Phases)

| Phase | Target Platforms | Approach | Store Fee / Requirement | Goal |
| :---: | :--- | :--- | :--- | :--- |
| **Phase 1** | Android + iOS (Browser Install) | **Full PWA Upgrade** | Free (no store review) | Immediate "Add to Home Screen" app experience |
| **Phase 2** | Android (Google Play) | **TWA (Bubblewrap)** *(or Capacitor)* | \$25 one-time Google Play fee | Fast Play Store launch sharing 100% web updates |
| **Phase 3** | iOS + Android (Both Stores) | **Capacitor** or **React Native (Expo)** | Apple \$99/year + cloud macOS build (EAS / CI) | Pass Apple Guideline 4.2 with true native features |

---

## Phase 1 — Upgrade Website to Full PWA *(Immediate)*

- [ ] Generate and add proper PNG app icons (`192×192`, `512×512`, maskable icon, and `180×180` Apple touch icon) and wire them into [src/app/manifest.ts](../src/app/manifest.ts) & `<head>`.
- [ ] Add a lightweight Service Worker for app shell caching and clean offline fallback.
- [ ] Test "Install App" on Chrome (Android) and "Add to Home Screen" on Safari (iOS).

---

## Phase 2 — Android Google Play Store Launch

Choose between two paths based on monetization and notification needs:

- **Option A — Trusted Web Activity (Bubblewrap TWA) *(Fastest)***
  - [ ] Verify Digital Asset Links (`/.well-known/assetlinks.json`) on `https://healthyfoodawareness.com`.
  - [ ] Wrap with Google Bubblewrap to produce a lightweight `< 5 MB` `.aab` bundle.
  - [ ] Every website food, recipe, bug fix, and new language updates inside the app automatically without Play Store re-uploads.
- **Option B — Capacitor (`@capacitor/android`) *(If AdMob / Daily Push Reminders Needed)***
  - [ ] Wrap Next.js UI with native Android plugins for **AdMob**, scheduled **Daily Healthy Tip** notifications, and native Share Sheet.
  - [ ] Keep `.webp` food/recipe images loading remotely with local caching so the `.aab` stays well under Play Store bundle limits (never bundle the ~2 GB static `out/` image archive).

---

## Phase 3 — iOS App Store + Unified Mobile Experience

> **Why iOS differs from Android:** Apple does not support TWA, and **App Store Guideline 4.2 (Minimum Functionality)** rejects plain web wrappers. An iOS App Store release needs real native/offline value beyond Safari.

- **Prerequisite:** Backend API / database architecture (see [MULTILINGUAL_SCALE_ARCHITECTURE.md](./MULTILINGUAL_SCALE_ARCHITECTURE.md)) makes offline sync and native mobile apps clean across all languages.
- **App-Native Features to Include (for Apple Review & Retention):**
  - [ ] **Offline Bookmarks / Favorite Foods & Recipes** stored on-device.
  - [ ] **Daily Healthy Tip Local Notifications** (opt-in reminder).
  - [ ] **Native Bottom Tab Navigation & Native Share Sheet** for Status Cards and recipes.
  - [ ] **Cached Top Foods / Compare Tool** available without an active internet connection.
- **Windows Build Workflow:**
  - Develop in **Capacitor** or **React Native (Expo)** on Windows.
  - Build and sign the `.ipa` on cloud macOS runners (**Expo EAS Build**, **Codemagic**, or GitHub Actions `macos-latest`) — no local Mac required.

---

## Store Compliance Checklist (Google Play & Apple App Store)

- [ ] **Health & Medical Disclaimer:** Prominently link `/disclaimer/` and clarify inside store descriptions that all nutrition/health content is educational, not medical advice.
- [ ] **Privacy Policy & Support:** Link `https://healthyfoodawareness.com/privacy-policy/` and set support contact to `contact@healthyfoodawareness.com`.
- [ ] **Multilingual Store Listings:** Localize screenshots and descriptions for active languages (`en`, `es`, `hi`, `ta`, and future locales).
- [ ] **Asset Optimization:** Stream/cache food & recipe `.webp` images dynamically rather than bundling hundreds of MBs inside installer binaries.
