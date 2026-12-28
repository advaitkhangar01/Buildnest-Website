# DPDP Act, 2023 & DPDP Rules, 2025 Implementation Matrix — Buildnest Public Website

**Scope:** Public website (`https://buildnestnagpur.com`) in `rohan_shahoo_WEBSITE`.  
**Last Audited:** December 28, 2026

> **Compliance Disclaimer:** Implementing website notices, links, and documentation supports transparency readiness but does **not** by itself constitute full legal compliance. Operational governance, owner verification of placeholders, backend form controls, and legal counsel review remain mandatory.

---

## Compliance Mapping Matrix

| Requirement / Principle | Legal Reference | Current Website Status | Implementation in This Repo | Owner / Operational Action Needed |
|---|---|---|---|---|
| **Notice & Transparency** | DPDP Act s.5; DPDP Rules, 2025 (phased commencement) | Implemented (Draft) | Dedicated `/privacy-policy` + inline privacy notices on `CTA.tsx` and `/contact` forms explaining purpose and linking to Privacy Policy | Confirm `[LEGAL_ENTITY_NAME]`, `[EFFECTIVE_DATE]`, and hosting details |
| **Purpose Limitation & Data Minimization** | DPDP Act s.4, s.6 | Implemented | Forms collect only consultation-relevant fields; no unnecessary profiling, analytics, or hidden trackers | Keep future `/api/contact` minimal |
| **Consent & Withdrawal** | DPDP Act s.6 | Implemented | Consent banner & Preferences modal (`ConsentContext.tsx`, `CookieConsentBanner.tsx`) record version & timestamp in `buildnest_consent_v1`, gate optional Google Maps iframes prior to consent, and provide Footer "Cookie Preferences" & `/grievance-redressal` withdrawal controls | Add server-side consent logging if newsletter or backend form storage is added later |
| **Cookie & Tracking Accuracy** | IT Act / DPDP Transparency | Implemented | Audited 0 first-party cookies, 0 analytics/ad trackers; `/cookie-policy` discloses `buildnest_consent_v1` preference key and consent-gated Google Maps embeds | Update Cookie Policy before adding any analytics/ad tags |
| **Data Principal Rights (Access, Correction, Erasure)** | DPDP Act s.11–12 | Partially Implemented (UI Ready) | `/grievance-redressal` explains rights and provides local request formatter (`GrievanceRequestHelper`) without URL/storage leakage | Designate Grievance Officer & connect operational fulfillment workflow |
| **Grievance Redressal Mechanism** | DPDP Act s.13; IT Rules | Implemented (Draft) | Dedicated `/grievance-redressal` page linked from footer & Privacy Policy | Confirm `[GRIEVANCE_OFFICER_NAME]`, email, phone & statutory SLA timelines |
| **Children's Data Safeguards** | DPDP Act s.9 | Implemented (Policy) | `/privacy-policy` states website is not directed to minors under 18 and no knowing collection without guardian consent | Maintain age-neutral B2C/B2B architectural enquiry scope |
| **Security Safeguards** | DPDP Act s.8(5); IT Act s.43A | Implemented (Web Tier) | Security headers (CSP, `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`), `poweredByHeader: false`, source maps disabled, `security.txt` | Patch `next@16.2.10` advisories (`npm audit`); verify VPS Nginx TLS/HSTS & backups |
| **Data Retention & Erasure** | DPDP Act s.8(7) | Implemented (Draft Policy) | `/data-retention-policy` defines categories with configurable placeholders | Confirm exact operational retention periods for enquiries & VPS logs |
| **Fiduciary vs. Processor Distinction** | DPDP Act s.2(i), s.2(k) | Implemented (Draft DPA) | `/data-processing-agreement` and `/privacy-policy` separate public website enquiries (Fiduciary) from separate software/SaaS platform data (Processor) | Legal review of commercial DPA terms & subprocessor list if SaaS product is offered |
| **Data Breach Readiness** | DPDP Act s.8(6); CERT-In | Documented | `docs/compliance/DATA_BREACH_RESPONSE.md` | Assign Incident Lead & test VPS backup restoration |
