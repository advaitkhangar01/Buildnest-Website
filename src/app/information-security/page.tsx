import Link from "next/link";
import LegalPageShell, { LegalSection, LegalTocItem } from "@/components/legal/LegalPageShell";
import { getLegalPageMeta, LEGAL_PLACEHOLDERS } from "@/data/legalData";
import { buildPageMetadata } from "@/lib/seo";

const meta = getLegalPageMeta("information-security");

export const metadata = buildPageMetadata({
  title: `${meta.title} | Buildnest`,
  description: meta.description,
  path: meta.href,
});

const sections: LegalTocItem[] = [
  { id: "scope", label: "1. Security Scope & Commitments" },
  { id: "access-control", label: "2. Access Control" },
  { id: "data-protection", label: "3. Data Protection & Encryption" },
  { id: "secure-dev", label: "4. Secure Development & Web Hardening" },
  { id: "vulnerability", label: "5. Vulnerability Management" },
  { id: "backup-incident", label: "6. Backup, Recovery & Incident Response" },
  { id: "third-parties", label: "7. Third-Party Service Management" },
  { id: "security-contact", label: "8. Security Contact & Disclosure" },
];

export default function InformationSecurityPage() {
  return (
    <LegalPageShell meta={meta} sections={sections}>
      <LegalSection id="scope" number="01" title="Security Scope & Verifiable Practices">
        <p>
          Buildnest is committed to protecting the confidentiality, integrity, and availability of the public website at{" "}
          <span className="font-mono text-text-luxury">{LEGAL_PLACEHOLDERS.websiteUrl}</span> and any enquiry data entrusted to us. This page documents our verifiable technical practices and operational security commitments without claiming unverified third-party certifications.
        </p>
        <p>
          <strong>Certification Notice:</strong> Buildnest does not claim ISO/IEC 27001 or SOC 2 certification on this Website unless and until an accredited audit certificate is obtained and published.
        </p>
      </LegalSection>

      <LegalSection id="access-control" number="02" title="Access Control">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Administrative access to the Website&apos;s source repository, server environment, and deployment infrastructure is restricted to authorized personnel;</li>
          <li>The public Website exposes no administrative login panel, internal database console, or internal operational modules;</li>
          <li>Operational access controls and multi-factor authentication practices for hosting and domain accounts:{" "}
            <span className="font-mono text-xs text-text-luxury">[INFRASTRUCTURE_ACCESS_CONTROLS — Pending Owner Verification]</span>.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="data-protection" number="03" title="Data Protection & Encryption Practices">
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Transport Encryption:</strong> Production traffic is configured to be served over HTTPS/TLS via Nginx reverse proxy and Let&apos;s Encrypt certificates;</li>
          <li><strong>Minimized Data Surface:</strong> The public Website repository contains no SQL/NoSQL customer database, minimizing exposure of stored personal data on the public web tier;</li>
          <li><strong>No URL Exposure:</strong> Forms and helpers avoid placing personal information into query string parameters or public browser storage.</li>
        </ul>
      </LegalSection>

      <LegalSection id="secure-dev" number="04" title="Secure Development & Website Hardening">
        <p>The Website codebase incorporates the following verifiable security measures:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>TypeScript strict mode compilation and ESLint static analysis checks prior to production builds;</li>
          <li>Framework fingerprint removal (<code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">poweredByHeader: false</code>) and production browser source maps disabled by default;</li>
          <li>HTTP security response headers configured in Next.js, including <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">Content-Security-Policy</code>, <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">X-Content-Type-Options: nosniff</code>, <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">Referrer-Policy</code>, <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">X-Frame-Options</code>, and <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">Permissions-Policy</code>;</li>
          <li>External outbound links opening in new tabs use <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">rel=&quot;noopener noreferrer&quot;</code>;</li>
          <li>No environment secrets or private API keys are exposed in client-side bundles.</li>
        </ul>
      </LegalSection>

      <LegalSection id="vulnerability" number="05" title="Vulnerability Management">
        <p>
          Buildnest periodically reviews package dependencies using <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">npm audit</code> and evaluates framework security advisories before deploying updates. Our responsible vulnerability reporting channel is published at{" "}
          <a href="/.well-known/security.txt" className="text-accent underline underline-offset-4 hover:text-text-luxury font-mono text-xs">
            /.well-known/security.txt
          </a>
          .
        </p>
        <p>
          Unauthorized automated vulnerability scanning, stress testing, or exploitation of live systems is prohibited under our{" "}
          <Link href="/acceptable-use-policy" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Acceptable Use Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection id="backup-incident" number="06" title="Backup, Recovery & Incident Response">
        <p>
          Website source code is version-controlled in Git, enabling rapid rollback of application releases. Server-level snapshot backups, log retention, and disaster-recovery procedures are maintained by operations:{" "}
          <span className="font-mono text-xs text-text-luxury">[BACKUP_AND_RECOVERY_RPO_RTO — Pending Owner Confirmation]</span>.
        </p>
        <p>
          If a security incident or Personal Data Breach occurs, Buildnest follows a structured containment, investigation, remediation, and regulatory/affected-party notification procedure aligned with CERT-In guidelines and the DPDP Act, 2023.
        </p>
      </LegalSection>

      <LegalSection id="third-parties" number="07" title="Third-Party Service Management">
        <p>
          The public Website limits third-party runtime integrations to embedded Google Maps frames and outbound social/messaging links. External origins allowed in our Content Security Policy are scoped to required map and self-hosted resources.
        </p>
      </LegalSection>

      <LegalSection id="security-contact" number="08" title="Security Contact">
        <p>
          If you discover a potential security issue affecting <span className="font-mono text-text-luxury">buildnestnagpur.com</span>, please report it responsibly to:
        </p>
        <div className="p-4 rounded-xl bg-bg-luxury border border-border-luxury text-sm space-y-1">
          <p><strong>Security Contact:</strong> {LEGAL_PLACEHOLDERS.securityEmail} (interim: <a href={`mailto:${LEGAL_PLACEHOLDERS.contactEmail}`} className="text-accent underline">{LEGAL_PLACEHOLDERS.contactEmail}</a>)</p>
          <p><strong>Security.txt:</strong> <a href="/.well-known/security.txt" className="text-accent underline font-mono text-xs">https://buildnestnagpur.com/.well-known/security.txt</a></p>
        </div>
      </LegalSection>
    </LegalPageShell>
  );
}
