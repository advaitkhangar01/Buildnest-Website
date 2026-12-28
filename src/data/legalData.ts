export interface LegalPageMeta {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  lastUpdated: string;
  effectiveDate: string;
}

export const LEGAL_PLACEHOLDERS = {
  entityName: "[LEGAL_ENTITY_NAME — Pending Owner Confirmation]",
  registrationNumber: "[CIN / LLPIN / BUSINESS_REGISTRATION_NO — Pending Owner Confirmation]",
  registeredAddress:
    "[REGISTERED_OFFICE_ADDRESS — Confirm if identical to Studio Address: Plot No. 8, Panchtara Society, Behind Orivision Hospital, Manish Nagar, Somalwada, Nagpur – 440015, Maharashtra, India]",
  studioAddress:
    "Plot No. 8, Panchtara Society, Behind Orivision Hospital, Manish Nagar, Somalwada, Nagpur – 440015, Maharashtra, India",
  generalEmail: "info@buildnestnagpur.com",
  contactEmail: "contact@buildnestnagpur.com",
  privacyEmail: "[PRIVACY_CONTACT_EMAIL — e.g. privacy@buildnestnagpur.com]",
  securityEmail: "[SECURITY_CONTACT_EMAIL — e.g. security@buildnestnagpur.com]",
  grievanceOfficerName: "[GRIEVANCE_OFFICER_NAME — Pending Owner Designation]",
  grievanceOfficerEmail: "[GRIEVANCE_OFFICER_EMAIL — Pending Owner Confirmation]",
  grievanceOfficerPhone: "[GRIEVANCE_OFFICER_PHONE — Confirm +91 94247 08016 or dedicated line]",
  phonePrimary: "+91 94247 08016",
  phoneSecondary: "+91 93739 99978",
  jurisdiction: "[JURISDICTION_CITY_STATE — Expected: Competent Courts in Nagpur, Maharashtra, India]",
  effectiveDate: "[EFFECTIVE_DATE — Pending Owner Approval]",
  lastUpdated: "December 28, 2026",
  websiteUrl: "https://buildnestnagpur.com",
} as const;

export const LEGAL_PAGES: LegalPageMeta[] = [
  {
    slug: "terms-and-conditions",
    href: "/terms-and-conditions",
    title: "Terms and Conditions",
    shortTitle: "Terms & Conditions",
    eyebrow: "01 / Website & Service Terms",
    description:
      "Terms governing access to the Buildnest public website, consultation inquiries, intellectual property, disclaimers, and Indian governing law.",
    lastUpdated: LEGAL_PLACEHOLDERS.lastUpdated,
    effectiveDate: LEGAL_PLACEHOLDERS.effectiveDate,
  },
  {
    slug: "privacy-policy",
    href: "/privacy-policy",
    title: "Privacy Policy",
    shortTitle: "Privacy Policy",
    eyebrow: "02 / DPDP Act 2023 Notice",
    description:
      "How Buildnest collects, uses, stores, and protects personal data submitted through the public website in alignment with India's DPDP Act, 2023.",
    lastUpdated: LEGAL_PLACEHOLDERS.lastUpdated,
    effectiveDate: LEGAL_PLACEHOLDERS.effectiveDate,
  },
  {
    slug: "cookie-policy",
    href: "/cookie-policy",
    title: "Cookie and Storage Policy",
    shortTitle: "Cookie Policy",
    eyebrow: "03 / Cookies & Browser Storage",
    description:
      "Transparent disclosure of cookies, local storage, session storage, and third-party embedded map behaviour on the Buildnest public website.",
    lastUpdated: LEGAL_PLACEHOLDERS.lastUpdated,
    effectiveDate: LEGAL_PLACEHOLDERS.effectiveDate,
  },
  {
    slug: "data-processing-agreement",
    href: "/data-processing-agreement",
    title: "Data Processing Agreement",
    shortTitle: "Data Processing Agreement",
    eyebrow: "04 / Customer & SaaS DPA",
    description:
      "Draft Data Processing Agreement distinguishing Buildnest's role as Data Fiduciary for website inquiries and Data Processor for customer-controlled platform data.",
    lastUpdated: LEGAL_PLACEHOLDERS.lastUpdated,
    effectiveDate: LEGAL_PLACEHOLDERS.effectiveDate,
  },
  {
    slug: "information-security",
    href: "/information-security",
    title: "Information Security Policy",
    shortTitle: "Information Security",
    eyebrow: "05 / Technical & Organisational Controls",
    description:
      "Overview of verifiable security practices, transport protections, header hardening, vulnerability handling, and security reporting for the Buildnest website.",
    lastUpdated: LEGAL_PLACEHOLDERS.lastUpdated,
    effectiveDate: LEGAL_PLACEHOLDERS.effectiveDate,
  },
  {
    slug: "data-retention-policy",
    href: "/data-retention-policy",
    title: "Data Retention and Deletion Policy",
    shortTitle: "Data Retention",
    eyebrow: "06 / Retention & Erasure",
    description:
      "Principles and configurable retention schedules for website enquiries, technical server logs, consent records, and deletion workflows.",
    lastUpdated: LEGAL_PLACEHOLDERS.lastUpdated,
    effectiveDate: LEGAL_PLACEHOLDERS.effectiveDate,
  },
  {
    slug: "grievance-redressal",
    href: "/grievance-redressal",
    title: "Grievance Redressal & Data Rights",
    shortTitle: "Grievance Redressal",
    eyebrow: "07 / Rights & Redressal",
    description:
      "How to submit privacy inquiries, data correction or erasure requests, consent withdrawals, and formal grievances to Buildnest.",
    lastUpdated: LEGAL_PLACEHOLDERS.lastUpdated,
    effectiveDate: LEGAL_PLACEHOLDERS.effectiveDate,
  },
  {
    slug: "acceptable-use-policy",
    href: "/acceptable-use-policy",
    title: "Acceptable Use Policy",
    shortTitle: "Acceptable Use Policy",
    eyebrow: "08 / Permitted & Prohibited Conduct",
    description:
      "Rules governing acceptable use, prohibited interference, automated scraping, unauthorized security testing, and content standards on Buildnest.",
    lastUpdated: LEGAL_PLACEHOLDERS.lastUpdated,
    effectiveDate: LEGAL_PLACEHOLDERS.effectiveDate,
  },
];

export function getLegalPageMeta(slug: string): LegalPageMeta {
  const page = LEGAL_PAGES.find((item) => item.slug === slug);
  if (!page) {
    throw new Error(`Unknown legal page slug: ${slug}`);
  }
  return page;
}
