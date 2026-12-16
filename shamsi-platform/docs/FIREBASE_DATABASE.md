# SHAMS Firebase Database

## Source of truth
- Identity: Firebase Authentication.
- Application records: Cloud Firestore.
- Privileged server access: Firebase Admin SDK.
- Browser access: Firebase Client SDK, governed by firestore.rules.

## Collections
| Collection | Document ID | Purpose |
|---|---|---|
| users | Firebase Auth UID | User profile, role and status |
| technicians | Firebase Auth UID | Technician profile, services, rating |
| devices | auto ID / seed ID | Appliance load catalog |
| solar_calculations | auto ID | Solar sizing calculations |
| quote_requests | auto ID | Customer requests |
| quotes | auto ID | Technician proposals |
| vr_sessions | auto ID | VR training outcomes |
| visual_identity | default | Brand tokens |
| audit_logs | auto ID | Administrative activity |
| _migrations | migration ID | Migration ledger |
| system | schema | Schema manifest |

## Relationships
- users.uid -> technicians.uid (optional one-to-one)
- users.uid -> solar_calculations.userId (one-to-many)
- users.uid -> quote_requests.userId (one-to-many)
- quote_requests.id -> quotes.requestId (one-to-many)
- users.uid -> quotes.technicianId (technician identity)
- users.uid -> vr_sessions.userId (one-to-many)

Firestore stores relationship IDs as fields; enforce ownership in trusted server endpoints and security rules.

## Commands
- npm run db:migrate: versioned, repeatable migration ledger in _migrations.
- npm run db:seed: creates/reuses Auth demo users and upserts deterministic Firestore documents.
- firebase deploy --only firestore: deploy security rules and indexes.

## Credentials
Set FIREBASE_SERVICE_ACCOUNT_PATH to a local service-account JSON file (never commit it), or use Application Default Credentials. Client config belongs in NEXT_PUBLIC_FIREBASE_* variables. Never expose service-account credentials to browser code.

## Demo accounts
The seeder prints development credentials. Override with SEED_*_PASSWORD variables. Change/remove demo accounts before production.
