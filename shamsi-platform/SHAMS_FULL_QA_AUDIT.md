# SHAMS Application — Full QA Audit & Testing

**Project:** شَمْسِي — Solar App & VR Training Platform (`shamsi-platform`)
**Audit date:** 2026-12-16 (Asia/Hebron, GMT+2)
**Method:** Live inspection with Playwright MCP against the running dev server, plus static review of routes, config, auth, and rules. No source was modified. No real user data was deleted or mutated.
**Tester:** AI QA Engineer (independent pass)

> All URLs verified in a real browser unless noted. "Confirmed" = reproduced in-browser. "Suspected" = inferred from code, not exercised (explained where it couldn't be tested).

---

## 1. Executive Summary

The application **starts and serves its public-facing pages reliably**: the homepage, About page, and login form all load with no console errors and no failed network requests, and the responsive mobile layout works. Authentication against Firebase works end-to-end (login, session-cookie creation, protected-route redirect, logout).

However, the **core admin dashboard is non-functional as shipped**, and this is the main blocker:

- The admin login succeeds and a session cookie is created, but every admin API returns **403 Forbidden**, and the dashboard code loops the user back to `/login` on 403 — so **no user can actually reach a working dashboard through the UI**.
- Root cause (confirmed in code): the role check reads a **Firestore** user document whose `role` is always written as `"user"` by the session-creation route. **No code path exists to grant the `admin` role**, so `requireAdmin()` always fails for the login accounts.
- Separately, the dashboard's data layer is **MySQL via Prisma**, and **`DATABASE_URL` is not configured** (no MySQL is running locally), so even if the admin role existed, the CRUD calls would 500.

On top of the broken admin layer, **several advertised features are not reachable**: the solar load calculator, the 3D/VR lab, and the marketplace all have code or docs but **no rendered page/route**. The README describes routes that do not exist in the source.

**Overall health: 38 / 100** (see §14). The public shell is solid; the application's main value (admin management + calculator + VR) is not yet working.

---

## 2. Application Startup Status

| Check | Result |
|---|---|
| Dev server running on `:3000` before audit | ✅ Yes (was already running; HTTP 200) |
| `http://localhost:3000` loads | ✅ 200, title "شَمْسِي — Solar App & VR Training Platform" |
| Console errors on initial load | ✅ None |
| Failed network requests on load | ✅ None |
| Startup problems requiring intervention | ✅ None — started/verified as-is |

The server needed no changes to come up. It is the Next.js 14 dev server (`next dev`).

---

## 3. Technologies & Architecture Discovered

| Layer | Tech (from `package.json` / config) |
|---|---|
| Framework | Next.js 14 (App Router) + React 18 |
| Styling | Tailwind CSS (custom `solar-*` palette), RTL Arabic UI |
| 3D / VR | `three` 0.160, `@react-three/fiber`, `@react-three/drei` |
| Auth (client) | Firebase Auth (web SDK), email/password |
| Auth (server) | `firebase-admin` — session cookies, Firestore |
| NoSQL | Cloud Firestore (`users`, `technicians`, …) via admin SDK |
| SQL | **Prisma 7 + `@prisma/adapter-mariadb`** → MySQL/MariaDB |
| Validation | `zod` on API route inputs |
| Config files | `next.config.js`, `tailwind.config.ts`, `prisma.config.ts` (+ a duplicate `prisma7.config.ts`) |

**Architecture note — two stores:** Auth/roles live in **Firestore**, while the admin dashboard's business data (users, devices, quotes, VR sessions) lives in **MySQL/Prisma**. These are *not* reconciled. The Firestore `users` collection is the source of truth for the role check; the MySQL `users` table is what the dashboard lists. A user can exist in one store and not the other.

---

## 4. Pages & Features Tested

| Route | Exists? | Result |
|---|---|---|
| `/` (home) | ✅ | Renders, no errors |
| `/about` | ✅ | Renders, back-link works |
| `/login` | ✅ | Form works, validation, Firebase auth |
| `/dashboard` | ✅ | **Redirects to `/login` when unauthenticated; 403-loop when logged in (see §6 B-01)** |
| `/register` | ❌ 404 | Route not implemented (referenced by middleware) |
| `/calculator` | ❌ 404 | No page; component exists but is not rendered |
| `/vr-lab` (or VR page) | ❌ 404 | No page; `VRScene` not rendered |
| `/marketplace` | ❌ 404 | No page; backend models only |
| `/api/admin/users` | ✅ | 401 unauthenticated (correct) |
| `/api/admin/devices` | ✅ | 401 unauthenticated (correct) |
| `/api/admin/summary` | ✅ | 401 unauthenticated (correct) |
| `/api/auth/sessionCookie` | ✅ | 200 on valid login |
| `/api/auth/sessionLogout` | ✅ | 200, clears cookie |

---

## 5. Test Cases & Results

### General UI
| # | Test | Result |
|---|---|---|
| T-01 | Homepage renders hero, stats, features, CTA | ✅ Pass |
| T-02 | No console errors / failed requests on load | ✅ Pass |
| T-03 | Mobile (375px) responsive layout | ✅ Pass (stats stack, buttons full-width) — screenshot `qa-02-home-mobile.png` |
| T-04 | In-page nav links (CTAs) navigate | ✅ Pass |
| T-05 | Site-wide Navbar visible | ❌ **Fail — `Navbar.tsx` is defined but never rendered** (see B-05) |
| T-06 | No broken images | ✅ Pass (no raster `<img>` used; only emoji) |

### Authentication
| # | Test | Result |
|---|---|---|
| T-10 | Protected `/dashboard` redirects to `/login` unauthenticated | ✅ Pass |
| T-11 | Invalid credentials → inline error | ✅ Pass (shows raw Firebase code, not friendly text — see B-07) |
| T-12 | Valid login creates session cookie (POST sessionCookie = 200) | ✅ Pass |
| T-13 | Logged-in non-admin reaches dashboard content | ❌ **Fail — 403 on all admin APIs, loops back to login (B-01, B-02)** |
| T-14 | Logout actually ends the session | ❌ **Fail — button only navigates to `/login`; no signOut / sessionLogout (B-06)** |
| T-15 | Self-registration | ❌ **Fail — no `/register` route (B-08)** |
| T-16 | Session persistence (httpOnly cookie, 5-day) | ✅ Pass by inspection |

### Database & Backend
| # | Test | Result |
|---|---|---|
| T-20 | Unauthenticated admin API access rejected | ✅ Pass (401) |
| T-21 | Malformed input rejected before business logic | ✅ Pass (auth-first ordering) |
| T-22 | Admin CRUD reads/writes work | ⚠️ **Not testable in current state** — blocked by B-01 (403) and missing DB config; would 500 without `DATABASE_URL` |

---

## 6. Bugs & Errors (with Severity)

| ID | Severity | Area | Description | Repro |
|---|---|---|---|---|
| **B-01** | 🔴 Critical | AuthZ | Logged-in admin cannot access the dashboard. All `/api/admin/*` return **403** (Firestore role is `"user"`), not 401. | Log in as `admin@shamsi.ps` → land on dashboard → 6× 403 → code calls `router.replace("/login")` |
| **B-02** | 🔴 Critical | UX / infinite loop | On 401/403 the dashboard redirects to `/login`; because the cookie is already set, the user is immediately bounced back. No stable state is reachable. | Same as B-01 — user oscillates login ⇄ dashboard |
| **B-03** | 🔴 Critical | Data / config | **`DATABASE_URL` is not set** and no MySQL is running, yet the entire dashboard (users/devices/summary) reads via Prisma. Even with a valid admin role, CRUD would 500. | `.env` has no `DATABASE_URL`; `src/lib/prisma.ts` throws if missing; `:3306` not listening |
| **B-04** | 🔴 Critical | AuthZ / design | **No way to grant `admin` role.** `/api/auth/sessionCookie` upserts Firestore `users` docs with hardcoded `role: "user"`. Nothing in the app can make anyone an admin, so the admin layer is permanently unreachable. | Read `sessionCookie/route.ts` L27; `requireAdmin()` in `server-auth.ts` |
| **B-05** | 🟠 High | UI | `Navbar.tsx` exists but is **not imported in `layout.tsx`**, so there is no persistent site navigation on any page. | Inspect rendered DOM: no `<nav>` on home/about/login |
| **B-06** | 🟠 High | Auth | Dashboard "تسجيل الخروج" is just a `<Link to="/login">` — it does **not** call `signOut()` or `/api/auth/sessionLogout`, so the session stays active. | Dashboard sidebar code |
| **B-07** | 🟡 Medium | UX | Login errors surface raw Firebase codes (`auth/invalid-credential`) instead of a localized Arabic message. | T-11 |
| **B-08** | 🟠 High | Feature | No registration flow; `/register` is 404 though the middleware references it and the landing CTA points users to create an account. | `GET /register` → 404 |
| **B-09** | 🟠 High | Feature | **Calculator not reachable** — `SolarCalculator.tsx` exists but no page renders it; `/calculator` 404. | No import of the component anywhere in `src/app` |
| **B-10** | 🟠 High | Feature | **3D/VR lab not reachable** — `VRScene.tsx` unused; no route; `public/models/` contains only a README (no `.glb`), and `VRScene` references the missing `/models/solar_panel.glb`. | Inspect `public/models/`, `VRScene.tsx` L47 |
| **B-11** | 🟡 Medium | Feature | **Marketplace absent** — no `/marketplace`, no UI; `Quote`/`QuoteRequest` models exist but are not wired to any page or admin CRUD. | No route in `src/app` |
| **B-12** | 🟡 Medium | Dashboard | "Technicians" and "Quotes" tabs render placeholder text only; "Device: تعديل (edit)" button has no handler. | Dashboard code |
| **B-13** | 🟡 Medium | Docs | `README.md` lists routes/APIs (`/register`, `/calculator`, `/marketplace`, `/api/quotes`, `/api/calculator`) that don't exist in source — out of sync with code. | Compare README vs `src/app` |
| **B-14** | 🟡 Low | Data | `requireAdmin` returns a user object with no `id` field, so `actorId` written to `AuditLog` is `undefined` (→ null) and the self-deactivate guard `params.id === auth.user.id` compares against `undefined`. | `server-auth.ts` vs admin routes |
| **B-15** | 🟡 Low | Hygiene | Stray project-root file literally named `rules_version = '2';` containing an older, **broken** duplicate of the Firestore rules (uses undefined helper `getUserRole` before definition, no `audit_logs`/`_migrations` deny block). If deployed it would weaken security. | Inspect root `rules_version = '2';` |

---

## 7. Evidence (Screenshots / Logs)

- `qa-01-home.png` — homepage (desktop), clean render, no errors.
- `qa-02-home-mobile.png` — homepage at 375px, responsive confirmed.
- Console log (`.playwright-mcp/console-*.log`): 401/403 sequences on `/api/admin/*` after login.
- Network trace: `POST /api/auth/sessionCookie => 200`, then `GET /api/admin/{users,devices,summary} => 403` (×6).
- `GET /register`, `GET /calculator` → `404`.

---

## 8. Backend & Database Status

- **Next.js API routes**: present and reachable. Auth/session routes work (200). Admin routes enforce auth (401) and role (403).
- **Firebase Admin / Firestore**: functional — session cookies verify, user upserts succeed. This layer is the reliable one.
- **MySQL / Prisma**: **not operational in this environment.** `DATABASE_URL` missing from `.env` and `.env.example`, no `:3306` listener, no `mysql` client. The Prisma layer (schema, seed, admin CRUD) **could not be exercised live** and is expected to 500 until a database is configured. The seed explicitly notes its demo profiles "are not Firebase Authentication login accounts."
- **Conclusion:** Backend half is split — the Firebase auth/session backend works; the Prisma/MySQL data backend is currently unreachable.

---

## 9. Authentication Status

| Aspect | Status |
|---|---|
| Firebase email/password login | ✅ Works |
| Session cookie (httpOnly, 5-day, sameSite=lax) | ✅ Works |
| Middleware protected-route redirect | ✅ Works |
| Role-based admin gate | ❌ Broken — no admin can be created; always 403 (B-01/B-04) |
| Logout | ❌ Incomplete — doesn't clear Firebase auth (B-06) |
| Registration | ❌ Missing (B-08) |
| Error messaging | ⚠️ Raw codes, not localized (B-07) |

---

## 10. UI/UX Assessment

- Consistent RTL Arabic design, cohesive `solar-*` color system, good hero/feature/CTA structure, correct `<html dir="rtl">`.
- Responsive on mobile verified.
- **Gaps:** no persistent navigation (Navbar not rendered); login page shows technical error strings; dashboard is unreachable; calculator/VR/marketplace have no user-facing surface; several dashboard controls are inert placeholders.

---

## 11. Security Findings

- `serviceAccountKey.json` sits on disk in the project but is **gitignored** and referenced by path, not inlined into `.env`. ✅ Correct handling (do not commit it).
- `NEXT_PUBLIC_FIREBASE_API_KEY` is a Firebase **web** key — public by design (referrer-gated), not a secret. Low risk; ensure HTTP referrer restrictions are set in the Firebase console.
- **Firestore rules** (`firestore.rules`) are well-structured: role checks, ownership (`owns`), admin-only writes, `audit_logs` deny-write, `_migrations` deny. ✅
- **Risk — broken duplicate rules** in the stray root file (B-15): if deployed it would drop the audit/migration deny blocks and reference an undefined helper. Remove it.
- **Authorization design flaw** (B-04): admin role is unassignable through the app — the admin dashboard is effectively dead on arrival.
- No rate limiting on auth/session endpoints (noted).
- No obvious XSS: forms use React (auto-escaped); inputs validated with `zod` at the API boundary.
- **Secrets not printed in this report** (per instructions); only their locations and handling are described.

---

## 12. Missing or Incomplete Features

- 🔴 Admin dashboard (authz + DB) — non-functional (B-01/02/03/04)
- 🔴 Solar load calculator — component built, no page (B-09)
- 🔴 3D/VR training lab — scene stubbed, no models, no page (B-10)
- 🔴 Marketplace / quote requests & comparisons — data models only, no UI/API surface (B-11)
- 🟠 User registration (B-08)
- 🟡 Dashboard technicians & quotes tabs, device edit (B-12)
- 🟡 Persistent site navigation (B-05)

---

## 13. Recommended Fixes (prioritized)

**P0 — unblock the admin dashboard**
1. Provide a working `DATABASE_URL` + a reachable MySQL, run `prisma migrate` + `prisma/seed.ts` (B-03).
2. Make `admin` role actually attainable: don't hardcode `role: "user"` in the session-creation route; allow role from an initial claim or a first-admin bootstrap, and reconcile Firestore roles with the admin gate (B-01/B-04).
3. Fix the 403 redirect loop: on 403 show a "no admin access" screen instead of bouncing to login (B-02).
4. Make logout real: call `signOut()` + `/api/auth/sessionLogout` (B-06).

**P1 — make advertised features reachable**
5. Render the persistent `Navbar` in `layout.tsx` (B-05).
6. Build the `/calculator` page wiring in `SolarCalculator` (B-09).
7. Build the `/vr-lab` page + actual `.glb` models (or guard `VRScene` against the missing model) (B-10).
8. Add registration (`/register`) or repoint the CTA (B-08).

**P2 — polish & hygiene**
9. Localize auth error messages (B-07).
10. Implement marketplace UI + admin CRUD for quotes; or remove from scope/README (B-11/B-13).
11. Complete dashboard technicians/quotes tabs and device edit (B-12).
12. Fix `requireAdmin` user object to include `id` for audit/self-guard (B-14).
13. Delete the stray broken `rules_version = '2';` file (B-15).

---

## 14. Overall Application Health Score

**38 / 100**

| Factor | Weight | Score |
|---|---|---|
| Starts & public pages work | 25 | 25/25 |
| Authentication (login/session/redirect) | 25 | 14/25 (logout + registration broken) |
| Core admin feature reachable & working | 30 | 3/30 (critical blockers) |
| Advertised features implemented (calc/VR/market) | 15 | 2/15 (mostly unreachable) |
| Security posture & config hygiene | 5 | 4/5 (rules good; stray file + unassignable admin) |

*The app is a strong public shell with a reliable Firebase auth layer, but its primary product (admin dashboard + calculator + VR lab) is not usable as-is.*

---

## Summary Table

| Category | Status | Issues |
|---|---|---|
| Application Startup | ✅ Working | None |
| Frontend | 🟡 Partial | No persistent Navbar; calculator/VR/marketplace pages missing; inert dashboard controls |
| Backend | 🟡 Split | Firebase auth/session solid; Prisma/MySQL not reachable (no `DATABASE_URL`, no DB) |
| Database | ❌ Not operational | MySQL not configured/running; CRUD untestable; expected 500 without DB |
| Authentication | 🔴 Broken (admin) | Login works; admin role unassignable → 403 loop; logout incomplete; no registration |
| Main Features | ❌ Mostly missing | Calculator, VR, marketplace unreachable; admin dashboard non-functional |
| UI/UX | 🟡 Good shell | Clean RTL design; missing nav; raw error strings; placeholder tabs |
| Security | 🟡 Good rules / gaps | Well-designed Firestore rules; stray broken duplicate rules; unassignable admin; no rate limiting |

---

### Not tested (and why)
- **Admin CRUD create/update/delete** — could not be exercised because the session is blocked at the role gate (403) and no database is available. Marked untestable, not passed.
- **Calculator/VR/marketplace behavior** — no rendered page to drive; components not mounted.
- **Blender `.glb` model loading** — no model files exist in `public/models`.

*No fixes were applied during this audit, per instructions.*
