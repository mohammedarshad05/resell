"use client";

import { useSyncExternalStore } from "react";

const AUTH_STORAGE_KEY = "resell_user_phone";
const AUTH_CHANGE_EVENT = "resell-auth-change";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === AUTH_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
  };
}

function getSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(AUTH_STORAGE_KEY);
}

function getServerSnapshot(): string | null {
  return null;
}

export function useAuthPhone(): string | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function saveAuthPhone(phoneNumber: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(AUTH_STORAGE_KEY, phoneNumber);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function clearAuthPhone() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function parseAuthPhone(fullPhone: string): {
  countryCode: string;
  phoneNumber: string;
} {
  const trimmed = fullPhone.trim();
  const match = trimmed.match(/^(\+\d+)\s*(.+)$/);
  if (match) {
    return {
      countryCode: match[1],
      phoneNumber: match[2].replace(/\D/g, ""),
    };
  }
  return {
    countryCode: "+91",
    phoneNumber: trimmed.replace(/\D/g, ""),
  };
}
