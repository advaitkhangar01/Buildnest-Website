"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { CONSENT_POLICY_VERSION, useConsent } from "@/context/ConsentContext";

export default function CookieConsentBanner() {
  const {
    consent,
    hasDecided,
    mapsAllowed,
    isHydrated,
    isPreferencesOpen,
    openPreferences,
    closePreferences,
    acceptAll,
    rejectOptional,
    updateMapsConsent,
    withdrawConsent,
  } = useConsent();

  const [draftMaps, setDraftMaps] = useState(false);

  const handleOpenPreferences = () => {
    setDraftMaps(mapsAllowed);
    openPreferences();
  };

  useEffect(() => {
    if (!isPreferencesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePreferences();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPreferencesOpen, closePreferences]);

  if (!isHydrated) {
    return null;
  }

  return (
    <>
      {!hasDecided && !isPreferencesOpen && (
        <aside
          aria-label="Cookie and Third-Party Embed Consent"
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-lg z-50 rounded-2xl bg-white border border-border-luxury shadow-3d-lg p-5 text-text-luxury"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-bg-luxury border border-border-luxury flex items-center justify-center text-primary shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="space-y-2 flex-1">
              <h2 className="text-sm font-bold text-text-luxury">
                Cookies &amp; Third-Party Embed Preferences
              </h2>
              <p className="text-xs text-muted-luxury leading-relaxed">
                Buildnest sets <strong>no</strong> analytics or advertising cookies. Optional third-party Google Maps embeds remain disabled until you consent. Read our{" "}
                <Link href="/cookie-policy" className="text-accent underline underline-offset-2 hover:text-text-luxury">
                  Cookie Policy
                </Link>{" "}
                and{" "}
                <Link href="/privacy-policy" className="text-accent underline underline-offset-2 hover:text-text-luxury">
                  Privacy Policy
                </Link>
                .
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="px-4 py-2 rounded-xl bg-text-luxury text-bg-luxury text-[11px] font-bold uppercase tracking-wider hover:bg-accent hover:text-white transition-colors cursor-pointer"
                >
                  Accept Optional
                </button>
                <button
                  type="button"
                  onClick={rejectOptional}
                  className="px-4 py-2 rounded-xl bg-bg-luxury border border-border-luxury text-text-luxury text-[11px] font-bold uppercase tracking-wider hover:border-text-luxury transition-colors cursor-pointer"
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  onClick={handleOpenPreferences}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-semibold text-accent hover:text-text-luxury transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Preferences</span>
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {isPreferencesOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-prefs-title"
        >
          <div className="w-full max-w-lg rounded-2xl sm:rounded-3xl bg-white border border-border-luxury shadow-3d-lg p-6 sm:p-7 space-y-5 text-text-luxury max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-border-luxury">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-accent block">
                  Privacy &amp; Storage Controls
                </span>
                <h2 id="cookie-prefs-title" className="text-lg sm:text-xl font-bold text-text-luxury mt-0.5">
                  Cookie &amp; Embed Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={closePreferences}
                aria-label="Close preferences"
                className="p-2 rounded-xl border border-border-luxury text-muted-luxury hover:text-text-luxury hover:border-text-luxury transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {/* Essential */}
              <div className="p-4 rounded-2xl bg-bg-luxury border border-border-luxury space-y-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-text-luxury">
                    Essential Site Delivery &amp; Consent Record
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-600/20">
                    Always Active
                  </span>
                </div>
                <p className="text-xs text-muted-luxury leading-relaxed">
                  No first-party tracking or advertising cookies are used. Your consent preference is saved locally in your browser so your choice is remembered.
                </p>
              </div>

              {/* Optional Third-Party Maps */}
              <div className="p-4 rounded-2xl bg-white border border-border-luxury space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="toggle-maps-consent" className="text-sm font-bold text-text-luxury cursor-pointer">
                    Optional Third-Party Map Embeds (Google Maps)
                  </label>
                  <input
                    id="toggle-maps-consent"
                    type="checkbox"
                    checked={draftMaps}
                    onChange={(e) => setDraftMaps(e.target.checked)}
                    className="w-4 h-4 accent-[#A66B3D] cursor-pointer"
                  />
                </div>
                <p className="text-xs text-muted-luxury leading-relaxed">
                  Allows loading interactive Google Maps frames on Home, Contact, and Architects in Nagpur pages. When enabled, Google receives technical request data and may set Google cookies.
                </p>
              </div>

              {/* Analytics & Marketing (None active) */}
              <div className="p-4 rounded-2xl bg-bg-luxury/60 border border-border-luxury/70 space-y-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-text-luxury">
                    Analytics &amp; Marketing Trackers
                  </span>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white border border-border-luxury text-muted-luxury">
                    Not Installed
                  </span>
                </div>
                <p className="text-xs text-muted-luxury leading-relaxed">
                  This website does not load Google Analytics, Meta Pixel, or advertising trackers.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-bg-luxury border border-border-luxury text-[11px] font-mono text-muted-luxury space-y-1">
              <div>Policy Version: {consent?.version ?? CONSENT_POLICY_VERSION}</div>
              <div>
                Recorded Choice:{" "}
                {consent
                  ? `Maps ${consent.thirdPartyMaps ? "Accepted" : "Rejected"} (${new Date(consent.timestamp).toLocaleString("en-IN")})`
                  : "Not yet saved"}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-luxury">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => updateMapsConsent(draftMaps)}
                  className="px-4 py-2.5 rounded-xl bg-text-luxury text-bg-luxury text-xs font-bold uppercase tracking-wider hover:bg-accent hover:text-white transition-colors cursor-pointer"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={rejectOptional}
                  className="px-4 py-2.5 rounded-xl bg-bg-luxury border border-border-luxury text-text-luxury text-xs font-bold uppercase tracking-wider hover:border-text-luxury transition-colors cursor-pointer"
                >
                  Reject Optional
                </button>
              </div>

              {hasDecided && (
                <button
                  type="button"
                  onClick={withdrawConsent}
                  className="text-xs font-semibold text-muted-luxury hover:text-text-luxury underline underline-offset-2 cursor-pointer"
                >
                  Withdraw Consent
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
