import Link from "next/link";
import LegalPageShell, { LegalSection, LegalTocItem } from "@/components/legal/LegalPageShell";
import { getLegalPageMeta, LEGAL_PLACEHOLDERS } from "@/data/legalData";
import { buildPageMetadata } from "@/lib/seo";

const meta = getLegalPageMeta("acceptable-use-policy");

export const metadata = buildPageMetadata({
  title: `${meta.title} | Buildnest`,
  description: meta.description,
  path: meta.href,
});

const sections: LegalTocItem[] = [
  { id: "purpose", label: "1. Purpose & Scope" },
  { id: "prohibited-conduct", label: "2. Prohibited Activities" },
  { id: "security-testing", label: "3. Unauthorized Security Testing" },
  { id: "content-standards", label: "4. Enquiry & Communication Standards" },
  { id: "enforcement", label: "5. Enforcement & Reporting" },
];

export default function AcceptableUsePolicyPage() {
  return (
    <LegalPageShell meta={meta} sections={sections}>
      <LegalSection id="purpose" number="01" title="Purpose & Scope">
        <p>
          This Acceptable Use Policy (&ldquo;AUP&rdquo;) sets out the rules governing acceptable conduct when accessing or interacting with the Buildnest public website (<span className="font-mono text-text-luxury">{LEGAL_PLACEHOLDERS.websiteUrl}</span>) and any related Buildnest online services or contact channels. This AUP supplements our{" "}
          <Link href="/terms-and-conditions" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Terms and Conditions
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection id="prohibited-conduct" number="02" title="Prohibited Use & Misuse">
        <p>You must not use this Website or its contact channels to:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Unlawful Activity:</strong> Violate any applicable Indian or international law, regulation, or third-party legal right;</li>
          <li><strong>Unauthorized Access:</strong> Attempt to gain unauthorized access to any server, administrative route, API, account, or underlying infrastructure;</li>
          <li><strong>Service Disruption:</strong> Launch denial-of-service (DoS/DDoS) attacks, flood forms with automated spam, or impose an unreasonable load on our hosting infrastructure;</li>
          <li><strong>Malicious Payloads:</strong> Transmit or inject malware, malicious scripts, XSS payloads, SQL/command injection attempts, or deceptive links;</li>
          <li><strong>Unauthorized Scraping &amp; Harvesting:</strong> Use automated bots, scrapers, or crawlers to harvest contact details, copy portfolio photography/architectural assets, or mirror the Website contrary to <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">robots.txt</code> or copyright notices;</li>
          <li><strong>Impersonation &amp; Fraud:</strong> Impersonate Buildnest, Rohan Shahoo, our employees, or third parties, or submit false or misleading project enquiries.</li>
        </ul>
      </LegalSection>

      <LegalSection id="security-testing" number="03" title="Security Testing Without Authorization">
        <p>
          You must not perform automated vulnerability scanning, penetration testing, port scanning, or exploitation against Buildnest&apos;s systems without prior written authorization from {LEGAL_PLACEHOLDERS.entityName}.
        </p>
        <p>
          If you discover a security vulnerability through ordinary, passive observation, please report it responsibly in accordance with our{" "}
          <Link href="/information-security" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Information Security Policy
          </Link>{" "}
          and{" "}
          <a href="/.well-known/security.txt" className="text-accent underline underline-offset-4 hover:text-text-luxury font-mono text-xs">
            /.well-known/security.txt
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="content-standards" number="04" title="Harmful Content & Enquiry Conduct">
        <p>
          Communications submitted via our consultation forms or direct channels must not contain defamatory, obscene, harassing, threatening, discriminatory, or infringing material, or unsolicited commercial spam.
        </p>
      </LegalSection>

      <LegalSection id="enforcement" number="05" title="Enforcement & Reporting Abuse">
        <p>
          Buildnest reserves the right to block IP addresses or user agents, discard abusive submissions, terminate access to services, and report unlawful activity to relevant authorities without prior notice where necessary to protect our users and infrastructure.
        </p>
        <p>
          To report suspected abuse or violations of this AUP, please email{" "}
          <a href={`mailto:${LEGAL_PLACEHOLDERS.contactEmail}`} className="text-accent underline">
            {LEGAL_PLACEHOLDERS.contactEmail}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
