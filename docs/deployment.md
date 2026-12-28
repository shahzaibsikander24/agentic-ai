# Deployment: GitHub to Vercel

## 1. Connect the repository

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected **Next.js** framework settings.
4. Set `Node.js` to version 22 in Project Settings → General.
5. Add environment variables per environment:

| Variable | Production value |
|----------|------------------|
| `DATABASE_URL` | Neon Postgres connection string |
| `BETTER_AUTH_SECRET` | Long random secret |
| `BETTER_AUTH_URL` | Production HTTPS URL |
| `DEFAULT_DELIVERY_COUNTRY` | `US` |

Never commit these values. The local file-backed store under `.data/` is used
only when `DATABASE_URL` is absent.

## 2. Production checks

Every push and pull request runs `.github/workflows/ci.yml`. The workflow runs:

```bash
pnpm lint
pnpm typecheck
pnpm test:unit
pnpm build
pnpm test:e2e
```

A failing gate blocks promotion. Production builds come from the designated
deployment branch after a successful review.

## 3. Live verification

After a successful production deployment:

```bash
SMOKE_BASE_URL=https://your-project.vercel.app pnpm test:smoke
```

The smoke run completes browse-to-checkout on mobile, tablet, laptop, and
desktop viewports. The release is accepted only with zero blocking errors.

## 4. Rollback

If the build or live smoke check fails:

1. Open the deployment in Vercel.
2. Choose **Promote** on the last known-good deployment (instant rollback).
3. Keep the failing deployment out of production and open a fix branch.

## 5. Definition of done

- All CI gates passed.
- Production build succeeded on Vercel.
- Live smoke check passed on all four device classes.
- Environment variables were supplied by Vercel, not source code.
