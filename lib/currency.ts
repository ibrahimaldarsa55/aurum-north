"use client";

import { useSyncExternalStore } from "react";
import { currencies, defaultCurrency, type Currency } from "./pricing";

/**
 * The visitor's chosen currency, shared by every price on the site.
 *
 * - Saved in localStorage so it survives page changes and return visits.
 * - Every storage read and write is wrapped in try/catch: if storage is blocked
 *   (private mode, strict privacy settings), the choice still works for the
 *   current visit and the site never breaks.
 * - The server always renders the default currency; the saved choice is applied
 *   right after hydration (useSyncExternalStore handles this without mismatches).
 */

const STORAGE_KEY = "aurum-currency";

let current: Currency | null = null;
const listeners = new Set<() => void>();

function isCurrency(v: unknown): v is Currency {
  return typeof v === "string" && (currencies as readonly string[]).includes(v);
}

function readStored(): Currency {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (isCurrency(v)) return v;
  } catch {
    // Storage blocked — fall back to the default.
  }
  return defaultCurrency;
}

function getSnapshot(): Currency {
  if (current === null) current = readStored();
  return current;
}

function getServerSnapshot(): Currency {
  return defaultCurrency;
}

function notify() {
  listeners.forEach((l) => l());
}

function onStorage(e: StorageEvent) {
  // Keep other open tabs in sync.
  if (e.key === STORAGE_KEY || e.key === null) {
    current = null;
    notify();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function setCurrency(next: Currency) {
  if (!isCurrency(next) || next === current) return;
  current = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage blocked — the choice still applies for this visit.
  }
  notify();
}

/** The currently selected currency. Re-renders when the visitor switches. */
export function useCurrency(): Currency {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
