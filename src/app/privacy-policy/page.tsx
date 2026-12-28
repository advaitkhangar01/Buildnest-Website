import Link from "next/link";
import LegalPageShell, { LegalSection, LegalTocItem } from "@/components/legal/LegalPageShell";
import { getLegalPageMeta, LEGAL_PLACEHOLDERS } from "@/data/legalData";
import { buildPageMetadata } from "@/lib/seo";

const meta = getLegalPageMeta("privacy-policy");

export const metadata = buildPageMetadata({
  title: `${meta.title} | Buildnest`,
  description: meta.description,
  path: meta.href,
});

const sections: LegalTocItem[] = [
  { id: "overview", label: "1. Scope & Website vs. Software Distinction" },
  { id: "data-collected", label: "2. Personal Data Collected on This Website" },
  { id: "purpose-basis", label: "3. Purposes & Lawful Basis (DPDP Act 2023)" },
  { id: "sharing", label: "4. Data Sharing & Third-Party Services" },
  { id: "storage-security", label: "5. Storage, Hosting & Security" },
  { id: "retention", label: "6. Retention & Deletion" },
  { id: "rights", label: "7. Your Rights & Consent Withdrawal" },
  { id: "children", label: "8. Children's Personal Data" },
  { id: "grievance", label: "9. Grievance Officer & Contact" },
  { id: "updates", label: "10. Updates to This Policy" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell meta={meta} sections={sections}>
      <LegalSection id="overview" number="01" title="Scope & Website vs. Software Distinction">
        <p>
          This Privacy Policy explains how <strong>{LEGAL_PLACEHOLDERS.entityName}</strong> (&ldquo;Buildnest&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal data when you visit our public website at{" "}
          <span className="font-mono text-text-luxury">{LEGAL_PLACEHOLDERS.websiteUrl}</span> (&ldquo;Website&rdquo;) in accordance with the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;), the Digital Personal Data Protection Rules, 2025 (subject to applicable commencement and phased enforcement timelines), and the Information Technology Act, 2000.
        </p>
        <p>
          <strong>Important Distinction:</strong> This Policy applies strictly to the public Buildnest website. This public website does <strong>not</strong> host user accounts, employee portals, payroll systems, attendance tracking, accounting ledgers, or internal project management databases. Where Buildnest operates a separate internal or customer-facing software/SaaS application under a distinct domain and commercial contract, personal data processed inside that application is governed by the applicable customer contract and our{" "}
          <Link href="/data-processing-agreement" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Data Processing Agreement
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection id="data-collected" number="02" title="Personal Data Collected on This Website">
        <p>Depending on how you interact with this Website, the following categories of information may be processed:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Contact &amp; Consultation Enquiry Forms:</strong> On our{" "}
            <Link href="/contact" className="text-accent underline underline-offset-4 hover:text-text-luxury">
              Contact page
            </Link>{" "}
            and homepage consultation section, fields include your full name, phone number, email address, project location, requested service type, indicative investment budget range, and project vision/timeline notes.{" "}
            <em>Technical Implementation Note:</em> Currently, the public website forms operate in the browser without a connected server-side database or automated email relay; once a dedicated enquiry endpoint is configured, submitted details will be transmitted to Buildnest&apos;s consultation team strictly for responding to your enquiry.
          </li>
          <li>
            <strong>Direct Communications:</strong> If you contact us voluntarily via telephone (<span className="font-mono text-text-luxury">{LEGAL_PLACEHOLDERS.phonePrimary}</span>), email (<span className="font-mono text-text-luxury">{LEGAL_PLACEHOLDERS.contactEmail}</span> / <span className="font-mono text-text-luxury">{LEGAL_PLACEHOLDERS.generalEmail}</span>), or WhatsApp click-to-chat links, we receive the contact details and message content you choose to share.
          </li>
          <li>
            <strong>Technical &amp; Server Log Data:</strong> When your browser requests pages from our web server and reverse proxy, standard technical metadata—such as IP address, browser user-agent, requested URL, HTTP status, and timestamp—may be processed temporarily for security, availability, and diagnostics.
          </li>
          <li>
            <strong>Embedded Map Requests:</strong> Pages containing embedded Google Maps frames (<span className="font-mono text-text-luxury">/</span>, <span className="font-mono text-text-luxury">/contact</span>, and <span className="font-mono text-text-luxury">/architects-in-nagpur</span>) cause your browser to connect directly to Google&apos;s map servers, which receive standard technical request data under Google&apos;s own privacy terms.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="purpose-basis" number="03" title="Purposes & Lawful Basis of Processing">
        <p>We process personal data collected through this Website only for specific, lawful, and transparent purposes:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Responding to your architectural, interior design, or residential construction consultation enquiries;</li>
          <li>Providing requested project estimates, scheduling meetings, and communicating regarding potential engagements;</li>
          <li>Operating, securing, and protecting the Website against abuse, denial-of-service attempts, and unauthorized access;</li>
          <li>Complying with applicable legal, regulatory, and grievance-redressal obligations in India.</li>
        </ul>
        <p>
          Where required under the DPDP Act, 2023, processing relies on your free, specific, informed, and unambiguous consent (for example, when you voluntarily submit an enquiry or initiate direct contact) or applicable statutory grounds such as certain legitimate uses and legal compliance obligations.
        </p>
      </LegalSection>

      <LegalSection id="sharing" number="04" title="Data Sharing & Service Providers">
        <p>
          Buildnest does <strong>not</strong> sell, rent, or trade your personal data to third-party data brokers or advertisers. Personal information you submit or send to us may be accessed or processed only by:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Authorized Buildnest principals, architects, and administrative personnel strictly on a need-to-know basis to handle your enquiry;</li>
          <li>
            Essential website hosting, reverse-proxy, and email communication providers (<span className="font-mono text-xs text-text-luxury">[HOSTING_AND_EMAIL_PROVIDERS — Pending Owner Confirmation]</span>);
          </li>
          <li>Third-party platforms you explicitly choose to interact with (such as Google Maps embeds or WhatsApp links);</li>
          <li>Competent law enforcement or regulatory authorities where disclosure is mandated by Indian law.</li>
        </ul>
      </LegalSection>

      <LegalSection id="storage-security" number="05" title="Data Storage, Hosting & Security">
        <p>
          Our Website infrastructure is served over encrypted transport (HTTPS/TLS in production) and hardened with HTTP security headers, strict frame protections, and minimal client-side data handling. This Website does not store enquiry data in browser{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">localStorage</code> or{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">sessionStorage</code>, nor does it load third-party analytics trackers. Only your cookie/embed consent choice (version, timestamp, and map embed preference) is stored in <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">localStorage</code> under <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">buildnest_consent_v1</code> once you choose.
        </p>
        <p>
          Confirmed hosting provider and server region details:{" "}
          <span className="font-mono text-xs text-text-luxury">[HOSTING_PROVIDER_AND_REGION — Pending Owner Confirmation]</span>. For technical controls, see our{" "}
          <Link href="/information-security" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Information Security Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection id="retention" number="06" title="Data Retention & Deletion">
        <p>
          We retain personal data only for as long as necessary to fulfil the purpose for which it was collected, manage ongoing communications, or meet applicable legal requirements. For full details and configurable retention schedules, please review our{" "}
          <Link href="/data-retention-policy" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Data Retention and Deletion Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection id="rights" number="07" title="Your Rights & Consent Withdrawal">
        <p>
          Subject to applicable provisions and enforcement timelines of the DPDP Act, 2023 and DPDP Rules, 2025, you may exercise the following rights in respect of your personal data processed by Buildnest as a Data Fiduciary:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Right to Access Information:</strong> Request a summary of your personal data being processed and processing activities;</li>
          <li><strong>Right to Correction &amp; Updating:</strong> Request correction of inaccurate, incomplete, or outdated personal data;</li>
          <li><strong>Right to Erasure:</strong> Request deletion of personal data no longer necessary for the stated purpose, subject to statutory retention obligations;</li>
          <li><strong>Right to Withdraw Consent:</strong> Withdraw previously granted consent at any time with prospective effect;</li>
          <li><strong>Right to Grievance Redressal &amp; Nomination:</strong> Raise a complaint with our Grievance Officer or nominate another individual to exercise rights on your behalf as provided under law.</li>
        </ul>
        <p>
          You can prepare and submit a request through our{" "}
          <Link href="/grievance-redressal" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Grievance Redressal &amp; Data Rights page
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection id="children" number="08" title="Children's Personal Data">
        <p>
          This Website is intended for adults and property/business decision-makers seeking architectural, interior, and construction services. We do not knowingly collect personal data from children under 18 years of age. If you believe a minor has provided personal information to us without verifiable parental or lawful guardian consent, please contact us immediately so we can delete such information.
        </p>
      </LegalSection>

      <LegalSection id="grievance" number="09" title="Grievance Contact">
        <p>
          For privacy questions, rights requests, or grievances under the DPDP Act, 2023 or IT Act, 2000, please contact our designated representative:
        </p>
        <div className="p-4 rounded-xl bg-bg-luxury border border-border-luxury text-sm space-y-1">
          <p><strong>Grievance Officer:</strong> {LEGAL_PLACEHOLDERS.grievanceOfficerName}</p>
          <p><strong>Email:</strong> {LEGAL_PLACEHOLDERS.grievanceOfficerEmail} (or interim contact: {LEGAL_PLACEHOLDERS.contactEmail})</p>
          <p><strong>Phone:</strong> {LEGAL_PLACEHOLDERS.grievanceOfficerPhone}</p>
          <p><strong>Address:</strong> {LEGAL_PLACEHOLDERS.studioAddress}</p>
        </div>
      </LegalSection>

      <LegalSection id="updates" number="10" title="Policy Updates">
        <p>
          We may update this Privacy Policy periodically to reflect operational, technical, or regulatory changes. Updates will be posted on this page with an updated &ldquo;Last Updated&rdquo; date.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
