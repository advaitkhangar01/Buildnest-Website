# Legal Information Required Before Publication

> **Important:** Publishing draft policies and legal pages on the Buildnest public website does **not** automatically make Buildnest legally compliant. Every bracketed placeholder in the live legal pages and this repository must be reviewed, confirmed, and approved by the business owner and qualified legal counsel before final publication.

**Target Project:** Buildnest Public Website (`https://buildnestnagpur.com`)  
**Repository:** `rohan_shahoo_WEBSITE` (distinct from the internal Buildnest management web application)  
**Draft Prepared:** December 28, 2026

---

## 1. Business Entity & Registration Details

| Placeholder in Website Code | What Must Be Confirmed | Current Observed Value (If Any) |
|---|---|---|
| `[LEGAL_ENTITY_NAME]` | Exact legal name of the entity operating Buildnest (Sole Proprietorship / Partnership / LLP / Private Limited Company) | Brand name shown: `Buildnest`; founder named: `Rohan Shahoo` |
| `[CIN / LLPIN / BUSINESS_REGISTRATION_NO]` | Corporate/LLP/Shop & Establishment/MSME/COA registration number if applicable | Not present in repository |
| `[GSTIN_IF_APPLICABLE]` | GST registration number, if applicable to published legal disclosures | Not present in repository |
| `[REGISTERED_OFFICE_ADDRESS]` | Confirm whether registered legal address matches the Nagpur studio address | Studio address shown: `Plot No. 8, Panchtara Society, Behind Orivision Hospital, Manish Nagar, Somalwada, Nagpur – 440015, Maharashtra, India` |

---

## 2. Official Legal, Privacy, Grievance & Security Contacts

| Placeholder | Purpose | Current State |
|---|---|---|
| `[OFFICIAL_LEGAL_EMAIL]` | Formal legal notices under Terms & Conditions | `info@buildnestnagpur.com` and `contact@buildnestnagpur.com` exist on site; confirm which is official |
| `[PRIVACY_CONTACT_EMAIL]` | Privacy and DPDP data-rights requests (e.g. `privacy@buildnestnagpur.com`) | Not provisioned/confirmed |
| `[SECURITY_CONTACT_EMAIL]` | Responsible security disclosure (`/.well-known/security.txt`, e.g. `security@buildnestnagpur.com`) | `/.well-known/security.txt` currently uses `mailto:contact@buildnestnagpur.com` interim |
| `[GRIEVANCE_OFFICER_NAME]` | Designated Grievance Officer / Data Protection contact under DPDP Act, 2023 & IT Rules | Not present in repository |
| `[GRIEVANCE_OFFICER_EMAIL]` | Dedicated grievance email address | Not present in repository |
| `[GRIEVANCE_OFFICER_PHONE]` | Grievance Officer phone number | `+91 94247 08016` / `+91 93739 99978` are published studio numbers; confirm grievance designation |
| `[ACKNOWLEDGEMENT_TIMELINE]` & `[RESOLUTION_TIMELINE]` | Internal SLA & statutory grievance response timelines aligned with DPDP Rules, 2025 / IT Rules | Needs legal/owner confirmation |

---

## 3. Hosting, Infrastructure & Third-Party Service Providers

| Item | What Must Be Confirmed | Repository Evidence |
|---|---|---|
| `[HOSTING_PROVIDER_AND_REGION]` | Legal name of VPS/cloud hosting vendor, datacenter city/country, and DNS/CDN provider (if any) | `DEPLOYMENT.md` shows Ubuntu VPS IP `168.231.102.17`, but provider legal entity & region are undocumented |
| `[HOSTING_AND_EMAIL_PROVIDERS]` | Email hosting / SMTP provider used for `@buildnestnagpur.com` inboxes | MX / email host not in codebase |
| `[ANALYTICS_AND_TRACKING_PROVIDERS]` | Confirm no analytics/marketing tags are planned; if added later, consent banner & Cookie Policy update required | Zero analytics/tracking tools currently installed |
| `[SUBPROCESSOR_LIST_AND_REGIONS]` | Approved subprocessors for any SaaS/software product covered by the DPA | Not applicable to public static website; required if DPA is executed for software clients |

---

## 4. Commercial, SaaS & Contractual Scope

| Item | What Must Be Confirmed |
|---|---|
| `[SAAS_PLATFORM_SCOPE_AND_SUBSCRIPTION_TERMS]` | Confirm whether `buildnestnagpur.com` should reference a commercial SaaS product/subscription or remain strictly an architecture, interior & residential construction firm website |
| `[PAYMENT_CANCELLATION_AND_REFUND_POLICY]` | Confirm exact retainer, milestone, cancellation, and refund terms for client engagements / software subscriptions |
| `[DPA_SCHEDULE_DATA_CATEGORIES_AND_SUBJECTS]` | Confirm exact data categories & data subject classes if offering a customer-facing SaaS DPA |
| `[JURISDICTION_CITY_STATE]` | Confirm exclusive jurisdiction wording (expected: competent courts in Nagpur, Maharashtra, India) |
| `[EFFECTIVE_DATE]` | Official effective date of all 8 published policies |

---

## 5. Data Retention & Security Confirmations

| Placeholder | What Must Be Confirmed |
|---|---|
| `[RETENTION_PERIOD_ENQUIRIES]` | How long website/email/WhatsApp consultation leads are retained |
| `[RETENTION_PERIOD_CONTACT_RECORDS]` | How long prospect correspondence records are kept |
| `[RETENTION_PERIOD_TECHNICAL_LOGS]` | Nginx and PM2 access/error log rotation and retention window on the VPS |
| `[RETENTION_PERIOD_COMPLIANCE_RECORDS]` | Retention period for privacy/erasure/grievance logs |
| `[RETENTION_PERIOD_CONTRACT_AND_ACCOUNT_DATA]` | Retention period for signed client project contracts or SaaS accounts |
| `[INFRASTRUCTURE_ACCESS_CONTROLS]` | SSH key auth, MFA on GitHub/DNS/registrar/VPS, and admin roster |
| `[BACKUP_AND_RECOVERY_RPO_RTO]` | VPS snapshot frequency, off-site backup location, and tested recovery objectives |
| `[BREACH_NOTIFICATION_SLA]` | Contractual breach notification window for DPA customers (e.g., hours after confirmation) |

---

## 6. Pending Technical Integration Identified During Audit

1. **Enquiry Form Backend (`src/components/CTA.tsx` and `src/app/contact/page.tsx`):** Both consultation forms currently update client-side React state (`setSubmitted(true)`) and do **not** transmit data to an API endpoint, CRM, or email inbox. To capture website leads securely, implement a dedicated website API route or email relay (`POST /api/contact`) with rate limiting, server-side validation, spam protection, and `Cache-Control: private, no-store`—without creating any dependency on the internal Buildnest web-app backend.
2. **Framework & Dependency Security Patching:** `npm audit --omit=dev` identified 7 vulnerabilities (`next@16.2.10` critical/high advisories, `postcss`, `sharp`, `nanoid`, `source-map-js`, `baseline-browser-mapping`, `semver`). Schedule an owner-approved dependency upgrade and regression test.
