# Data Breach & Security Incident Response Procedure — Buildnest Website

**Scope:** Public website (`https://buildnestnagpur.com`) and associated enquiry/hosting infrastructure.  
**Last Updated:** December 28, 2026

> **Note:** Operational timelines, designated leads, and external escalation contacts marked in brackets must be confirmed by the Buildnest business owner.

---

## 1. Purpose

Establish a clear, repeatable response workflow if a security incident, unauthorized access, defacement, credential leak, or Personal Data Breach affects the Buildnest public website or website enquiry records.

---

## 2. Incident Roles (To Be Confirmed by Owner)

| Role | Assigned Owner |
|---|---|
| **Incident Lead** | `[INCIDENT_LEAD_NAME_AND_CONTACT]` |
| **Technical / Infrastructure Lead** | `[TECHNICAL_DEVOPS_CONTACT]` |
| **Grievance / Privacy Officer** | `[GRIEVANCE_OFFICER_NAME_AND_CONTACT]` |
| **Legal Counsel** | `[EXTERNAL_LEGAL_COUNSEL_IF_ANY]` |

---

## 3. Response Phases

### Phase 1: Detection & Triage
1. Receive alert via `/.well-known/security.txt`, hosting alerts, Nginx/PM2 logs, or user report.
2. Record discovery timestamp, affected URLs/systems, and initial indicators without altering forensic logs.
3. Classify severity (Website defacement / malware injection / VPS compromise / unauthorized disclosure of enquiry emails or logs).

### Phase 2: Containment
1. Isolate compromised VPS/PM2 instances or revoke compromised SSH keys, GitHub tokens, or DNS/domain credentials immediately.
2. If malicious code was introduced into the website bundle, roll back to the last known clean Git commit and rebuild (`npm ci && npm run build && pm2 reload ecosystem.config.js`).
3. Preserve Nginx, PM2, and auth logs for investigation.

### Phase 3: Assessment & Scope Determination
1. Determine whether any personal data (e.g., consultation enquiries, email correspondence, or IP/access logs) was accessed, exfiltrated, or altered.
2. Document root cause, attack vector, and affected data categories.

### Phase 4: Notification (DPDP Act, 2023 & CERT-In Considerations)
1. **Regulatory Notification:** Assess reporting obligations under:
   - **CERT-In Directions (2022):** Certain cyber security incidents (e.g., defacement, targeted scanning/intrusion, unauthorized access to IT systems) carry strict reporting windows (within 6 hours of noticing/being brought to notice) where applicable.
   - **DPDP Act, 2023 (Section 8(6)) & DPDP Rules, 2025:** Notify the Data Protection Board of India and affected Data Principals in the prescribed form and manner once relevant rules/enforcement provisions are in effect.
2. **DPA Customers (if applicable):** Notify any affected commercial software/SaaS customer per `[BREACH_NOTIFICATION_SLA]` in the Data Processing Agreement.

### Phase 5: Recovery & Post-Incident Review
1. Patch root-cause vulnerabilities (framework/dependency updates, rotated secrets, hardened Nginx/firewall rules).
2. Verify clean production build, security headers, and route integrity.
3. Update `SECURITY_CONTROLS.md` and `DATA_INVENTORY.md` with lessons learned.
