# Architecture

## Application Architecture
شَمْسِي utilizes a split-backend architecture:
1. **Firebase Layer:** Handles Authentication and User/Role management via Firestore.
2. **Prisma/MySQL Layer:** Handles business data (quotes, devices, VR sessions) for the admin dashboard.

## Components
* Next.js App Router (pages/routes).
* Firebase Client SDK (frontend auth).
* Firebase Admin SDK (server-side auth/firestore).
* Prisma Client (server-side MySQL data access).
* React-Three-Fiber (3D rendering).
