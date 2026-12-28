# Subprocessor Register — Buildnest Public Website

**Scope:** Public website (`https://buildnestnagpur.com`) in `rohan_shahoo_WEBSITE`.  
**Last Audited:** December 28, 2026

> **Accuracy Note:** Only third-party services directly evidenced in the website repository or explicitly flagged for owner confirmation are listed below. Buildnest must confirm the legal entity, datacenter region, and contractual DPA status of every operational vendor before publishing a final subprocessor list.

---

## 1. Confirmed Runtime Third-Party Services in Website Code

| Service / Component | Purpose on Public Website | Data Involved | Repository Evidence | Owner Action Required |
|---|---|---|---|---|
| **Google Maps Embeds** (`maps.google.com`, `www.google.com`) | Interactive studio location map iframe | Visitor IP address, browser headers, potential Google cookies when iframe loads | `src/components/MapBox.tsx`, `src/app/contact/page.tsx` | Retain disclosure in Cookie Policy & Privacy Policy |
| **WhatsApp Click-to-Chat** (`wa.me`) | Outbound link allowing visitors to message Buildnest | Visitor initiates chat directly in WhatsApp; website receives nothing until user messages | `src/components/Hero.tsx`, `src/components/Navbar.tsx`, `src/components/CTA.tsx`, `src/components/MobileQuickBar.tsx`, `src/data/footerData.ts`, `src/app/contact/page.tsx` | None (user-initiated outbound link) |
| **Social Links** (Instagram, Facebook, LinkedIn) | Outbound profile links | None on website until user navigates away | `src/components/Navbar.tsx`, `src/data/footerData.ts`, `src/app/contact/page.tsx` | Update generic YouTube/Google Business placeholder links in `footerData.ts` if needed |

---

## 2. Infrastructure & Operational Providers Pending Owner Confirmation

| Role | What Is Known from Repo | What Must Be Confirmed & Recorded |
|---|---|---|
| **VPS / Cloud Hosting Provider** | Ubuntu VPS (`168.231.102.17` referenced in `DEPLOYMENT.md`), Nginx + PM2 (`ecosystem.config.js`) | `[HOSTING_PROVIDER_NAME]`, `[DATACENTER_REGION]`, DPA availability |
| **Domain Registrar & DNS / CDN** | Domain `buildnestnagpur.com`; `DEPLOYMENT.md` mentions Cloudflare/Namecheap/GoDaddy as examples | `[DNS_AND_REGISTRAR_PROVIDER]`, whether Cloudflare proxy/WAF is enabled |
| **Business Email / MX Provider** | `info@buildnestnagpur.com` and `contact@buildnestnagpur.com` published | `[EMAIL_HOST_PROVIDER]`, `[EMAIL_REGION]` |
| **Source Code Repository** | GitHub (`advaitkhangar01/Buildnest-Website.git`) | Access control & MFA verification (contains code only, no customer PII) |

---

## 3. Services Explicitly NOT Used as Subprocessors on This Website

- No analytics providers (Google Analytics, Clarity, PostHog, etc.)
- No advertising networks or retargeting pixels
- No external font CDNs at runtime (`next/font` self-hosts fonts)
- No cloud database or third-party CRM integrated into the website codebase
- No payment processors on the website
