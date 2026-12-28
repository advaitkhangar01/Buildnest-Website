# Data Inventory — Buildnest Public Website (`buildnestnagpur.com`)

**Scope:** Public-facing Next.js website in `rohan_shahoo_WEBSITE` only.  
**Exclusion:** Does **not** inventory the separate internal Buildnest management software (`rohan-shahoo-software`), which handles internal operational modules (attendance, payroll, accounting, project management) outside this repository.

**Last Audited:** December 28, 2026

---

## 1. Personal Data Collection Points on the Public Website

| # | Touchpoint / Route | Fields / Data Elements | Collection Mechanism & Current Behaviour | Purpose | Storage Location |
|---|---|---|---|---|---|
| 1 | Homepage Consultation Form (`/` — `src/components/CTA.tsx`) | Name, Contact Email / Phone, Commission Type, Brief Project Vision | Client-side React state (`onSubmit` sets `submitted = true`). **No backend API or database currently connected.** Includes hidden honeypot field (`website`) for basic bot filtering. | Consultation lead capture (when backend relay is connected) | In-memory browser state only (not persisted to cookies, `localStorage`, `sessionStorage`, or DB) |
| 2 | Contact Page Consultation Form (`/contact` — `src/app/contact/page.tsx`) | Full Name, Phone Number, Email Address (optional), Project Location, Service Required, Investment Budget, Project Overview & Timeline | Client-side React state (`onSubmit` sets `submitted = true`). **No backend API or database currently connected.** Includes hidden honeypot field (`website`). | Consultation lead capture (when backend relay is connected) | In-memory browser state only |
| 3 | Grievance & Data-Rights Request Helper (`/grievance-redressal` — `src/components/legal/GrievanceRequestHelper.tsx`) | Request Type, Name, Email/Phone, Request Details | Local browser helper formatting a `mailto:` link or clipboard text. Does not transmit to a website server or append PII to page URLs. | Helping Data Principals submit DPDP/privacy requests | Temporary in-memory browser state; user's email client when sent |
| 4 | Direct Communication Links (`tel:`, `mailto:`, `https://wa.me/919424708016`) | Caller ID, email address, WhatsApp profile/number, message content | User-initiated external click to phone dialer, email app, or WhatsApp | Direct project enquiries and support | Phone/email/WhatsApp platforms outside this website codebase |
| 5 | Embedded Google Maps (`/` via `MapBox.tsx`, `/contact`, `/architects-in-nagpur` via `ClientMap.tsx`) | Visitor IP address, HTTP headers, browser user-agent, Google cookies (if any) | Consent-gated third-party `<iframe>` loaded from `maps.google.com` / `www.google.com` only after user accepts optional embeds | Displaying Buildnest Nagpur studio location | Processed by Google LLC under Google's privacy policy when enabled |
| 6 | Consent Preferences (`src/context/ConsentContext.tsx`) | Policy version (`2026-12-28`), ISO timestamp, `thirdPartyMaps` boolean | Saved only when user interacts with Cookie Banner, Preferences modal, or Load Map button | Remembering and allowing withdrawal of third-party embed consent | Browser `localStorage` (`buildnest_consent_v1`) |
| 7 | Web Server & Reverse Proxy Logs (`nginx.conf` / PM2) | IP address, timestamp, HTTP method/path, status code, user-agent, referrer | Standard Nginx & Node/PM2 HTTP request handling on VPS | Security, uptime monitoring, error diagnostics | VPS server logs (rotation/retention pending owner confirmation) |

---

## 2. Data Categories Explicitly NOT Collected on This Public Website

Based on full codebase inspection of `src/` and `public/`:
- **No user authentication, passwords, or account profiles**
- **No payment cards, UPI IDs, or bank details**
- **No employee, HR, attendance, or payroll data**
- **No internal construction ERP or client project accounting data**
- **No newsletter / email marketing subscription lists**
- **No first-party cookies or `sessionStorage` tracking** (only `localStorage` key `buildnest_consent_v1` stores the user's consent preference version, timestamp, and map embed toggle once chosen)
- **No Google Analytics, Meta Pixel, or behavioral tracking scripts**
- **No external runtime font CDNs** (`Avenir` is local; `Montserrat` and `Oswald` are self-hosted at build time by `next/font/google`)

---

## 3. Recommended Integration Notes for Future Form Backend

If Buildnest connects a backend endpoint for the enquiry forms:
- Create a dedicated website route (e.g., `POST /api/contact`) or vetted form-relay service rather than linking to the internal Buildnest management web app.
- Enforce Zod/schema input validation, CSRF/origin checks, rate limiting, and spam filtering.
- Set `Cache-Control: private, no-store` on all enquiry endpoints (already pre-configured for `/api/:path*` in `next.config.ts`).
- Do not log raw personal enquiry payloads in public or unencrypted stdout logs.
