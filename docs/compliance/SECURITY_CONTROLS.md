# Security Controls — Buildnest Public Website (`buildnestnagpur.com`)

**Last Audited:** December 28, 2026  
**Scope:** Next.js 16.2.10 public website (`rohan_shahoo_WEBSITE`).  
**Certification Disclaimer:** Buildnest does **not** claim ISO 27001, SOC 2, or other third-party security certifications unless verified audit evidence exists.

---

## 1. Implemented Application & HTTP Security Controls

| Control Area | Implementation Details | File / Location |
|---|---|---|
| **Framework Fingerprint Removal** | `poweredByHeader: false` disables `X-Powered-By: Next.js` header | `next.config.ts` |
| **Source Map Exposure Prevention** | `productionBrowserSourceMaps: false` keeps production JS source maps private | `next.config.ts` |
| **Content Security Policy (CSP)** | Static CSP restricting `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'self'`, `frame-src` scoped to Google Maps embeds, `font-src 'self' data:`, `connect-src 'self'` | `next.config.ts` |
| **MIME Sniffing Protection** | `X-Content-Type-Options: nosniff` on all routes | `next.config.ts` |
| **Clickjacking Protection** | `X-Frame-Options: SAMEORIGIN` + CSP `frame-ancestors 'self'` | `next.config.ts` |
| **Referrer Policy** | `Referrer-Policy: strict-origin-when-cross-origin` | `next.config.ts` |
| **Permissions Policy** | `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()` | `next.config.ts` |
| **Cache-Control Segregation** | Immutable caching (`max-age=31536000, immutable`) for `/_next/static/*` and `/fonts/*`; revalidation (`max-age=0, must-revalidate`) for HTML and legal pages; `private, no-store, no-cache, must-revalidate` for `/api/*` | `next.config.ts` |
| **Safe Outbound Links** | External `target="_blank"` links use `rel="noopener noreferrer"` | `Footer.tsx`, `Navbar.tsx`, `CTA.tsx`, `MapBox.tsx`, `contact/page.tsx`, `blog/[slug]/page.tsx` |
| **Form Spam Protection** | Hidden honeypot fields (`website`) on homepage CTA and `/contact` forms; local Grievance helper avoids transmitting PII in URL query strings | `src/components/CTA.tsx`, `src/app/contact/page.tsx`, `src/components/legal/GrievanceRequestHelper.tsx` |
| **Secrets & Env Hygiene** | Zero `.env*` files or private API keys in repository; no `NEXT_PUBLIC_*` secrets in frontend bundle | Audited across `src/` and root |
| **Responsible Disclosure** | RFC 9116 security contact file published at `/.well-known/security.txt` | `public/.well-known/security.txt` |

---

## 2. Observed Security Gaps & Recommended Remediations

| Finding | Severity | Details & Recommended Action |
|---|---|---|
| **Dependency Vulnerabilities (`npm audit --omit=dev`)** | **Critical / High** | `next@16.2.10` has multiple published advisories (fixed in `16.5.3` per `npm audit`), alongside transitive advisories in `postcss`, `sharp`, `nanoid`, `source-map-js`, `baseline-browser-mapping`, and `semver`. Plan an explicit owner-approved upgrade to patched Next.js (`16.5.3+`) and re-run build & regression tests. |
| **Production Nginx TLS / HSTS Headers** | **Medium (Ops)** | `nginx.conf` in repo is HTTP port 80 awaiting Certbot SSL injection; ensure production Nginx enforces HTTP→HTTPS 301 redirect and sets `Strict-Transport-Security` (HSTS) on the HTTPS server block. (Not modified directly per deployment safety rules.) |
| **No Server-Side Enquiry Endpoint / Rate Limiting** | **Low / Functional** | Forms currently handle state only in browser. When a `POST /api/contact` handler is added, enforce server-side schema validation, CAPTCHA/bot defense (if needed), and Nginx/app rate limiting. |
| **Dedicated `security@` Mailbox** | **Low (Ops)** | `/.well-known/security.txt` currently uses interim `contact@buildnestnagpur.com`; confirm or provision `security@buildnestnagpur.com`. |
