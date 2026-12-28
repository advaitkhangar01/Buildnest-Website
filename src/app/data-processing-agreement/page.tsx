import Link from "next/link";
import LegalPageShell, { LegalSection, LegalTocItem } from "@/components/legal/LegalPageShell";
import { getLegalPageMeta, LEGAL_PLACEHOLDERS } from "@/data/legalData";
import { buildPageMetadata } from "@/lib/seo";

const meta = getLegalPageMeta("data-processing-agreement");

export const metadata = buildPageMetadata({
  title: `${meta.title} | Buildnest`,
  description: meta.description,
  path: meta.href,
});

const sections: LegalTocItem[] = [
  { id: "roles", label: "1. Roles: Data Fiduciary vs. Data Processor" },
  { id: "scope-instructions", label: "2. Scope & Processing Instructions" },
  { id: "categories", label: "3. Data Categories & Data Subjects" },
  { id: "confidentiality", label: "4. Confidentiality & Personnel" },
  { id: "security", label: "5. Technical & Organisational Security" },
  { id: "subprocessors", label: "6. Subprocessors" },
  { id: "breach", label: "7. Personal Data Breach Notification" },
  { id: "assistance", label: "8. Data Principal Rights & Audit Cooperation" },
  { id: "transfers", label: "9. Cross-Border Data Transfers" },
  { id: "retention-termination", label: "10. Retention, Return & Deletion on Termination" },
];

