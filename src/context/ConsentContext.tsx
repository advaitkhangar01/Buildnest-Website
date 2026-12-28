"use client";

import React, { createContext, useCallback, useContext, useState, useSyncExternalStore } from "react";

export const CONSENT_STORAGE_KEY = "buildnest_consent_v1";
export const CONSENT_POLICY_VERSION = "2026-12-28";

export interface ConsentRecord {
  version: string;
  timestamp: string;
  essential: true;
  thirdPartyMaps: boolean;
}

interface ConsentContextValue {
  consent: ConsentRecord | null;
  hasDecided: boolean;
  mapsAllowed: boolean;
  isHydrated: boolean;
  isPreferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  rejectOptional: () => void;
  updateMapsConsent: (allowed: boolean) => void;
  withdrawConsent: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedParsed: ConsentRecord | null = null;

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function readStoredConsent(): ConsentRecord | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = null;
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      typeof parsed.version === "string" &&
      typeof parsed.timestamp === "string" &&
      typeof parsed.thirdPartyMaps === "boolean"
    ) {
      cachedParsed = {
        version: parsed.version,
        timestamp: parsed.timestamp,
        essential: true,
        thirdPartyMaps: parsed.thirdPartyMaps,
      };
      return cachedParsed;
    }
    cachedParsed = null;
    return null;
  } catch {
    cachedRaw = null;
    cachedParsed = null;
    return null;
  }
}

function subscribeToConsent(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_STORAGE_KEY || event.key === null) {
      callback();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getServerSnapshot(): ConsentRecord | null {
  return null;
}

function subscribeHydration() {
  return () => {};
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const consent = useSyncExternalStore(
    subscribeToConsent,
    readStoredConsent,
    getServerSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  const persistConsent = useCallback((thirdPartyMaps: boolean) => {
    if (typeof window === "undefined") return;
    const record: ConsentRecord = {
      version: CONSENT_POLICY_VERSION,
      timestamp: new Date().toISOString(),
      essential: true,
      thirdPartyMaps,
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota / private-mode write errors gracefully
    }
    cachedRaw = undefined;
    notifyListeners();
  }, []);

  const acceptAll = useCallback(() => {
    persistConsent(true);
    setIsPreferencesOpen(false);
  }, [persistConsent]);

  const rejectOptional = useCallback(() => {
    persistConsent(false);
    setIsPreferencesOpen(false);
  }, [persistConsent]);

  const updateMapsConsent = useCallback(
    (allowed: boolean) => {
      persistConsent(allowed);
      setIsPreferencesOpen(false);
    },
    [persistConsent]
  );

  const withdrawConsent = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      cachedRaw = undefined;
      notifyListeners();
    }
    setIsPreferencesOpen(false);
  }, []);

  const openPreferences = useCallback(() => setIsPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setIsPreferencesOpen(false), []);

  const hasDecided = consent !== null;
  const mapsAllowed = consent?.thirdPartyMaps === true;

  return (
    <ConsentContext.Provider
      value={{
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
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within ConsentProvider");
  }
  return ctx;
}
