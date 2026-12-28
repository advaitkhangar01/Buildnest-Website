"use client";

import React, { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { LEGAL_PLACEHOLDERS } from "@/data/legalData";

const REQUEST_TYPES = [
  "Access / Summary of Personal Data",
  "Correction or Updating of Personal Data",
  "Erasure / Deletion of Personal Data",
  "Withdrawal of Consent",
  "Privacy or Data Protection Grievance",
  "Other Legal / Compliance Inquiry",
] as const;

export default function GrievanceRequestHelper() {
  const [requestType, setRequestType] = useState<string>(REQUEST_TYPES[0]);
  const [fullName, setFullName] = useState("");
  const [contactDetail, setContactDetail] = useState("");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  const formattedBody = [
    `Request Category: ${requestType}`,
    `Full Name: ${fullName || "[Your Full Name]"}`,
    `Contact Email / Phone: ${contactDetail || "[Your Email or Phone Number]"}`,
    `Website Reference: ${LEGAL_PLACEHOLDERS.websiteUrl}`,
    "",
    "Request Details:",
    details || "[Please describe your request, relevant dates, or inquiry context.]",
  ].join("\n");

  const mailtoHref = `mailto:${LEGAL_PLACEHOLDERS.contactEmail}?subject=${encodeURIComponent(
    `[Buildnest Privacy / Grievance Request] ${requestType}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-4 rounded-2xl border border-border-luxury bg-bg-luxury p-5 sm:p-6 space-y-4">
      <div>
        <h3 className="text-base font-bold text-text-luxury">
          Prepare a Privacy or Grievance Request
        </h3>
        <p className="text-xs sm:text-[13px] text-muted-luxury mt-1 leading-relaxed">
          This helper formats your request locally in your browser without transmitting or storing personal information on our servers or in page URLs. Once prepared, send it via your email client or copy the text.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label
            htmlFor="gr-type"
            className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5"
          >
            Request Type
          </label>
          <select
            id="gr-type"
            value={requestType}
            onChange={(e) => setRequestType(e.target.value)}
            className="w-full rounded-xl bg-white border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury focus:outline-none focus:border-accent"
          >
            {REQUEST_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="gr-name"
            className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5"
          >
            Your Name
          </label>
          <input
            id="gr-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Ananya Deshmukh"
            className="w-full rounded-xl bg-white border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury placeholder:text-muted-luxury/60 focus:outline-none focus:border-accent"
          />
        </div>

        <div>
          <label
            htmlFor="gr-contact"
            className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5"
          >
            Email or Phone Used Previously
          </label>
          <input
            id="gr-contact"
            type="text"
            value={contactDetail}
            onChange={(e) => setContactDetail(e.target.value)}
            placeholder="e.g. name@example.com"
            className="w-full rounded-xl bg-white border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury placeholder:text-muted-luxury/60 focus:outline-none focus:border-accent"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="gr-details"
            className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5"
          >
            Details of Your Request
          </label>
          <textarea
            id="gr-details"
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Describe the information you wish to access, correct, delete, or the concern you are raising."
            className="w-full rounded-xl bg-white border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury placeholder:text-muted-luxury/60 focus:outline-none focus:border-accent resize-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <a
          href={mailtoHref}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-text-luxury text-bg-luxury text-xs font-bold uppercase tracking-wider hover:bg-accent hover:text-white transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span>Open in Email Client</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-border-luxury text-text-luxury text-xs font-bold uppercase tracking-wider hover:border-accent hover:text-accent transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? "Copied Request Text" : "Copy Request Text"}</span>
        </button>
      </div>
    </div>
  );
}
