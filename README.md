# SecuraBOX landing page

Run `npm run dev` for development and `npm run build` to check the production build.

## Custom administrator dashboard — same repository and Vercel project

The dashboard is included directly in this repository at
`public/sb-console-7k4m/`. Its scripts, styles, and HTML are independent of the
landing page's React layout. Maintain the combined version here; Vercel does not
need the sibling `securabox-admin` folder or a second deployment.

After deploying this repository to the existing Vercel project:

- Website: `https://securabox.vercel.app/`
- Administrator dashboard: `https://securabox.vercel.app/sb-console-7k4m`

Keep the existing **Next.js** Vercel framework/build settings (`npm run build`,
default Next.js output). Do not use the standalone dashboard's `dist` output or
copy its `vercel.json` here. The admin HTML and assets are served through scoped
Next.js routes; the homepage and legal routes remain unchanged.

On the **Render backend**, set and redeploy:

```dotenv
ADMIN_DASHBOARD_ORIGINS=https://securabox.vercel.app
```

Use only the origin, with no `/sb-console-7k4m` path. If keeping another dashboard
domain, list exact HTTPS origins separated by commas. Then sign in from the
published HTTPS website using the superuser you already created and its fresh
emailed six-digit code. You do not need to recreate the administrator or rebuild
the iOS app. Do not enter the administrator password in the website source or
Vercel environment variables.

`/api/admin/*` is proxied to the existing Render `/dashboard-api/*` endpoints by
`app/api/admin/[...path]/route.ts` and `lib/admin-routing.mjs`. The proxy preserves Django's trailing
slash endpoints while the frontend uses canonical Next.js paths. Cookies remain
same-origin. The default backend is `https://securabox-backend-1.onrender.com`;
to change it, set the server-only `ADMIN_BACKEND_ORIGIN` in Vercel and redeploy.
The server route forwards the browser's real Origin and CSRF header, preserves
all Set-Cookie headers, rejects unexpected redirects, bounds request size, and
applies no-store headers to both successful and failed API responses.

The console and its API responses have scoped CSP, anti-framing, no-store, and
noindex headers. No link to the console is added to the public navigation. The
unusual URL is not a security boundary: backend superuser permissions, password,
email verification, CSRF, and session expiry enforce access.

Run `npm run test:admin` for routing, asset-path, and header checks. Production
sign-in must use the HTTPS origin configured in Render; merely opening the
landing site locally does not authorize a local HTTP origin against production.
Existing backend setup, audit/email retention jobs, and billing workers still
apply. This integration does not deploy or change those jobs.

Routing references: [Next.js rewrites](https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites)
and [scoped headers](https://nextjs.org/docs/app/api-reference/config/next-config-js/headers).

## Legal pages

- `/privacy`: Privacy Policy
- `/terms`: Terms of Use
- `/delete-account`: account-deletion instructions, recovery window, and email support

These routes are public, server-rendered pages with page navigation and links from
the home and coming-soon footers. Update the public contact email and revision date
in `lib/legal.ts`. The owner supplied `zellop58@gmail.com` and requested omission
of a business name until one exists; the optional operator field is blank.
Privacy and Terms become visible drafts with `noindex` if the contact email is removed.

The text reflects the current app-managed seven-day trial, explicit monthly
purchase, US App Store price of $4.99, store-based cancellation, optional device
biometrics, and separate account, vault, and billing records. Review the draft
against actual operations, including legacy-data migration, hosting locations,
retention and backup deletion, and support handling, before publication. The
pages describe the app's deletion flow added alongside backend migration 0014.
Deploy that backend change and run its cleanup worker before releasing the new app.
See `../SecuraBOX-Backend/docs/account-deletion.md` for operational details.

After deploying the website, verify that both URLs load publicly over HTTPS.
Use the deployed `/privacy` and `/terms` URLs in the Flutter billing config as
`PRIVACY_POLICY_URL` and `TERMS_OF_USE_URL`, then build a new app version. Adding
these source files alone does not publish the website or change an installed app.

Reference material consulted when drafting:

- [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Apple Media Services terms](https://www.apple.com/legal/internet-services/itunes/us/terms.html)
- [RevenueCat privacy information](https://www.revenuecat.com/privacy)
- [Nigeria Data Protection Act](https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf)
