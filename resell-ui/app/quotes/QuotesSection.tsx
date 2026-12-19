"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AuthModal from "@/components/AuthModal";
import { type ApiQuoteItem, fetchQuotesByPhone } from "@/lib/api";
import { parseAuthPhone, saveAuthPhone, useAuthPhone } from "@/lib/auth";
import PhoneModelVisual from "../phones/[brand]/PhoneModelVisual";

const SCREEN_LABELS: Record<string, string> = {
  perfect: "Perfect",
  "minor-scratches": "Minor Scratches",
  cracked: "Cracked",
  "heavily-damaged": "Heavily Damaged",
};

const BATTERY_LABELS: Record<string, string> = {
  "above-85": "Above 85%",
  "70-85": "70% - 85%",
  "50-70": "50% - 70%",
  "below-50": "Below 50%",
};

export default function QuotesSection() {
  const authPhone = useAuthPhone();
  const [quotes, setQuotes] = useState<ApiQuoteItem[]>([]);
  const [loadedForPhone, setLoadedForPhone] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const isLoading = Boolean(authPhone && loadedForPhone !== authPhone && !errorMessage);

  useEffect(() => {
    if (!authPhone) return;

    let cancelled = false;
    const { countryCode, phoneNumber } = parseAuthPhone(authPhone);

    fetchQuotesByPhone(countryCode, phoneNumber)
      .then((data) => {
        if (!cancelled) {
          setQuotes(data);
          setErrorMessage("");
          setLoadedForPhone(authPhone);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setErrorMessage(
            error instanceof Error ? error.message : "Unable to load saved quotes right now.",
          );
          setLoadedForPhone(authPhone);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [authPhone]);

  const handleAuthSuccess = (phoneNumber: string) => {
    saveAuthPhone(phoneNumber);
    setIsAuthModalOpen(false);
  };

  return (
    <section className="relative py-12 lg:py-20">
      <AuthModal
        open={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      <div className="lg:container mx-auto px-4">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#425b50]"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-[#148c58] transition-colors hover:text-[#004832]"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
              <path d="M10.7 2.3a1 1 0 0 0-1.4 0l-7 7a1 1 0 0 0 1.4 1.4L4 10.4V17a1 1 0 0 0 1 1h3.5a.5.5 0 0 0 .5-.5V14a1 1 0 0 1 1-1h0a1 1 0 0 1 1 1v3.5a.5.5 0 0 0 .5.5H15a1 1 0 0 0 1-1v-6.6l.3.3a1 1 0 0 0 1.4-1.4l-7-7Z" />
            </svg>
            <span>Home</span>
          </Link>
          <span aria-hidden="true" className="text-[#8ba094]">›</span>
          <span className="font-medium text-[#2c4338]">My Quotes</span>
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#c9f0d9] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#075c3a]">
              Saved Valuations
            </span>
            <h1 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.04em] text-[#102820]">
              My Device Quotes
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#425b50] sm:text-base">
              {authPhone
                ? `Showing saved resale estimates for ${authPhone}.`
                : "Sign in with your mobile number to view your saved estimates."}
            </p>
          </div>

          <Link
            href="/phones"
            className="inline-flex items-center gap-2 rounded-full bg-[#004832] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#148c58] sm:text-sm"
          >
            <span>New Estimate</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {!authPhone ? (
          <div className="mt-8 rounded-3xl border border-[#dce9e1] bg-white p-8 text-center shadow-[0_12px_32px_rgba(16,40,32,0.06)] sm:p-12">
            <h2 className="text-lg font-bold text-[#102820] sm:text-xl">
              Sign in to access your quote history
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#4b6156]">
              Your saved device valuations are tied to your mobile number.
            </p>
            <button
              type="button"
              onClick={() => setIsAuthModalOpen(true)}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#004832] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#148c58]"
            >
              <span>Sign In with Mobile</span>
            </button>
          </div>
        ) : isLoading ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-44 animate-pulse rounded-2xl border border-[#e3eae5] bg-white/80"
              />
            ))}
          </div>
        ) : errorMessage ? (
          <div className="mt-8 rounded-2xl border border-[#fecaca] bg-white px-6 py-5 text-sm text-[#b91c1c]">
            {errorMessage}
          </div>
        ) : quotes.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-[#dce9e1] bg-white p-8 text-center shadow-[0_12px_32px_rgba(16,40,32,0.06)] sm:p-12">
            <h2 className="text-lg font-bold text-[#102820]">
              No saved quotes yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#4b6156]">
              Check your phone&apos;s resale value in 4 quick steps and it will appear here automatically.
            </p>
            <Link
              href="/phones"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#004832] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#148c58]"
            >
              <span>Estimate a Phone</span>
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {quotes.map((quote) => (
              <article
                key={quote.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#dce9e1] bg-white p-5 shadow-[0_8px_24px_rgba(16,40,32,0.05)] sm:flex-row sm:items-center sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-[#f4fbf6] p-2">
                    <PhoneModelVisual
                      imageUrl={quote.imageUrl}
                      name={quote.model ?? "Smartphone"}
                      finish="obsidian"
                      brandId={quote.brandSlug ?? "other"}
                      className="h-20 w-20"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#148c58]">
                      {quote.brand ?? "Phone"}
                    </p>
                    <h2 className="text-base font-bold text-[#102820] sm:text-lg">
                      {quote.model}
                    </h2>
                    {quote.variant && (
                      <p className="mt-0.5 text-xs font-medium text-[#425b50]">
                        {quote.variant}
                      </p>
                    )}
                    <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-medium text-[#2c4338]">
                      <span className="rounded-md bg-[#f1f5f3] px-2 py-0.5">
                        Screen: {SCREEN_LABELS[quote.screenCondition] ?? quote.screenCondition}
                      </span>
                      <span className="rounded-md bg-[#f1f5f3] px-2 py-0.5">
                        Battery: {BATTERY_LABELS[quote.batteryHealth] ?? quote.batteryHealth}
                      </span>
                      <span className="rounded-md bg-[#f1f5f3] px-2 py-0.5">
                        Box: {quote.hasBoxAndCharger ? "Yes" : "No"}
                      </span>
                      <span className="rounded-md bg-[#f1f5f3] px-2 py-0.5">
                        Bill: {quote.hasBill ? "Yes" : "No"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between border-t border-[#edf2ee] pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                  <div className="sm:text-right">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#546b5f]">
                      Estimated Value
                    </p>
                    <p className="text-2xl font-bold tracking-tight text-[#148c58]">
                      ₹{quote.estimatedPrice.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <p className="text-[11px] text-[#6d8076] sm:mt-2">
                    {new Date(quote.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
