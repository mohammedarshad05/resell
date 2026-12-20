"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ApiBrandSummary } from "@/lib/api";
import { PHONE_BRANDS, type PhoneBrand } from "./brands";
import { initPhoneSignalAnimation } from "./script";

interface DisplayBrand extends PhoneBrand {
  modelCount?: number;
}

function BrandMonogram({ name }: { name: string }) {
  const short = name.length <= 7 ? name.toUpperCase() : name.slice(0, 6).toUpperCase();
  return (
    <span className="inline-flex items-center justify-center rounded-lg border border-[#d6e7dd] bg-[#f4fbf6] px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-[#0b4f3a]">
      {short}
    </span>
  );
}

const TRUST_ITEMS = [
  {
    label: "Quick questions",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-[#0c6b42]">
        <path
          d="M13 2 4.5 13.5H11l-1 8.5L19.5 10.5H13V2Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: "Condition-based estimate",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-[#0c6b42]">
        <path
          d="M12 3 4.5 6.2v5.6c0 4.6 3.2 8.8 7.5 9.9 4.3-1.1 7.5-5.3 7.5-9.9V6.2L12 3Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="m9 12.2 2 2 4-4.2"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "No commitment",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-[#0c6b42]">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.9" />
        <path d="M6.2 17.8 17.8 6.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function PhoneBrandSection({
  apiBrands,
}: {
  apiBrands?: ApiBrandSummary[];
} = {}) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrandId, setSelectedBrandId] = useState("apple");
  const [showAllBrands, setShowAllBrands] = useState(false);

  const sparkRef1 = useRef<SVGPathElement>(null);
  const sparkRef2 = useRef<SVGPathElement>(null);
  const sparkRef3 = useRef<SVGPathElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<() => void>(() => {});

  useEffect(() => {
    const { triggerBurst, cleanup } = initPhoneSignalAnimation(
      [sparkRef1.current, sparkRef2.current, sparkRef3.current],
      badgeRef.current,
    );
    burstRef.current = triggerBurst;
    return cleanup;
  }, []);

  const allBrands = useMemo<DisplayBrand[]>(() => {
    const staticLogoMap = new Map(PHONE_BRANDS.map((b) => [b.id, b]));
    if (!apiBrands || apiBrands.length === 0) {
      return PHONE_BRANDS;
    }

    const merged: DisplayBrand[] = apiBrands
      .filter((b) => b.modelCount > 0)
      .map((b) => {
        const staticBrand = staticLogoMap.get(b.slug);
        return {
          id: b.slug,
          name: staticBrand?.name ?? b.name,
          logo: staticBrand?.logo ?? <BrandMonogram name={b.name} />,
          modelCount: b.modelCount,
        };
      });

    return merged.length > 0 ? merged : PHONE_BRANDS;
  }, [apiBrands]);

  const filteredBrands = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      return allBrands.filter((brand) =>
        brand.name.toLowerCase().includes(query) || brand.id.toLowerCase().includes(query),
      );
    }
    return showAllBrands ? allBrands : allBrands.slice(0, 12);
  }, [allBrands, searchQuery, showAllBrands]);

  const handleSelectBrand = (brandId: string) => {
    setSelectedBrandId(brandId);
    burstRef.current();
    router.push(`/phones/${encodeURIComponent(brandId)}`);
  };

  const handleChooseOther = () => {
    setSearchQuery("");
    handleSelectBrand("other");
  };

  return (
    <section className="relative py-12 lg:py-20">
      <div className="lg:container mx-auto px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:items-end lg:gap-8">
          {/* Left Column: Breadcrumb, Heading, Search & Brand Grid */}
          <div className="relative z-10 pb-2 lg:pb-8">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#425b50]">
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
              <span className="font-medium text-[#2c4338]">Phones</span>
            </nav>

            {/* Step Badge + Progress Bar */}
            <div className="mb-4 flex flex-wrap items-center gap-3.5">
              <span className="inline-flex items-center rounded-full bg-[#c9f0d9] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#075c3a]">
                Step 1 of 4 — Select Brand
              </span>
              <div
                aria-label="Step 1 of 4"
                className="flex items-center gap-1.5"
              >
                <span className="h-1 w-10 rounded-full bg-[#148c58] sm:w-12" />
                <span className="h-1 w-10 rounded-full bg-[#dce6df] sm:w-12" />
                <span className="h-1 w-10 rounded-full bg-[#dce6df] sm:w-12" />
                <span className="h-1 w-10 rounded-full bg-[#dce6df] sm:w-12" />
              </div>
            </div>

            {/* Heading */}
            <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.045em] text-[#102820]">
              Let&apos;s find your
              <br />
              phone&apos;s{" "}
              <span className="relative inline-block whitespace-nowrap text-[#148c58]">
                value.
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 h-[14px] w-full overflow-visible"
                  viewBox="0 0 195 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  shapeRendering="geometricPrecision"
                >
                  <path
                    d="M1.15 8.71 C64.48 1.38 127.15 -0.62 193.15 4.71 C148.48 2.05 102.82 5.05 56.15 13.71"
                    stroke="#148C58"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-draw"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-6 text-[#425b50] sm:text-base">
              Choose your phone brand to get started. We&apos;ll guide you through
              a few quick steps to estimate its current market value.
            </p>

            {/* Search Input */}
            <div className="mt-6 max-w-2xl">
              <label htmlFor="brand-search" className="sr-only">
                Search phone brands
              </label>
              <div className="relative">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6c7f75]"
                >
                  <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m13.5 13.5 3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                <input
                  id="brand-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search phone brands..."
                  className="w-full rounded-xl border border-[#e3eae5] bg-white py-3 pl-11 pr-4 text-sm text-[#102820] shadow-[0_4px_16px_rgba(16,40,32,0.04)] transition-colors placeholder:text-[#86968d] focus:border-[#148c58] focus:outline-none"
                />
              </div>
            </div>

            {/* Brand Cards Grid */}
            {filteredBrands.length > 0 ? (
              <div className="mt-5 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
                {filteredBrands.map((brand) => {
                  const isSelected = selectedBrandId === brand.id;
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectBrand(brand.id)}
                      className={`relative flex min-h-[108px] cursor-pointer flex-col items-center justify-between rounded-2xl border px-3 py-4 text-center transition-colors duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40 ${
                        isSelected
                          ? "border-[#148c58] bg-[#f4fbf6]"
                          : "border-[#e6ece8] bg-white hover:border-[#36ad74]"
                      }`}
                    >
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#148c58] text-white"
                        >
                          <svg viewBox="0 0 16 16" fill="none" className="h-2.5 w-2.5">
                            <path
                              d="m3.5 8.2 3 3 6-6"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      )}
                      <span className="flex h-11 items-center justify-center">
                        {brand.logo}
                      </span>
                      <span className="mt-2 text-xs font-semibold text-[#1f3329]">
                        {brand.name}
                      </span>
                      {typeof brand.modelCount === "number" && (
                        <span className="mt-0.5 text-[10px] font-medium text-[#698074]">
                          {brand.modelCount} models
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-5 max-w-2xl rounded-2xl border border-[#e3eae5] bg-white/85 px-5 py-6 text-center text-sm text-[#425b50]">
                No brands match &ldquo;{searchQuery}&rdquo;.{" "}
                <button
                  type="button"
                  onClick={handleChooseOther}
                  className="font-semibold text-[#148c58] underline underline-offset-4 hover:text-[#004832]"
                >
                  Select Other
                </button>
              </div>
            )}

            {/* Helper Link & All Brands Toggle */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#546b5f]">
              <p>
                Can&apos;t find your brand?{" "}
                <button
                  type="button"
                  onClick={handleChooseOther}
                  className="cursor-pointer border-b border-[#148c58] pb-0.5 font-semibold text-[#148c58] transition-colors hover:border-[#004832] hover:text-[#004832]"
                >
                  Choose Other &rsaquo;
                </button>
              </p>
              {allBrands.length > 12 && !searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setShowAllBrands((prev) => !prev)}
                  className="cursor-pointer rounded-full border border-[#cce4d6] bg-white px-3.5 py-1 text-xs font-semibold text-[#0c6b42] transition-colors hover:border-[#148c58] hover:bg-[#e9f8ef]"
                >
                  {showAllBrands
                    ? "Show top 12 brands"
                    : `Show all ${allBrands.length} brands`}
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Man Image + 3 Animated Green Signal Lines + Floating Worth Card */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px]">
              {/* Subtle soft radial halo behind the man */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c9f0d9]/55 blur-2xl"
              />

              <Image
                src="/images/man.png"
                alt="Person checking their phone's resale value"
                width={833}
                height={1452}
                sizes="(max-width: 1024px) 360px, 400px"
                priority
                className="relative z-10 h-auto w-full select-none object-contain"
              />

              {/* Animated 3 Green Signal Lines above the phone */}
              <svg
                aria-hidden="true"
                viewBox="0 0 833 1452"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                shapeRendering="geometricPrecision"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
              >
                <path
                  ref={sparkRef1}
                  d="M 64 374 L 38 352"
                  pathLength={1}
                  stroke="#148C58"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  style={{ opacity: 0 }}
                />
                <path
                  ref={sparkRef2}
                  d="M 94 362 L 90 326"
                  pathLength={1}
                  stroke="#148C58"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  style={{ opacity: 0 }}
                />
                <path
                  ref={sparkRef3}
                  d="M 124 368 L 140 338"
                  pathLength={1}
                  stroke="#148C58"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  style={{ opacity: 0 }}
                />
              </svg>

              {/* Floating "A smarter way to know your device's worth" card */}
              <div
                ref={badgeRef}
                style={{ opacity: 0 }}
                className="absolute right-0 top-[14%] z-20 -rotate-6 rounded-2xl border border-[#d6ecde] bg-[#f4fbf6]/95 px-3 py-2 shadow-[0_12px_28px_rgba(0,68,43,0.1)] backdrop-blur-sm sm:-right-2 sm:top-[16%] sm:px-4 sm:py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#c9f0d9] text-[#148c58] sm:h-9 sm:w-9">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                      <path
                        d="M4 16L10 10L13.5 13.5L20 7M14.5 7H20V12.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-[11px] font-medium leading-[1.3] text-[#183329] sm:text-xs">
                    A smarter way
                    <br />
                    to know your
                    <br />
                    device&apos;s worth
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Feature Strip */}
        <div className="relative z-20 mt-4 rounded-2xl border border-[#d6ecde] bg-[#e9f5ed]/95 px-4 py-3.5 backdrop-blur-sm sm:mt-0 sm:px-8">
          <ul className="grid grid-cols-1 divide-y divide-[#cfe5d7] text-xs font-medium text-[#1b3a2e] sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:text-sm">
            {TRUST_ITEMS.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-center gap-2.5 py-2 first:pt-0 last:pb-0 sm:py-0"
              >
                {item.icon}
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
