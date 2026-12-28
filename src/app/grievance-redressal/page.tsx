import Link from "next/link";
import LegalPageShell, { LegalSection, LegalTocItem } from "@/components/legal/LegalPageShell";
import GrievanceRequestHelper from "@/components/legal/GrievanceRequestHelper";
import { getLegalPageMeta, LEGAL_PLACEHOLDERS } from "@/data/legalData";
import { buildPageMetadata } from "@/lib/seo";

const meta = getLegalPageMeta("grievance-redressal");

export const metadata = buildPageMetadata({
  title: `${meta.title} | Buildnest`,
  description: meta.description,
  path: meta.href,
});

const sections: LegalTocItem[] = [
  { id: "rights-overview", label: "1. Privacy & Data Rights Requests" },
  { id: "request-assistant", label: "2. Prepare a Request" },
  { id: "resolution-process", label: "3. Acknowledgement & Resolution Process" },
  { id: "officer", label: "4. Designated Grievance Contact" },
];

export default function GrievanceRedressalPage() {
  return (
    <LegalPageShell meta={meta} sections={sections}>
      <LegalSection id="rights-overview" number="01" title="Privacy Requests & Grievance Submission">
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) and Information Technology rules, individuals whose personal data is processed by Buildnest as a Data Fiduciary may submit requests or complaints regarding:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Access:</strong> Obtaining a summary of personal data processed and processing activities;</li>
          <li><strong>Correction &amp; Updating:</strong> Correcting inaccurate, incomplete, or outdated contact details;</li>
          <li><strong>Erasure:</strong> Requesting deletion of personal data no longer needed for its original purpose, subject to statutory retention exceptions;</li>
          <li><strong>Consent Withdrawal:</strong> Withdrawing previously given consent for communications or enquiries;</li>
          <li><strong>Grievances:</strong> Reporting concerns about data handling, response delays, or website compliance.</li>
        </ul>
      </LegalSection>

      <LegalSection id="request-assistant" number="02" title="Prepare & Submit Your Request">
        <p>
          You may submit a request directly by emailing our Grievance / Privacy contact or by using the local request helper below to draft a structured message. We may ask for reasonable verification so we do not disclose or delete someone else&apos;s records.
        </p>
        <GrievanceRequestHelper />
      </LegalSection>

      <LegalSection id="resolution-process" number="03" title="Acknowledgement & Resolution Process">
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Submission &amp; Logging:</strong> Send your request with sufficient detail (your name, the email/phone used during your enquiry, and the action requested).
          </li>
          <li>
            <strong>Acknowledgement:</strong> We aim to acknowledge receipt within{" "}
            <span className="font-mono text-xs text-text-luxury">[ACKNOWLEDGEMENT_TIMELINE — Pending Confirmation]</span>.
          </li>
          <li>
            <strong>Verification &amp; Review:</strong> Our designated representative verifies your identity/request scope and checks relevant communication records.
          </li>
          <li>
            <strong>Resolution:</strong> A written response or confirmation of action taken will be issued within{" "}
            <span className="font-mono text-xs text-text-luxury">[RESOLUTION_TIMELINE — Pending Confirmation, aligned with DPDP Rules 2025 / IT Rules]</span>.
          </li>
          <li>
            <strong>Escalation:</strong> If you remain dissatisfied with our grievance resolution, you may pursue remedies available under applicable Indian law, including approaching the Data Protection Board of India once operationalized under the DPDP Act, 2023.
          </li>
        </ol>
      </LegalSection>

      <LegalSection id="officer" number="04" title="Designated Grievance Officer Contact">
        <div className="p-4 sm:p-5 rounded-2xl bg-bg-luxury border border-border-luxury text-sm space-y-1.5">
          <p><strong>Entity:</strong> {LEGAL_PLACEHOLDERS.entityName}</p>
          <p><strong>Designated Grievance Officer:</strong> {LEGAL_PLACEHOLDERS.grievanceOfficerName}</p>
          <p>
            <strong>Grievance Email:</strong> {LEGAL_PLACEHOLDERS.grievanceOfficerEmail}{" "}
            <span className="text-xs text-muted-luxury">
              (interim published contact:{" "}
              <a href={`mailto:${LEGAL_PLACEHOLDERS.contactEmail}`} className="text-accent underline">
                {LEGAL_PLACEHOLDERS.contactEmail}
              </a>
              )
            </span>
          </p>
          <p><strong>Phone:</strong> {LEGAL_PLACEHOLDERS.grievanceOfficerPhone}</p>
          <p><strong>Postal Address:</strong> {LEGAL_PLACEHOLDERS.studioAddress}</p>
        </div>
        <p className="text-xs text-muted-luxury pt-1">
          See also our{" "}
          <Link href="/privacy-policy" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/data-retention-policy" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Data Retention and Deletion Policy
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
