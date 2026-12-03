"use client";

import Link from "next/link";
import { useState } from "react";
import type { PhoneModelItem } from "../../models";
import PhoneModelPlaceholder from "../PhoneModelPlaceholder";

interface PhoneVariantSectionProps {
  brandId: string;
  brandName: string;
  model: PhoneModelItem;
}

function formatModelDisplayName(brandName: string, modelName: string): string {
  const lowerModel = modelName.toLowerCase();
  const lowerBrand = brandName.toLowerCase();
  if (
    brandName === "Other" ||
    lowerModel.startsWith(lowerBrand) ||
    lowerModel.startsWith("iphone") ||
    lowerModel.startsWith("pixel") ||
    lowerModel.startsWith("galaxy") ||
    lowerModel.startsWith("moto") ||
    lowerModel.startsWith("cmf")
  ) {
    return modelName;
  }
  return `${brandName} ${modelName}`;
}

export default function PhoneVariantSection({
  brandId,
  brandName,
  model,
}: PhoneVariantSectionProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [exactValueRequested, setExactValueRequested] = useState(false);

  const selectedVariant =
    model.variants.find((item) => item.id === selectedVariantId) ?? null;

  const displayName = formatModelDisplayName(brandName, model.name);
  const titleWithVariant = selectedVariant
    ? `${displayName} (${selectedVariant.label})`
    : displayName;

  const handleSelectVariant = (variantId: string) => {
    setSelectedVariantId(variantId);
    setExactValueRequested(false);
  };

  return (
    <section className="relative py-12 lg:py-20">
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
          <Link
            href="/phones"
            className="font-medium text-[#148c58] transition-colors hover:text-[#004832]"
          >
            Phones
          </Link>
          <span aria-hidden="true" className="text-[#8ba094]">›</span>
          <Link
            href={`/phones/${brandId}`}
            className="font-medium text-[#148c58] transition-colors hover:text-[#004832]"
          >
            {brandName}
          </Link>
          <span aria-hidden="true" className="text-[#8ba094]">›</span>
          <span className="font-medium text-[#2c4338]">{model.name}</span>
        </nav>

        {/* Step Badge + Progress Bar */}
        <div className="mb-4 flex flex-wrap items-center gap-3.5">
          <span className="inline-flex items-center rounded-full bg-[#c9f0d9] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#075c3a]">
            Step 3 of 4 — Select Variant
          </span>
          <div aria-label="Step 3 of 4" className="flex items-center gap-1.5">
            <span className="h-1 w-10 rounded-full bg-[#148c58] sm:w-12" />
            <span className="h-1 w-10 rounded-full bg-[#148c58] sm:w-12" />
            <span className="h-1 w-10 rounded-full bg-[#148c58] sm:w-12" />
            <span className="h-1 w-10 rounded-full bg-[#dce6df] sm:w-12" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.04em] text-[#102820]">
          Sell Old {titleWithVariant}
        </h1>

        {/* Variant & Market Resale Card */}
        <div className="mt-7 rounded-3xl border border-[#dce9e1] bg-white p-6 shadow-[0_12px_32px_rgba(16,40,32,0.06)] sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[0.42fr_0.58fr] lg:gap-12">
            {/* Left Phone Showcase */}
            <div className="flex items-center justify-center rounded-2xl bg-[#f4fbf6] p-8 sm:p-10">
              <PhoneModelPlaceholder
                variant={model.variant}
                brandId={brandId}
                className="h-44 w-52 sm:h-52 sm:w-60"
              />
            </div>

            {/* Right Variant Selection & Valuation */}
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#102820] sm:text-2xl">
                {titleWithVariant}
              </h2>
              <p className="mt-1.5 text-xs font-medium text-[#148c58]">
                Instant market estimate · Free doorstep pickup
              </p>

              {/* Choose a Variant Box */}
              <div className="mt-5 rounded-2xl border border-[#8fdab3] bg-[#f4fbf6] p-4 sm:p-5">
                <p className="text-sm font-semibold text-[#102820]">
                  Choose a variant
                </p>
                <div
                  role="radiogroup"
                  aria-label={`Storage variants for ${displayName}`}
                  className="mt-3 flex flex-wrap gap-3"
                >
                  {model.variants.map((variant) => {
                    const isSelected = selectedVariantId === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectVariant(variant.id)}
                        className={`inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40 ${
                          isSelected
                            ? "border-[#148c58] bg-white text-[#004832] shadow-[0_4px_12px_rgba(20,140,88,0.12)]"
                            : "border-[#dce6df] bg-white text-[#273b31] hover:border-[#36ad74]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                            isSelected
                              ? "border-[#148c58] bg-[#148c58]"
                              : "border-[#b8c8be] bg-white"
                          }`}
                        >
                          {isSelected && (
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          )}
                        </span>
                        <span>{variant.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Market Resale Estimate */}
              {selectedVariant && (
                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52665b]">
                    Get Upto
                  </p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-[#148c58] sm:text-4xl">
                    ₹{selectedVariant.resaleValue.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-1 text-xs text-[#546b5f]">
                    Estimated peak market value for {selectedVariant.label} in flawless condition
                  </p>
                </div>
              )}

              {/* Get Exact Value CTA */}
              <div className="mt-6">
                <button
                  type="button"
                  disabled={!selectedVariant}
                  onClick={() => setExactValueRequested(true)}
                  className={`group inline-flex items-center justify-center gap-3 rounded-xl px-7 py-3.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40 sm:text-base ${
                    selectedVariant
                      ? "cursor-pointer bg-[#004832] text-white shadow-[0_10px_24px_rgba(0,72,50,0.18)] hover:bg-[#148c58]"
                      : "cursor-not-allowed bg-[#dce5df] text-[#7c8e84]"
                  }`}
                >
                  <span>Get Exact Value</span>
                  <svg
                    className={`h-4 w-4 transition-transform duration-300 ${
                      selectedVariant ? "group-hover:translate-x-1" : ""
                    }`}
                    viewBox="0 0 16 13"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.699951 6.2002H14.7M9.19995 0.700195L14.7 6.2002L9.19995 11.7002"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              {exactValueRequested && selectedVariant && (
                <div className="mt-4 rounded-xl border border-[#c9f0d9] bg-[#f4fbf6] px-4 py-3 text-xs text-[#183329]">
                  Selected <span className="font-semibold">{titleWithVariant}</span> with base market value up to{" "}
                  <span className="font-semibold text-[#148c58]">
                    ₹{selectedVariant.resaleValue.toLocaleString("en-IN")}
                  </span>
                  . Condition assessment (Step 4) is ready to be connected next.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Helper Link */}
        <p className="mt-7 flex flex-wrap items-center gap-1.5 text-xs text-[#546b5f]">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4 text-[#546b5f]"
          >
            <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 9v4.5M10 6.5h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <span>Looking for a different {brandName} model?</span>
          <Link
            href={`/phones/${brandId}`}
            className="border-b border-[#148c58] pb-0.5 font-semibold text-[#148c58] transition-colors hover:border-[#004832] hover:text-[#004832]"
          >
            Change model &rsaquo;
          </Link>
        </p>
      </div>
    </section>
  );
}
