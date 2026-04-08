# Tu Profesor Particular Backend

Express and Prisma API for the Tu Profesor Particular LMS.

## Stack

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT authentication
- Zod request validation
- Helmet security headers
- Express rate limiting

## Commands

```powershell
npm.cmd run dev
npm.cmd run build
npx.cmd prisma validate
npm.cmd run prisma:generate
npm.cmd run prisma:migrate
```

## Environment Variables

- `NODE_ENV`
- `PORT`
- `DATABASE_URL`
- `JWT_SECRET`
- `CORS_ORIGIN`

`JWT_SECRET` must be at least 32 characters long.

## Architecture Rules

- Use the Prisma singleton from `src/config/db.ts`.
- Validate request payloads through schemas in `src/validators`.
- Keep controllers thin and move reusable business logic into services.
- Return consistent JSON responses through `src/utils/apiResponse.ts`.
- Do not expose unrestricted admin registration in production.

## Domain Documentation

- Phase 1 LMS domain notes: `docs/phase-1-lms-domain.md`
- Phase 2 core API notes: `docs/phase-2-core-apis.md`
