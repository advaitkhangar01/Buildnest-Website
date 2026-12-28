import Link from "next/link";
import LegalPageShell, { LegalSection, LegalTocItem } from "@/components/legal/LegalPageShell";
import { getLegalPageMeta, LEGAL_PLACEHOLDERS } from "@/data/legalData";
import { buildPageMetadata } from "@/lib/seo";

const meta = getLegalPageMeta("terms-and-conditions");

export const metadata = buildPageMetadata({
  title: `${meta.title} | Buildnest`,
  description: meta.description,
  path: meta.href,
});

const sections: LegalTocItem[] = [
  { id: "scope", label: "1. Scope & Acceptance" },
  { id: "services", label: "2. Services & Product Descriptions" },
  { id: "accounts", label: "3. Accounts & Subscriptions" },
  { id: "responsibilities", label: "4. User Responsibilities & Acceptable Use" },
  { id: "ip", label: "5. Intellectual Property" },
  { id: "payments", label: "6. Payments, Cancellations & Refunds" },
  { id: "availability", label: "7. Availability & Third-Party Links" },
  { id: "liability", label: "8. Disclaimers & Limitation of Liability" },
  { id: "termination", label: "9. Suspension & Termination" },
  { id: "governing-law", label: "10. Governing Law & Amendments" },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell meta={meta} sections={sections}>
      <LegalSection id="scope" number="01" title="Scope & Acceptance of Terms">
        <p>
          These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the public website operated at{" "}
          <span className="font-mono text-text-luxury">{LEGAL_PLACEHOLDERS.websiteUrl}</span> (&ldquo;Website&rdquo;) by{" "}
          <strong>{LEGAL_PLACEHOLDERS.entityName}</strong> (&ldquo;Buildnest&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;).
        </p>
        <p>
          By accessing, browsing, or submitting an enquiry on this Website, you agree to be bound by these Terms and our{" "}
          <Link href="/privacy-policy" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/acceptable-use-policy" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Acceptable Use Policy
          </Link>
          . If you do not agree with these Terms, please discontinue use of the Website.
        </p>
      </LegalSection>

      <LegalSection id="services" number="02" title="Website Information & Service Descriptions">
        <p>
          The Website provides public information regarding Buildnest&apos;s architectural design, interior design, residential construction, project portfolio, editorial articles, and consultation channels, as well as general information where applicable regarding Buildnest&apos;s business or software offerings.
        </p>
        <p>
          Content published on this Website—including project visuals, cost ranges, timelines, architectural blogs, and service overviews—is for general informational purposes only and does not constitute a binding offer, architectural specification, engineering certification, or software service-level commitment. All architectural, construction, or software/SaaS engagements are governed solely by separate written agreements executed between Buildnest and the client.
        </p>
      </LegalSection>

      <LegalSection id="accounts" number="03" title="Accounts & Subscription Conditions">
        <p>
          The public Website does not currently offer self-service user account registration, online SaaS checkout, or public portal login. Where Buildnest provides access to any separate client portal, project management workspace, or SaaS/software service under a dedicated domain or contract, account provisioning, user permissions, and subscription terms are governed exclusively by the applicable commercial agreement, order form, or{" "}
          <Link href="/data-processing-agreement" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Data Processing Agreement
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection id="responsibilities" number="04" title="User Responsibilities & Acceptable Use">
        <p>When interacting with the Website, you agree to:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Provide accurate and truthful contact details when submitting consultation or enquiry requests;</li>
          <li>Use the Website only for lawful personal or business evaluation purposes;</li>
          <li>
            Refrain from any conduct prohibited under our{" "}
            <Link href="/acceptable-use-policy" className="text-accent underline underline-offset-4 hover:text-text-luxury">
              Acceptable Use Policy
            </Link>
            , including unauthorized scraping, automated abuse, or security probing.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="ip" number="05" title="Intellectual Property Ownership">
        <p>
          All content on this Website—including the Buildnest name, wordmark, logos, architectural photography, 3D elevation renders, drawings, layouts, editorial essays, source code, and visual design—is owned by or licensed to {LEGAL_PLACEHOLDERS.entityName} and is protected under applicable Indian copyright, trademark, and intellectual property laws.
        </p>
        <p>
          You may view, download, or print single copies of publicly available pages solely for personal, non-commercial evaluation of Buildnest&apos;s services. You may not reproduce, redistribute, modify, frame, republish, or commercially exploit any Website material without our prior written consent.
        </p>
      </LegalSection>

      <LegalSection id="payments" number="06" title="Payments, Cancellations & Refunds">
        <p>
          This public Website does not process online payments, deposits, or automated subscription billing. Any consultation fees, design retainers, construction milestone payments, software subscription fees, cancellations, or refund terms are defined solely in the specific written proposal, invoice, or contract executed with the client:{" "}
          <span className="font-mono text-xs text-text-luxury">
            [PAYMENT_CANCELLATION_AND_REFUND_POLICY — Pending Owner Confirmation]
          </span>
          .
        </p>
      </LegalSection>

      <LegalSection id="availability" number="07" title="Service Availability & Third-Party Services">
        <p>
          We aim to keep the Website accessible and accurate, but we do not warrant uninterrupted availability, error-free operation, or real-time completeness. We may suspend, update, or modify Website pages for maintenance or operational reasons without prior notice.
        </p>
        <p>
          The Website integrates or links to third-party services such as embedded Google Maps, WhatsApp messaging links, and social media platforms. Buildnest does not control and is not responsible for the availability, accuracy, security, or privacy practices of external third-party platforms.
        </p>
      </LegalSection>

      <LegalSection id="liability" number="08" title="Warranty Disclaimers & Limitation of Liability">
        <p>
          To the maximum extent permitted under applicable law in India, the Website and its informational content are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, whether express, implied, or statutory, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement.
        </p>
        <p>
          To the maximum extent permitted by law, {LEGAL_PLACEHOLDERS.entityName} shall not be liable for any indirect, incidental, consequential, special, or exemplary damages, or loss of data, revenue, or profits arising out of or in connection with your use of or inability to use this public Website. Nothing in these Terms limits liability that cannot lawfully be excluded under applicable Indian law.
        </p>
      </LegalSection>

      <LegalSection id="termination" number="09" title="Suspension & Termination">
        <p>
          We reserve the right to restrict, block, or terminate access to the Website (including via rate-limiting or IP-level security rules) if we reasonably believe a visitor is violating these Terms, our Acceptable Use Policy, or applicable law, or posing a security risk to our infrastructure.
        </p>
      </LegalSection>

      <LegalSection id="governing-law" number="10" title="Governing Law, Amendments & Contact">
        <p>
          These Terms are governed by and construed in accordance with the laws of India, including the Information Technology Act, 2000 and applicable consumer protection laws where relevant. Subject to applicable law, disputes arising exclusively out of these Website Terms shall be subject to the jurisdiction of{" "}
          <strong>{LEGAL_PLACEHOLDERS.jurisdiction}</strong>.
        </p>
        <p>
          We may revise these Terms from time to time by updating this page and its &ldquo;Last Updated&rdquo; date. For questions regarding these Terms, contact:
        </p>
        <div className="p-4 rounded-xl bg-bg-luxury border border-border-luxury text-sm space-y-1">
          <p className="font-semibold text-text-luxury">{LEGAL_PLACEHOLDERS.entityName}</p>
          <p>{LEGAL_PLACEHOLDERS.registeredAddress}</p>
          <p>
            Email:{" "}
            <a href={`mailto:${LEGAL_PLACEHOLDERS.generalEmail}`} className="text-accent underline">
              {LEGAL_PLACEHOLDERS.generalEmail}
            </a>{" "}
            | Phone: {LEGAL_PLACEHOLDERS.phonePrimary}
          </p>
        </div>
      </LegalSection>
    </LegalPageShell>
  );
}
