"use client";

import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { useConsent } from "@/context/ConsentContext";

export default function ManagePreferencesButton() {
  const { openPreferences } = useConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-text-luxury text-bg-luxury text-xs font-bold uppercase tracking-wider hover:bg-accent hover:text-white transition-colors cursor-pointer"
    >
      <SlidersHorizontal className="w-3.5 h-3.5" />
      <span>Manage Cookie &amp; Embed Preferences</span>
    </button>
  );
}
