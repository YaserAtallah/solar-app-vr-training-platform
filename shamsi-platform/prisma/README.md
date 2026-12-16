# SHAMS database — Prisma + MySQL

## Architecture
- Firebase Authentication remains responsible for sign-in and identity verification.
- MySQL is the relational database for application data.
- Prisma ORM manages schema, migrations, typed access and repeatable seed data.
- Firestore is not used by the migrated admin dashboard APIs.

## First-time setup (Windows PowerShell)
1. Install and start MySQL Server 8 or a compatible MariaDB server.
2. Create a database named shamsi (or choose a database in DATABASE_URL).
3. Add a valid DATABASE_URL to the root .env:
   DATABASE_URL="mysql://USER:PASSWORD@127.0.0.1:3306/shamsi"
4. Generate Prisma Client: npm run db:generate
5. Create/apply the first migration: npm run db:migrate -- --name init
6. Add repeatable demo data: npm run db:seed
7. Inspect records: npm run db:studio

## Commands
- db:generate — generate typed Prisma Client.
- db:migrate — create/apply a development migration.
- db:deploy — apply checked-in migrations in deployment.
- db:seed — run the idempotent seeder.
- db:studio — open Prisma Studio.

## Seeded records
The seed inserts an admin, customer, technician and trainee profile plus sample devices, a solar calculation, quote request, technician quote, VR session and visual identity settings. The seed uses upserts and can safely be run more than once. These are DB profiles only, not Firebase Authentication accounts.

## Important
- Never commit .env, Firebase service-account files, or production credentials.
- Do not run prisma migrate reset against a database containing user data.
- Existing Firestore data is not copied automatically. Back up Firestore and run a separately reviewed import before retiring the old store.
