"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  type ApiPaginationMeta,
  fetchBrandModels,
  mapApiModelSummaryToItem,
} from "@/lib/api";
import type { BrandModelCatalog, PhoneModelItem } from "../models";
import PhoneModelVisual from "./PhoneModelVisual";

interface PhoneModelSectionProps {
  brandId: string;
  brandName: string;
  catalog: BrandModelCatalog;
  initialPagination?: ApiPaginationMeta | null;
  usingApi?: boolean;
}

export default function PhoneModelSection({
  brandId,
  brandName,
  catalog,
  initialPagination = null,
  usingApi = false,
}: PhoneModelSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSeries, setActiveSeries] = useState("All models");
  const [apiModels, setApiModels] = useState<PhoneModelItem[]>(catalog.models);
  const [pagination, setPagination] = useState<ApiPaginationMeta | null>(initialPagination);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const isFirstRender = useRef(true);

  const seriesTabs = useMemo(
    () => ["All models", ...catalog.seriesTabs],
    [catalog.seriesTabs],
  );

  // Sync live filters against cursor-paginated backend when running against resell-api
  useEffect(() => {
    if (!usingApi) return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetchBrandModels(brandId, {
          series: activeSeries,
          q: searchQuery,
          limit: 24,
        });
        if (!controller.signal.aborted) {
          setApiModels(res.models.map(mapApiModelSummaryToItem));
          setPagination(res.pagination ?? null);
        }
      } catch {
        // Keep current list on transient network errors
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 220);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [activeSeries, brandId, searchQuery, usingApi]);

  const filteredModels = useMemo(() => {
    if (usingApi) return apiModels;
    const query = searchQuery.trim().toLowerCase();

    return catalog.models.filter((model) => {
      const matchesSeries =
        activeSeries === "All models" || model.series === activeSeries;
      const matchesQuery =
        !query ||
        model.name.toLowerCase().includes(query) ||
        model.specs.toLowerCase().includes(query);
      return matchesSeries && matchesQuery;
    });
  }, [activeSeries, apiModels, catalog.models, searchQuery, usingApi]);

  const handleLoadMore = async () => {
    if (!usingApi || !pagination?.hasMore || !pagination.nextCursor || isLoadingMore) {
      return;
    }
    setIsLoadingMore(true);
    try {
      const res = await fetchBrandModels(brandId, {
        series: activeSeries,
        q: searchQuery,
        cursor: pagination.nextCursor,
        limit: 24,
      });
      setApiModels((prev) => [...prev, ...res.models.map(mapApiModelSummaryToItem)]);
      setPagination(res.pagination ?? null);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveSeries("All models");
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
          <span className="font-medium text-[#2c4338]">{brandName}</span>
        </nav>

        {/* Step Badge + Progress Bar */}
        <div className="mb-4 flex flex-wrap items-center gap-3.5">
          <span className="inline-flex items-center rounded-full bg-[#c9f0d9] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#075c3a]">
            Step 2 of 4 — Select Model
          </span>
          <div aria-label="Step 2 of 4" className="flex items-center gap-1.5">
            <span className="h-1 w-10 rounded-full bg-[#148c58] sm:w-12" />
            <span className="h-1 w-10 rounded-full bg-[#148c58] sm:w-12" />
            <span className="h-1 w-10 rounded-full bg-[#dce6df] sm:w-12" />
            <span className="h-1 w-10 rounded-full bg-[#dce6df] sm:w-12" />
          </div>
        </div>

        {/* Heading & Subtitle */}
        <h1 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.04em] text-[#102820]">
          Choose your {brandName} model
        </h1>
        <p className="mt-2.5 max-w-xl text-sm leading-6 text-[#425b50] sm:text-base">
          Pick the model you own to get a more accurate value estimate.
        </p>

        {/* Search Input */}
        <div className="mt-6 max-w-2xl">
          <label htmlFor="model-search" className="sr-only">
            Search {brandName} models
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
              id="model-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={`Search ${brandName} models...`}
              className="w-full rounded-xl border border-[#e3eae5] bg-white py-3 pl-11 pr-4 text-sm text-[#102820] shadow-[0_4px_16px_rgba(16,40,32,0.04)] transition-colors placeholder:text-[#86968d] focus:border-[#148c58] focus:outline-none"
            />
          </div>
        </div>

        {/* Series Filter Pills */}
        <div
          role="tablist"
          aria-label={`${brandName} model series`}
          className="mt-5 flex flex-wrap items-center gap-2.5"
        >
          {seriesTabs.map((series) => {
            const isActive = activeSeries === series;
            return (
              <button
                key={series}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSeries(series)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40 sm:text-[13px] ${
                  isActive
                    ? "border-[#75cfa1] bg-[#e9f8ef] font-semibold text-[#0c6b42]"
                    : "border-[#e3eae5] bg-white font-medium text-[#425b50] hover:border-[#b7dec9] hover:text-[#102820]"
                }`}
              >
                {series}
              </button>
            );
          })}
        </div>

        {/* Model Cards Grid */}
        {isLoading ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="h-52 animate-pulse rounded-2xl border border-[#e6ece8] bg-white/75"
              />
            ))}
          </div>
        ) : filteredModels.length > 0 ? (
          <>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredModels.map((model) => (
                <Link
                  key={model.id}
                  href={`/phones/${brandId}/${model.id}`}
                  className="group relative flex flex-col items-center rounded-2xl border border-[#e6ece8] bg-white px-5 py-6 text-center transition-colors duration-300 ease-out hover:border-[#36ad74] focus-visible:border-[#36ad74] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40"
                >
                  <div className="flex h-28 items-center justify-center">
                    <PhoneModelVisual
                      imageUrl={model.imageUrl}
                      name={model.name}
                      finish={model.variant}
                      brandId={brandId}
                      className="h-28 w-36"
                    />
                  </div>

                  <h2 className="mt-3 text-sm font-bold text-[#102820] sm:text-[15px]">
                    {model.name}
                  </h2>

                  <span className="mt-2 inline-flex items-center rounded-md bg-[#f1f5f3] px-2.5 py-1 text-[11px] font-medium text-[#52665b]">
                    {model.specs}
                  </span>
                </Link>
              ))}
            </div>

            {usingApi && pagination?.hasMore && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#cce4d6] bg-white px-6 py-2.5 text-xs font-semibold text-[#0c6b42] shadow-[0_4px_12px_rgba(16,40,32,0.05)] transition-colors hover:border-[#148c58] hover:bg-[#e9f8ef] disabled:cursor-wait disabled:opacity-65 sm:text-sm"
                >
                  <span>{isLoadingMore ? "Loading models..." : "Load More Models"}</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-6 rounded-2xl border border-[#e3eae5] bg-white/85 px-6 py-10 text-center text-sm text-[#425b50]">
            No {brandName} models match your current filter.{" "}
            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer font-semibold text-[#148c58] underline underline-offset-4 hover:text-[#004832]"
            >
              Show all {brandName} models
            </button>
          </div>
        )}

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
          <span>Not sure which model?</span>
          <Link
            href="/phones"
            className="border-b border-[#148c58] pb-0.5 font-semibold text-[#148c58] transition-colors hover:border-[#004832] hover:text-[#004832]"
          >
            Change brand &rsaquo;
          </Link>
        </p>
      </div>
    </section>
  );
}
