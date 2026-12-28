import Link from "next/link";
import LegalPageShell, { LegalSection, LegalTocItem } from "@/components/legal/LegalPageShell";
import { getLegalPageMeta, LEGAL_PLACEHOLDERS } from "@/data/legalData";
import { buildPageMetadata } from "@/lib/seo";

const meta = getLegalPageMeta("data-retention-policy");

export const metadata = buildPageMetadata({
  title: `${meta.title} | Buildnest`,
  description: meta.description,
  path: meta.href,
});

const sections: LegalTocItem[] = [
  { id: "principles", label: "1. Retention Principles" },
  { id: "schedule", label: "2. Retention Schedule by Data Category" },
  { id: "deletion", label: "3. Deletion, Erasure & Exceptions" },
  { id: "contact", label: "4. Retention Inquiries" },
];

export default function DataRetentionPolicyPage() {
  return (
    <LegalPageShell meta={meta} sections={sections}>
      <LegalSection id="principles" number="01" title="Data Retention Principles">
        <p>
          In accordance with data minimization and storage limitation principles under India&apos;s Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;),{" "}
          <strong>{LEGAL_PLACEHOLDERS.entityName}</strong> retains personal data only for as long as necessary to fulfil the purpose for which it was collected, or as required by applicable law.
        </p>
        <p>
          Where exact operational retention durations are still being finalized by business leadership, configurable placeholders are shown below and must be confirmed before final policy sign-off.
        </p>
      </LegalSection>

      <LegalSection id="schedule" number="02" title="Retention Categories & Configurable Schedules">
        <div className="overflow-x-auto rounded-xl border border-border-luxury">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-bg-luxury border-b border-border-luxury text-text-luxury">
                <th className="py-3 px-4 font-semibold">Record Category</th>
                <th className="py-3 px-4 font-semibold">Source / Context</th>
                <th className="py-3 px-4 font-semibold">Retention Period</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-luxury">
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Website Consultation Enquiries</td>
                <td className="py-3 px-4">Contact forms, email, phone, or WhatsApp enquiries</td>
                <td className="py-3 px-4 font-mono text-xs">[RETENTION_PERIOD_ENQUIRIES — Pending Owner Confirmation]</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Contact &amp; Correspondence Records</td>
                <td className="py-3 px-4">Active prospect and client correspondence</td>
                <td className="py-3 px-4 font-mono text-xs">[RETENTION_PERIOD_CONTACT_RECORDS — Pending Owner Confirmation]</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Marketing Subscriptions</td>
                <td className="py-3 px-4">Not currently active on this Website (no newsletter signup form exists)</td>
                <td className="py-3 px-4">N/A (until consent withdrawal if introduced later)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Technical &amp; Web Server Logs</td>
                <td className="py-3 px-4">Nginx / PM2 access and error logs on hosting VPS</td>
                <td className="py-3 px-4 font-mono text-xs">[RETENTION_PERIOD_TECHNICAL_LOGS — Pending Owner Confirmation]</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Consent &amp; Rights Request Records</td>
                <td className="py-3 px-4">Privacy, erasure, withdrawal, or grievance communications</td>
                <td className="py-3 px-4 font-mono text-xs">[RETENTION_PERIOD_COMPLIANCE_RECORDS — Pending Owner Confirmation]</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Customer Account &amp; Contract Data</td>
                <td className="py-3 px-4">Applicable only to separate client contracts or software/SaaS subscriptions</td>
                <td className="py-3 px-4 font-mono text-xs">[RETENTION_PERIOD_CONTRACT_AND_ACCOUNT_DATA — Per Agreement / Applicable Law]</td>
              </tr>
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection id="deletion" number="03" title="Secure Deletion, Erasure & Legal Exceptions">
        <p>
          Once the applicable retention period expires, or upon a valid erasure or consent-withdrawal request from a Data Principal, personal data is deleted or irreversibly anonymised unless continued retention is strictly required:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>To comply with a statutory or regulatory obligation under Indian law (such as tax, accounting, or court orders);</li>
          <li>For the establishment, exercise, or defence of legal claims;</li>
          <li>Where data exists solely in encrypted, rolling system backups until those backup cycles naturally overwrite.</li>
        </ul>
      </LegalSection>

      <LegalSection id="contact" number="04" title="Requesting Erasure">
        <p>
          To request deletion of personal data you previously shared with Buildnest, please visit our{" "}
          <Link href="/grievance-redressal" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Grievance Redressal &amp; Data Rights page
          </Link>{" "}
          or read our{" "}
          <Link href="/privacy-policy" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
