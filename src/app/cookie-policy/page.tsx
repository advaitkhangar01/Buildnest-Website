import Link from "next/link";
import LegalPageShell, { LegalSection, LegalTocItem } from "@/components/legal/LegalPageShell";
import { getLegalPageMeta, LEGAL_PLACEHOLDERS } from "@/data/legalData";
import { buildPageMetadata } from "@/lib/seo";

const meta = getLegalPageMeta("cookie-policy");

export const metadata = buildPageMetadata({
  title: `${meta.title} | Buildnest`,
  description: meta.description,
  path: meta.href,
});

const sections: LegalTocItem[] = [
  { id: "audit-summary", label: "1. Actual Storage & Cookie Audit" },
  { id: "inventory", label: "2. Technology Inventory Table" },
  { id: "third-party-maps", label: "3. Third-Party Embedded Content (Google Maps)" },
  { id: "consent-approach", label: "4. Why No Cookie Banner Is Displayed Today" },
  { id: "browser-controls", label: "5. Managing Browser & Device Settings" },
  { id: "updates", label: "6. Policy Updates & Contact" },
];

export default function CookiePolicyPage() {
  return (
    <LegalPageShell meta={meta} sections={sections}>
      <LegalSection id="audit-summary" number="01" title="Actual Storage & Cookie Audit Summary">
        <p>
          Buildnest believes in transparent reporting based on actual website behaviour. Based on a technical audit of the public website at{" "}
          <span className="font-mono text-text-luxury">{LEGAL_PLACEHOLDERS.websiteUrl}</span>:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>First-Party Cookies:</strong> The Buildnest website application does <strong>not</strong> set or read any first-party HTTP or JavaScript cookies.</li>
          <li><strong>Analytics &amp; Telemetry Scripts:</strong> No third-party analytics scripts (such as Google Analytics, Microsoft Clarity, or Mixpanel) are installed on this Website.</li>
          <li><strong>Marketing &amp; Advertising Pixels:</strong> No advertising pixels, retargeting tags, or cross-site tracking scripts (such as Meta Pixel or Google Ads conversion tags) are present.</li>
          <li><strong>Local Storage &amp; Session Storage:</strong> The Website does <strong>not</strong> write personal data or tracking identifiers to browser <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">localStorage</code> or <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">sessionStorage</code>.</li>
          <li><strong>Web Fonts:</strong> Typography assets (Avenir, Montserrat, and Oswald) are self-hosted and served from the Website&apos;s own domain via Next.js font optimization; browsers do not send font requests to external Google Font servers.</li>
        </ul>
      </LegalSection>

      <LegalSection id="inventory" number="02" title="Cookie & Browser Storage Inventory">
        <div className="overflow-x-auto rounded-xl border border-border-luxury">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-bg-luxury border-b border-border-luxury text-text-luxury">
                <th className="py-3 px-4 font-semibold">Technology Category</th>
                <th className="py-3 px-4 font-semibold">Current Status</th>
                <th className="py-3 px-4 font-semibold">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-luxury">
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Essential First-Party Cookies</td>
                <td className="py-3 px-4">None used</td>
                <td className="py-3 px-4">Public informational site operates statelessly without session cookies.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Analytics Cookies</td>
                <td className="py-3 px-4">None used</td>
                <td className="py-3 px-4">No analytics tools are currently loaded.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Marketing / Ad Cookies</td>
                <td className="py-3 px-4">None used</td>
                <td className="py-3 px-4">No ad pixels or remarketing scripts are loaded.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Local / Session Storage</td>
                <td className="py-3 px-4">None used</td>
                <td className="py-3 px-4">Form inputs live only in temporary in-memory React state during your page view.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Third-Party Map Embeds</td>
                <td className="py-3 px-4">Active (Google Maps)</td>
                <td className="py-3 px-4">Embedded map iframes on Home, Contact, and Architects in Nagpur pages.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection id="third-party-maps" number="03" title="Third-Party Embedded Content (Google Maps)">
        <p>
          To help prospective clients locate our Nagpur studio, pages at{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">/</code>,{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">/contact</code>, and{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">/architects-in-nagpur</code>{" "}
          display an embedded Google Maps{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">&lt;iframe&gt;</code>{" "}
          (<span className="font-mono text-xs text-text-luxury">maps.google.com</span> / <span className="font-mono text-xs text-text-luxury">www.google.com</span>).
        </p>
        <p>
          When these map frames load, your browser connects directly to Google servers, which may process technical metadata (such as IP address and browser headers) and set or read Google cookies according to Google&apos;s own Privacy Policy and Cookie Notice. Buildnest does not access or control cookies placed by Google.
        </p>
        <p>
          Outbound links to external services (such as WhatsApp, Instagram, Facebook, LinkedIn, or Google Maps directions) take you off the Buildnest Website to third-party platforms governed by their respective policies.
        </p>
      </LegalSection>

      <LegalSection id="consent-approach" number="04" title="Consent Approach & Future Tracking">
        <p>
          Because the Buildnest public Website does not currently deploy non-essential analytics, behavioural profiling, or marketing cookies, we do not display an intrusive cookie-consent popup that falsely implies optional tracking is running or mislabels trackers as essential.
        </p>
        <p>
          If Buildnest introduces optional analytics, marketing cookies, or third-party tracking scripts in the future, we will update this Cookie Policy and implement a compliant consent-management interface <strong>before</strong> any optional tracking scripts are activated—providing clear accept, reject, and granular preference controls, consent version/timestamp logging, and straightforward consent withdrawal.
        </p>
      </LegalSection>

      <LegalSection id="browser-controls" number="05" title="Managing Cookies in Your Browser">
        <p>
          You can block or delete third-party cookies (including cookies set by embedded third-party services) at any time using your web browser&apos;s privacy settings. Disabling third-party cookies will not prevent you from reading Buildnest&apos;s pages, though third-party map embeds may behave differently depending on your browser restrictions.
        </p>
      </LegalSection>

      <LegalSection id="updates" number="06" title="Policy Updates & Questions">
        <p>
          For questions about this Cookie and Storage Policy or to exercise your privacy rights, please review our{" "}
          <Link href="/privacy-policy" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Privacy Policy
          </Link>{" "}
          or contact us via our{" "}
          <Link href="/grievance-redressal" className="text-accent underline underline-offset-4 hover:text-text-luxury">
            Grievance Redressal page
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
