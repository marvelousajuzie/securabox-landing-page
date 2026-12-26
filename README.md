# SecuraBOX landing page

Run `npm run dev` for development and `npm run build` to check the production build.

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
