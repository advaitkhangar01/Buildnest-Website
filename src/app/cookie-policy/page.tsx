import Link from "next/link";
import LegalPageShell, { LegalSection, LegalTocItem } from "@/components/legal/LegalPageShell";
import ManagePreferencesButton from "@/components/legal/ManagePreferencesButton";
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
  { id: "third-party-maps", label: "3. Consent-Gated Google Maps Embeds" },
  { id: "consent-controls", label: "4. Managing & Withdrawing Consent" },
  { id: "browser-controls", label: "5. Managing Browser & Device Settings" },
  { id: "updates", label: "6. Policy Updates & Contact" },
];

export default function CookiePolicyPage() {
  return (
    <LegalPageShell meta={meta} sections={sections}>
      <LegalSection id="audit-summary" number="01" title="Actual Storage & Cookie Audit Summary">
        <p>
          Buildnest documents only the storage and third-party technologies actually present on the public website at{" "}
          <span className="font-mono text-text-luxury">{LEGAL_PLACEHOLDERS.websiteUrl}</span>:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>First-Party Cookies:</strong> The Buildnest website application does <strong>not</strong> set or read any first-party HTTP or JavaScript cookies.</li>
          <li><strong>Analytics &amp; Telemetry Scripts:</strong> No third-party analytics scripts (such as Google Analytics, Microsoft Clarity, or Mixpanel) are installed on this Website.</li>
          <li><strong>Marketing &amp; Advertising Pixels:</strong> No advertising pixels, retargeting tags, or cross-site tracking scripts (such as Meta Pixel or Google Ads conversion tags) are present.</li>
          <li><strong>Essential Consent Preference Storage:</strong> When you make a choice on the Cookie &amp; Embed banner or Preferences dialog, your choice (policy version, timestamp, and whether optional Google Maps embeds are allowed) is saved in browser <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">localStorage</code> under <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">buildnest_consent_v1</code>. No personal data or tracking identifiers are stored there.</li>
          <li><strong>Session Storage:</strong> Not used by the Website.</li>
          <li><strong>Web Fonts:</strong> Typography assets (Avenir, Montserrat, and Oswald) are self-hosted and served from the Website&apos;s own domain via Next.js font optimization; browsers do not send font requests to external Google Font servers.</li>
        </ul>
      </LegalSection>

      <LegalSection id="inventory" number="02" title="Cookie & Browser Storage Inventory">
        <div className="overflow-x-auto rounded-xl border border-border-luxury">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-bg-luxury border-b border-border-luxury text-text-luxury">
                <th className="py-3 px-4 font-semibold">Technology / Key</th>
                <th className="py-3 px-4 font-semibold">Classification</th>
                <th className="py-3 px-4 font-semibold">Purpose &amp; Behaviour</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-luxury">
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">
                  <code className="font-mono text-xs">buildnest_consent_v1</code> (localStorage)
                </td>
                <td className="py-3 px-4">Essential Preference</td>
                <td className="py-3 px-4">Stores your consent decision (<code className="font-mono text-xs">version</code>, <code className="font-mono text-xs">timestamp</code>, <code className="font-mono text-xs">thirdPartyMaps</code>) only after you accept, reject, or save preferences.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Third-Party Map Embeds (Google Maps)</td>
                <td className="py-3 px-4">Optional (Consent Required)</td>
                <td className="py-3 px-4">Blocked by default on Home, Contact, and Architects in Nagpur pages until you accept optional embeds. May set Google cookies when loaded.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Analytics Cookies</td>
                <td className="py-3 px-4">Not Installed</td>
                <td className="py-3 px-4">No analytics tools are currently loaded on this Website.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Marketing / Ad Cookies</td>
                <td className="py-3 px-4">Not Installed</td>
                <td className="py-3 px-4">No ad pixels or remarketing scripts are loaded.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-text-luxury">Session Storage</td>
                <td className="py-3 px-4">Not Used</td>
                <td className="py-3 px-4">Form inputs live only in temporary in-memory React state during your page view.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection id="third-party-maps" number="03" title="Consent-Gated Third-Party Embeds (Google Maps)">
        <p>
          Pages at{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">/</code>,{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">/contact</code>, and{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">/architects-in-nagpur</code>{" "}
          offer an interactive Google Maps{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">&lt;iframe&gt;</code>{" "}
          (<span className="font-mono text-xs text-text-luxury">maps.google.com</span> / <span className="font-mono text-xs text-text-luxury">www.google.com</span>).
        </p>
        <p>
          Because Google Maps is an optional third-party embed that sends technical request metadata (such as your IP address and browser user-agent) to Google and may set or read Google cookies under Google&apos;s Privacy Policy, Buildnest does <strong>not</strong> load the map iframe until you explicitly accept optional embeds (either in the Cookie &amp; Embed banner, Preferences modal, or by clicking &ldquo;Load Google Map&rdquo; on the map card).
        </p>
        <p>
          Outbound links to external services (such as WhatsApp, Instagram, Facebook, LinkedIn, or Google Maps directions) take you off the Buildnest Website to third-party platforms governed by their respective policies.
        </p>
      </LegalSection>

      <LegalSection id="consent-controls" number="04" title="Accepting, Rejecting & Withdrawing Consent">
        <p>
          You can accept optional embeds, reject them, adjust your preferences, or withdraw consent completely at any time using the button below or the <strong>Cookie Preferences</strong> link in the footer on every page. Withdrawing consent removes{" "}
          <code className="px-1 py-0.5 bg-bg-luxury border border-border-luxury rounded text-xs font-mono">buildnest_consent_v1</code>{" "}
          from your browser and immediately disables third-party map embeds.
        </p>
        <div className="pt-1">
          <ManagePreferencesButton />
        </div>
      </LegalSection>

      <LegalSection id="browser-controls" number="05" title="Managing Cookies in Your Browser">
        <p>
          You can also clear site storage or block third-party cookies at any time using your web browser&apos;s privacy settings. Rejecting optional embeds or blocking third-party cookies will not prevent you from reading any Buildnest page or submitting consultation enquiries.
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