export default function DataProcessingAgreementPage() {
  return (
    <LegalPageShell meta={meta} sections={sections}>
      <LegalSection id="roles" number="01" title="Distinction: Data Fiduciary vs. Data Processor">
        <p>
          This customer-facing draft Data Processing Agreement (&ldquo;DPA&rdquo;) forms part of any applicable written commercial or SaaS/software service agreement (&ldquo;Principal Agreement&rdquo;) entered into between{" "}
          <strong>{LEGAL_PLACEHOLDERS.entityName}</strong> (&ldquo;Buildnest&rdquo;) and a business customer (&ldquo;Customer&rdquo;), where Buildnest processes personal data on the Customer&apos;s behalf under the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;).
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-bg-luxury border border-border-luxury space-y-1.5">
            <h3 className="text-sm font-bold text-text-luxury">Buildnest as Data Fiduciary</h3>
            <p className="text-xs sm:text-[13px] leading-relaxed">
              Buildnest acts as a Data Fiduciary when determining the purpose and means of processing for its own operations—such as enquiries submitted on this public Website (<span className="font-mono">buildnestnagpur.com</span>), prospective client communications, billing administration, and legal compliance.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-bg-luxury border border-border-luxury space-y-1.5">
            <h3 className="text-sm font-bold text-text-luxury">Buildnest as Data Processor</h3>
            <p className="text-xs sm:text-[13px] leading-relaxed">
              Where a Customer uses a dedicated Buildnest software platform or digital service under a Principal Agreement and uploads or inputs personal data controlled by the Customer, the Customer acts as Data Fiduciary and Buildnest acts solely as a Data Processor on documented instructions.
            </p>
          </div>
        </div>
      </LegalSection>

      <LegalSection id="scope-instructions" number="02" title="Processing Purposes & Documented Instructions">
        <p>
          When acting as a Data Processor, Buildnest shall process Customer Personal Data solely:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>In accordance with the Customer&apos;s documented written instructions, including as configured through the applicable software or service features;</li>
          <li>To deliver, maintain, secure, and support the contracted services described in the Principal Agreement;</li>
          <li>As otherwise required by applicable Indian law (with prior notice to the Customer unless legally prohibited).</li>
        </ul>
      </LegalSection>

      <LegalSection id="categories" number="03" title="Categories of Personal Data & Data Principals">
        <p>
          The exact categories of personal data and Data Principals depend on the Customer&apos;s configuration and Principal Agreement, and must be confirmed in the applicable Order Form or Schedule:{" "}
          <span className="font-mono text-xs text-text-luxury">
            [DPA_SCHEDULE_DATA_CATEGORIES_AND_SUBJECTS — Pending Commercial Scope Confirmation]
          </span>
          . The public marketing website itself does not collect or process Customer-controlled operational datasets.
        </p>
      </LegalSection>

      <LegalSection id="confidentiality" number="04" title="Confidentiality of Processing">
        <p>
          Buildnest ensures that personnel authorized to process Customer Personal Data are bound by written confidentiality obligations (contractual or statutory) and receive guidance on handling personal data strictly on a least-privilege, need-to-know basis.
        </p>
      </LegalSection>

      <LegalSection id="security" number="05" title="Security Safeguards">
        <p>
          Buildnest implements reasonable technical and organisational safeguards commensurate with the nature of the processing and risk profile to protect against unauthorized access, alteration, disclosure, or destruction of personal data. Verifiable baseline practices are summarized on our{" "}
          <Link href="/information-security" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Information Security page
          </Link>
          , while product-specific controls for any commercial software environment are documented in the applicable Principal Agreement:{" "}
          <span className="font-mono text-xs text-text-luxury">[CONTRACTUAL_SECURITY_ANNEX — Pending Confirmation]</span>.
        </p>
      </LegalSection>

      <LegalSection id="subprocessors" number="06" title="Subprocessors">
        <p>
          Buildnest does not engage unauthorized subprocessors to process Customer Personal Data. Any approved infrastructure, hosting, communication, or support subprocessors utilized for a contracted service must be listed in a verified Subprocessor Register:{" "}
          <span className="font-mono text-xs text-text-luxury">
            [SUBPROCESSOR_LIST_AND_REGIONS — Pending Owner Confirmation]
          </span>
          . Buildnest imposes data protection obligations on any engaged subprocessor that are no less protective than those in this DPA.
        </p>
      </LegalSection>

      <LegalSection id="breach" number="07" title="Personal Data Breach Notification & Cooperation">
        <p>
          In the event Buildnest becomes aware of a confirmed Personal Data Breach affecting Customer Personal Data processed on the Customer&apos;s behalf, Buildnest will notify the Customer without undue delay (and within the contractual/statutory timeframe:{" "}
          <span className="font-mono text-xs text-text-luxury">[BREACH_NOTIFICATION_SLA — Pending Confirmation]</span>) and provide reasonable information and cooperation to assist the Customer in investigating, mitigating, and fulfilling regulatory or Data Principal notification obligations under the DPDP Act, 2023 and DPDP Rules, 2025.
        </p>
      </LegalSection>

      <LegalSection id="assistance" number="08" title="Data Rights Assistance & Audit Cooperation">
        <p>
          Taking into account the nature of processing, Buildnest will provide reasonable assistance to enable the Customer to respond to verified Data Principal requests for access, correction, updating, erasure, or grievance handling under applicable law.
        </p>
        <p>
          Upon reasonable advance written notice and subject to confidentiality safeguards, Buildnest will make available relevant documentation reasonably necessary to demonstrate compliance with this DPA and cooperate with mutually agreed compliance reviews.
        </p>
      </LegalSection>

      <LegalSection id="transfers" number="09" title="International Data Transfers">
        <p>
          Confirmed primary hosting location and any cross-border data processing locations:{" "}
          <span className="font-mono text-xs text-text-luxury">
            [HOSTING_REGION_AND_TRANSFER_MECHANISM — Pending Owner Confirmation]
          </span>
          . Where any transfer outside India occurs, it shall comply with applicable restrictions or notifications issued by the Central Government under Section 16 of the DPDP Act, 2023.
        </p>
      </LegalSection>

      <LegalSection id="retention-termination" number="10" title="Retention, Return & Deletion Upon Termination">
        <p>
          Upon termination or expiration of the Principal Agreement, and upon the Customer&apos;s written instruction, Buildnest will return or securely delete Customer Personal Data within the agreed transition period (
          <span className="font-mono text-xs text-text-luxury">[TERMINATION_DELETION_WINDOW — Pending Confirmation]</span>
          ), unless retention is required by applicable Indian law. See also our{" "}
          <Link href="/data-retention-policy" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Data Retention and Deletion Policy
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
