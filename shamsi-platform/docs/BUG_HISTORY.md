# Bug History

## Critical
* B-01: Admin dashboard inaccessible (403 Forbidden due to role check issues).
* B-02: Authentication redirect loop in dashboard.
* B-03: `DATABASE_URL` not configured, Prisma layer non-functional.
* B-04: Admin role unassignable in Firebase/Firestore user document.

## High
* B-05: Navbar component not rendered.
* B-06: Logout button does not sign out user.
* B-08: No `/register` route.
* B-09: Calculator page missing (404).
* B-10: VR Lab page missing (404), missing assets.
* B-11: Marketplace absent.

## Medium/Low
* B-07: Raw Firebase auth error codes exposed in UI.
* B-12: Dashboard placeholder tabs.
* B-13: `README.md` out of sync with code.
* B-14: `requireAdmin` user object missing `id`.
* B-15: Stray broken `firestore.rules` file in root.
