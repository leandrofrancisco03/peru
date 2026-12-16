# Mavetio Content Manager — legal pages and TikTok review

Date: 2026-12-16. Status: **implemented locally, not deployed or ready for platform submission**.

## Implementation

- Added `/terms-of-service` and `/privacy-policy` as public, static English pages with canonical, Open Graph, X cards, WebPage and BreadcrumbList schema. Existing Spanish legal pages remain intact.
- Reused the site header, footer, styling, responsive article layout and linked table of contents. The shared layout now sets `lang`, OG locale and WebPage language per page.
- Added always-visible footer links to both English pages and `https://postiz.mavetio.com`; business email already appears there.
- Changed `src/layouts/Layout.astro`, `src/layouts/LegalLayout.astro`, `src/components/Footer.tsx`; added `src/pages/terms-of-service.astro`, `src/pages/privacy-policy.astro` and this report.
- Astro's existing sitemap integration should include both static routes on build. Verify the generated output and live 200 responses after deployment.

## Evidence and compliance matrix

| Requirement | Status | Evidence or action |
|---|---|---|
| English terms and privacy routes | Locally implemented | New Astro pages; publication requires deployment. |
| Public access and no login on `mavetio.com` | Local HTML yes | Verify live HTTP 200 after deployment. |
| Visible links on site registered with TikTok (`postiz.mavetio.com`) | **Unverified / likely blocker** | This repository is the marketing site, not the Postiz application. Check its unauthenticated pages and add legal links there. |
| Public description on registered site | **Unverified / likely blocker** | TikTok says a login-only website is insufficient. Add a public description/landing page if needed. |
| Brand and app name/icon consistency | Partly documented | Verify developer portal, Postiz login/header and demo. |
| OAuth authorization and exact requested scopes | Unverified | Inspect TikTok developer configuration and live consent screen. The policy lists intended scopes, not approval claims. |
| User controls and consent for publication | Unverified | Review actual Postiz workflow against TikTok's required privacy, interaction, music and commercial-content choices. |
| Token storage, rotation and deletion | Unverified | Inspect deployed Postiz version/configuration and test disconnect without exposing tokens. |
| Media URL visibility and verified domain | Unverified | Inspect storage configuration, any public media URL, and TikTok domain/prefix verification. |
| Data deletion and backups | Unverified | Define and test account, token, media, schedules, logs and backup procedures. |
| Sandbox demo and redirect URI | Pending | Provide an end-to-end demo of all selected scopes on the same domain and a valid web redirect URI. |
| Direct Post audit | Separate pending review | Unaudited Direct Post has private-viewing restrictions. Production app approval alone does not remove them. |
| Intended audience | **Needs confirmation** | TikTok says private/internal-only tools are not an acceptable intended use for Direct Post. |

## Essential confirmations before publication / submission

1. Confirm the legal operator/controller identity and business contact address required for the actual privacy notice. Do not put a personal residential address on the website without a privacy decision and legal advice. Existing `PENDIENTES_LEGALES.md` records this issue.
2. Inspect the real Postiz version and hosting/backup/storage configuration; establish actual retention and deletion procedures, provider identities, countries and cross-border safeguards. Do not infer token encryption from Postiz documentation alone.
3. Confirm actual TikTok scopes, field use, approval status, OAuth callback, posting controls, account disconnection and token removal. Update the English policy if the real flow differs.
4. Confirm whether the application is offered to external users. If limited to the owner or team, reconsider Direct Post application eligibility.
5. Determine whether GDPR or another jurisdiction's privacy law applies based on actual users and targeting. Review with qualified counsel; this document makes no blanket compliance claim.

## Postiz / EasyPanel instructions

No Postiz source, server configuration, credentials or deployment access was present in this Astro repository. Do not change its database, volumes, authentication or TikTok keys to add legal links.

1. In the existing EasyPanel deployment, identify the exact Postiz image/version and supported customization path. Back up configuration before an authorized change.
2. Add visible Terms of Service and Privacy Policy links to an **unauthenticated** page at `postiz.mavetio.com`, and add a public explanation of Mavetio Content Manager if the host shows only login. Use the canonical `https://mavetio.com/terms-of-service` and `https://mavetio.com/privacy-policy` URLs.
3. If the stock image has no supported footer/landing customization, use a separately maintained public landing page at the registered domain, or an upstream-supported customization route. Review the Postiz AGPL-3.0 license and any modified-version obligations before redistributing a modified instance. Do not remove upstream notices.
4. Test the registered hostname in a private browser, on mobile and desktop, with no login; verify the app branding, HTTPS, legal links, a working login flow and OAuth callback.

## Deployment and verification

Run `npm run build`, `npm run lint`, `npm test`, `npm run check:routes`, `npm run check:seo`. Deploy via the project's normal Cloudflare Worker process only after the essential legal and operational claims are checked. Then request both public URLs, check status 200, canonical, `lang="en"`, sitemap inclusion and footer links. Check Postiz separately. Do not submit TikTok review until the registered domain, scope demo and policies match the running service.

Local results on 2026-12-16: production build passed (60 HTML pages; 59 sitemap URLs); Astro type check passed with 0 diagnostics; 17 automated tests passed; SEO audit passed (60 pages, 60 JSON-LD graphs, 29 articles); both English pages have one H1, self-canonical, `lang="en"` and sitemap entries. The HTTP route check could not complete because this sandbox did not allow the checker to connect to Wrangler on `127.0.0.1:8787`, even though Wrangler reported ready. Repeat that command in a normal local environment before deployment. No live deployment or console check was performed.

## Official references consulted

- [TikTok App Review Guidelines](https://developers.tiktok.com/docs/en/app-review-guidelines)
- [TikTok Developer Guidelines](https://developers.tiktok.com/docs/en/our-guidelines-developer-guidelines)
- [TikTok Content Sharing Guidelines](https://developers.tiktok.com/docs/en/content-sharing-guidelines)
- [TikTok Direct Post getting started](https://developers.tiktok.com/docs/en/content-posting-api-get-started)
- [TikTok Scopes Reference](https://developers.tiktok.com/docs/en/tiktok-api-scopes)
- [TikTok Media Transfer Guide](https://developers.tiktok.com/docs/en/content-posting-api-media-transfer-guide)
- [Postiz self-hosted TikTok provider guide](https://docs.postiz.com/self-host/providers/tiktok)
- [Postiz official repository and AGPL-3.0 license](https://github.com/gitroomhq/postiz-app)
- [Peru Law 29733](https://www.leyes.congreso.gob.pe/DetLeyNume_1p.aspx?xNorma=6&xNumero=29733&xTipoNorma=0) and [Regulation DS 016-2024-JUS](https://busquedas.elperuano.pe/dispositivo/SE/2349653-1)

TikTok's general legal URL could not be retrieved during this review; verify its current terms directly before submission.
