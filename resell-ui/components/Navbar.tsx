"use client";

import Link from "next/link";
import { useState } from "react";
import { clearAuthPhone, saveAuthPhone, useAuthPhone } from "@/lib/auth";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const authPhone = useAuthPhone();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleAuthSuccess = (phoneNumber: string) => {
    saveAuthPhone(phoneNumber);
    setIsAuthModalOpen(false);
  };

  return (
    <>
      <header className="pointer-events-none sticky top-0 z-50 -mb-[78px] pt-5">
        <div className="lg:container mx-auto px-4">
          <div className="pointer-events-auto flex h-[58px] items-center justify-between rounded-full border border-[#102820]/[0.06] bg-white/90 px-5 shadow-[0_8px_28px_rgba(16,40,32,0.08)] backdrop-blur-md sm:px-7">
            <Link
              href="/"
              aria-label="Resell home"
              className="flex items-center gap-2 text-[19px] font-bold tracking-tight text-[#102820]"
            >
              <span className="relative flex h-5 w-5 items-center justify-center">
                <span className="absolute left-0 top-1 h-3 w-3 rounded-[3px] bg-[#148c58]" />
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-[3px] bg-[#8ddbb2]" />
              </span>
              resell
            </Link>

            <nav
              aria-label="Main navigation"
              className="flex items-center gap-3 text-[11px] font-medium text-[#102820] sm:gap-8 sm:text-sm"
            >
              <Link href="/categories" className="transition hover:text-[#148c58]">
                Categories
              </Link>
              <Link href="/#how-it-works" className="hidden transition hover:text-[#148c58] sm:block">
                How It Works
              </Link>
              <span
                aria-disabled="true"
                title="My Quotes will be available soon"
                className="hidden cursor-not-allowed text-[#102820]/45 sm:block"
              >
                My Quotes
              </span>
              {authPhone ? (
                <div className="flex items-center gap-2">
                  <span className="hidden items-center gap-1.5 rounded-full bg-[#e9f8ef] px-3 py-1.5 text-[11px] font-semibold text-[#075c3a] sm:inline-flex sm:text-xs">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#148c58]" />
                    <span>{authPhone}</span>
                  </span>
                  <button
                    type="button"
                    onClick={clearAuthPhone}
                    className="cursor-pointer rounded-full border border-[#dce6df] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#2c4338] transition-colors hover:border-[#148c58] hover:text-[#004832] sm:px-4 sm:text-xs"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsAuthModalOpen(true)}
                  className="cursor-pointer rounded-full bg-[#003d2e] px-4 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#148c58] sm:px-5 sm:text-xs"
                >
                  Sign In
                </button>
              )}
            </nav>
          </div>
        </div>
      </header>

      <AuthModal
        open={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
}
