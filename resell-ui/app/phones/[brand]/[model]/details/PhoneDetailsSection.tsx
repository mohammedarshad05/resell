"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import AuthModal from "@/components/AuthModal";
import { createQuote } from "@/lib/api";
import { parseAuthPhone, saveAuthPhone, useAuthPhone } from "@/lib/auth";
import type { PhoneModelItem, PhoneVariant } from "../../../models";
import { initPhoneSignalAnimation } from "../../../script";
import PhoneModelVisual from "../../PhoneModelVisual";

interface PhoneDetailsSectionProps {
  brandId: string;
  brandName: string;
  model: PhoneModelItem;
  selectedVariant: PhoneVariant;
}

type ScreenOptionId = "perfect" | "minor-scratches" | "cracked" | "heavily-damaged";
type BatteryOptionId = "above-85" | "70-85" | "50-70" | "below-50";

const SCREEN_OPTIONS: { id: ScreenOptionId; label: string; multiplier: number }[] = [
  { id: "perfect", label: "Perfect", multiplier: 1 },
  { id: "minor-scratches", label: "Minor Scratches", multiplier: 0.9 },
  { id: "cracked", label: "Cracked", multiplier: 0.68 },
  { id: "heavily-damaged", label: "Heavily Damaged", multiplier: 0.45 },
];

const BATTERY_OPTIONS: { id: BatteryOptionId; label: string; multiplier: number }[] = [
  { id: "above-85", label: "Above 85%", multiplier: 1 },
  { id: "70-85", label: "70% - 85%", multiplier: 0.93 },
  { id: "50-70", label: "50% - 70%", multiplier: 0.85 },
  { id: "below-50", label: "Below 50%", multiplier: 0.75 },
];

function CheckBadge({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-4 w-4 items-center justify-center rounded-full bg-[#148c58] text-white ${className}`.trim()}
    >
      <svg viewBox="0 0 16 16" fill="none" className="h-2.5 w-2.5">
        <path
          d="m3.5 8.2 3 3 6-6"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function QuestionHeader({
  icon,
  title,
  subtitle,
  stepLabel,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  stepLabel: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e7f7ee] text-[#148c58]">
          {icon}
        </span>
        <div>
          <h2 className="text-sm font-bold text-[#102820] sm:text-[15px]">{title}</h2>
          <p className="mt-0.5 text-xs text-[#667a6f]">{subtitle}</p>
        </div>
      </div>
      <span className="shrink-0 rounded-full bg-[#f4f7f5] px-2.5 py-1 text-[11px] font-medium text-[#5c7065]">
        {stepLabel}
      </span>
    </div>
  );
}

function YesNoField({
  value,
  onChange,
}: {
  value: boolean | null;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3">
      {[
        { label: "Yes", flag: true },
        { label: "No", flag: false },
      ].map((option) => {
        const isSelected = value === option.flag;
        return (
          <button
            key={option.label}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.flag)}
            className={`relative flex cursor-pointer items-center justify-center rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40 sm:text-[13px] ${isSelected
              ? "border-[#148c58] bg-[#f4fbf6] text-[#004832]"
              : "border-[#e3eae5] bg-white text-[#273b31] hover:border-[#36ad74]"
              }`}
          >
            <span>{option.label}</span>
            {isSelected && <CheckBadge className="absolute right-3" />}
          </button>
        );
      })}
    </div>
  );
}

function ScreenThumbnail({ kind }: { kind: ScreenOptionId }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-14 w-9"
    >
      <rect x="4" y="2" width="32" height="64" rx="6" fill="#182420" />
      <rect
        x="6.5"
        y="4.5"
        width="27"
        height="59"
        rx="4.5"
        fill={kind === "perfect" ? "#215a85" : "#222b28"}
      />
      {kind === "perfect" && (
        <path
          d="M6.5 40C14 31 24 27 33.5 22V59C33.5 61.48 31.48 63.5 29 63.5H11C8.52 63.5 6.5 61.48 6.5 59V40Z"
          fill="#63b3ed"
          opacity="0.55"
        />
      )}
      {kind === "minor-scratches" && (
        <g stroke="#cbd5e1" strokeWidth="0.9" strokeLinecap="round" opacity="0.65">
          <path d="M12 20 22 27" />
          <path d="M17 36 27 42" />
          <path d="M11 49 19 54" />
        </g>
      )}
      {kind === "cracked" && (
        <g stroke="#e2e8f0" strokeWidth="0.9" strokeLinecap="round" opacity="0.85">
          <path d="M20 26 9 12M20 26 32 16M20 26 8 36M20 26 31 44M20 26 16 56" />
          <path d="M14 19 25 20 26 33 14 31Z" strokeOpacity="0.5" />
        </g>
      )}
      {kind === "heavily-damaged" && (
        <g stroke="#f8fafc" strokeWidth="0.95" strokeLinecap="round" opacity="0.9">
          <path d="M20 30 7 9M20 30 33 8M20 30 7 28M20 30 33 32M20 30 8 52M20 30 32 55M20 30 19 61" />
          <path d="M12 18 27 17 29 41 11 43Z" strokeOpacity="0.65" />
          <path d="M15 24 24 25 23 36 15 35Z" strokeOpacity="0.65" />
        </g>
      )}
      <rect x="16" y="6.5" width="8" height="1.6" rx="0.8" fill="#0d1412" />
    </svg>
  );
}

function StatusRow({
  label,
  value,
  status,
}: {
  label: string;
  value: string | null;
  status: "pending" | "positive" | "negative";
}) {
  return (
    <li className="flex items-center gap-2.5 text-xs font-medium text-[#1b3a2e] sm:text-[13px]">
      {status === "pending" ? (
        <span
          aria-hidden="true"
          className="h-4 w-4 shrink-0 rounded-full border border-dashed border-[#93b0a1] bg-white/60"
        />
      ) : status === "negative" ? (
        <span
          aria-hidden="true"
          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#dc2626] text-white"
        >
          <svg viewBox="0 0 16 16" fill="none" className="h-2.5 w-2.5">
            <path
              d="m4.5 4.5 7 7m0-7-7 7"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
        </span>
      ) : (
        <CheckBadge className="shrink-0" />
      )}
      <span className={status === "pending" ? "text-[#5f756a]" : "text-[#1b3a2e]"}>
        {label}:{" "}
        <span className={status === "pending" ? "font-normal italic" : "font-semibold text-[#102820]"}>
          {value ?? "Not selected"}
        </span>
      </span>
    </li>
  );
}

export default function PhoneDetailsSection({
  brandId,
  brandName,
  model,
  selectedVariant,
}: PhoneDetailsSectionProps) {
  const [screenId, setScreenId] = useState<ScreenOptionId | null>(null);
  const [batteryId, setBatteryId] = useState<BatteryOptionId | null>(null);
  const [hasBoxAndCharger, setHasBoxAndCharger] = useState<boolean | null>(null);
  const [hasBill, setHasBill] = useState<boolean | null>(null);
  const [showExactEstimate, setShowExactEstimate] = useState(false);
  const [serverEstimate, setServerEstimate] = useState<number | null>(null);
  const [isSavingQuote, setIsSavingQuote] = useState(false);
  const authPhone = useAuthPhone();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [toastState, setToastState] = useState<{ open: boolean; key: number }>({
    open: false,
    key: 0,
  });

  const sparkRef1 = useRef<SVGPathElement>(null);
  const sparkRef2 = useRef<SVGPathElement>(null);
  const sparkRef3 = useRef<SVGPathElement>(null);
  const statusPillRef = useRef<HTMLSpanElement>(null);
  const burstRef = useRef<() => void>(() => { });

  useEffect(() => {
    const { triggerBurst, cleanup } = initPhoneSignalAnimation(
      [sparkRef1.current, sparkRef2.current, sparkRef3.current],
      statusPillRef.current,
      {
        baseStrokeWidth: 2.6,
        burstStrokeWidth: 3.6,
        pulseStrokeWidth: 3.8,
        animateBadgeEntrance: false,
      },
    );
    burstRef.current = triggerBurst;
    return cleanup;
  }, []);

  const selectedScreen =
    SCREEN_OPTIONS.find((item) => item.id === screenId) ?? null;
  const selectedBattery =
    BATTERY_OPTIONS.find((item) => item.id === batteryId) ?? null;

  const missingQuestions = useMemo(() => {
    const missing: string[] = [];
    if (screenId === null) missing.push("Screen");
    if (batteryId === null) missing.push("Battery");
    if (hasBoxAndCharger === null) missing.push("Box & Charger");
    if (hasBill === null) missing.push("Bill");
    return missing;
  }, [batteryId, hasBill, hasBoxAndCharger, screenId]);

  const answeredCount = 4 - missingQuestions.length;
  const allAnswered = missingQuestions.length === 0;

  useEffect(() => {
    if (!toastState.open) return;
    const timer = window.setTimeout(() => {
      setToastState((prev) => ({ ...prev, open: false }));
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [toastState.open, toastState.key]);

  const exactEstimate = useMemo(() => {
    if (!selectedScreen || !selectedBattery || hasBoxAndCharger === null || hasBill === null) {
      return null;
    }
    let price =
      selectedVariant.resaleValue *
      selectedScreen.multiplier *
      selectedBattery.multiplier;
    if (!hasBoxAndCharger) price *= 0.94;
    if (!hasBill) price *= 0.95;
    return Math.max(1000, Math.round(price / 50) * 50);
  }, [hasBill, hasBoxAndCharger, selectedBattery, selectedScreen, selectedVariant.resaleValue]);

  const handleAnswerChange = (updater: () => void) => {
    updater();
    setShowExactEstimate(false);
    setServerEstimate(null);
    setToastState((prev) => (prev.open ? { ...prev, open: false } : prev));
    burstRef.current();
  };

  const submitQuoteForUser = async (fullPhone: string) => {
    if (!screenId || !batteryId || hasBoxAndCharger === null || hasBill === null) {
      return;
    }

    setIsSavingQuote(true);
    try {
      const { countryCode, phoneNumber } = parseAuthPhone(fullPhone);
      const saved = await createQuote({
        countryCode,
        phoneNumber,
        brandSlug: brandId,
        modelSlug: model.id,
        variantSlug: selectedVariant.id,
        screenCondition: screenId,
        batteryHealth: batteryId,
        hasBoxAndCharger,
        hasBill,
      });
      setServerEstimate(saved.estimatedPrice);
    } catch {
      // Fall back to client calculation if API is unreachable
      setServerEstimate(null);
    } finally {
      setIsSavingQuote(false);
      setShowExactEstimate(true);
    }
  };

  const handleContinue = () => {
    if (!allAnswered) {
      setToastState((prev) => ({ open: true, key: prev.key + 1 }));
      return;
    }
    setToastState((prev) => ({ ...prev, open: false }));

    if (!authPhone) {
      setIsAuthModalOpen(true);
      return;
    }

    void submitQuoteForUser(authPhone);
  };

  const handleAuthSuccess = (phoneNumber: string) => {
    saveAuthPhone(phoneNumber);
    setIsAuthModalOpen(false);
    void submitQuoteForUser(phoneNumber);
  };

  return (
    <section className="relative py-12 lg:py-20">
      <AuthModal
        open={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />
      <AnimatePresence mode="wait">
        {toastState.open && missingQuestions.length > 0 && (
          <motion.div
            key={toastState.key}
            role="alert"
            aria-live="assertive"
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{
              x: 120,
              opacity: 0,
              transition: { duration: 0.25, ease: "easeIn" },
            }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.12 }}
            className="fixed right-4 top-24 z-50 w-[calc(100%-2rem)] max-w-sm overflow-hidden rounded-2xl border border-[#fecaca] bg-white/95 shadow-[0_18px_40px_rgba(16,40,32,0.16)] backdrop-blur-md sm:right-6"
          >
            <div className="flex items-start gap-3 p-4">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fee2e2] text-[#dc2626]"
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M10 6.5v4.2M10 13.5h.01" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                </svg>
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#102820]">
                  Please answer all questions
                </p>
                <p className="mt-0.5 text-xs leading-5 text-[#4b6156]">
                  {missingQuestions.length === 1
                    ? `You still need to answer: ${missingQuestions[0]}.`
                    : `${missingQuestions.length} remaining: ${missingQuestions.join(", ")}.`}
                </p>
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setToastState((prev) => ({ ...prev, open: false }))}
                className="cursor-pointer rounded-lg p-1 text-[#6d8176] transition-colors hover:bg-[#f4f7f5] hover:text-[#102820]"
              >
                <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                  <path
                    d="m4 4 8 8m0-8-8 8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            <div className="h-1 w-full bg-[#fee2e2]">
              <div
                key={toastState.key}
                className="animate-toast-timer h-full w-full bg-[#ef4444]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
            Step 4 of 4 — Device Details
          </span>
          <div aria-label="Step 4 of 4" className="flex items-center gap-1.5">
            <span className="h-1 w-10 rounded-full bg-[#148c58] sm:w-12" />
            <span className="h-1 w-10 rounded-full bg-[#148c58] sm:w-12" />
            <span className="h-1 w-10 rounded-full bg-[#148c58] sm:w-12" />
            <span className="h-1 w-10 rounded-full bg-[#148c58] sm:w-12" />
          </div>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8">
          {/* Left Side: Heading + 4 Questions Card */}
          <div className="flex flex-col">
            <h1 className="text-[clamp(1.95rem,3.5vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.045em] text-[#102820]">
              A few more details to
              <br />
              get your{" "}
              <span className="relative inline-block whitespace-nowrap text-[#148c58]">
                exact value.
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

            <p className="mt-4 text-sm leading-6 text-[#425b50] sm:text-base">
              Answer these quick questions about your device.
            </p>

            <div className="mt-6 flex-1 rounded-3xl border border-[#dce9e1] bg-white p-5 shadow-[0_12px_32px_rgba(16,40,32,0.06)] sm:p-7">
              <div className="divide-y divide-[#edf2ee]">
                {/* 1 of 4: Screen Condition */}
                <div className="pb-6">
                  <QuestionHeader
                    stepLabel="1 of 4"
                    title="How is your phone's screen?"
                    subtitle="Choose the option that best describes it."
                    icon={
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                        <rect x="7" y="2.5" width="10" height="19" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
                        <path d="M10.5 5.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    }
                  />

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {SCREEN_OPTIONS.map((option) => {
                      const isSelected = screenId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleAnswerChange(() => setScreenId(option.id))}
                          className={`relative flex cursor-pointer flex-col items-center justify-between rounded-2xl border px-3 py-4 text-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40 ${isSelected
                            ? "border-[#148c58] bg-[#f4fbf6]"
                            : "border-[#e3eae5] bg-white hover:border-[#36ad74]"
                            }`}
                        >
                          {isSelected && <CheckBadge className="absolute right-2 top-2" />}
                          <ScreenThumbnail kind={option.id} />
                          <span className="mt-2.5 text-xs font-semibold text-[#1f3329]">
                            {option.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2 of 4: Battery Health */}
                <div className="py-6">
                  <QuestionHeader
                    stepLabel="2 of 4"
                    title="How is your battery health?"
                    subtitle="If you're unsure, select the closest option."
                    icon={
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                        <rect x="7" y="5" width="10" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
                        <path d="M10 2.5h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        <path d="M10 10h4v6h-4z" fill="currentColor" />
                      </svg>
                    }
                  />

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {BATTERY_OPTIONS.map((option) => {
                      const isSelected = batteryId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleAnswerChange(() => setBatteryId(option.id))}
                          className={`relative flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40 sm:text-[13px] ${isSelected
                            ? "border-[#148c58] bg-[#f4fbf6] pr-7 text-[#004832]"
                            : "border-[#e3eae5] bg-white text-[#273b31] hover:border-[#36ad74]"
                            }`}
                        >
                          <span>{option.label}</span>
                          {isSelected && <CheckBadge className="absolute right-2" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3 of 4: Original Box and Charger */}
                <div className="py-6">
                  <QuestionHeader
                    stepLabel="3 of 4"
                    title="Do you have the original box and charger?"
                    subtitle="Select what's available with your device."
                    icon={
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                        <path
                          d="M12 3 4.5 7v10L12 21l7.5-4V7L12 3Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <path d="M4.5 7 12 11l7.5-4M12 11v10" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                    }
                  />
                  <YesNoField
                    value={hasBoxAndCharger}
                    onChange={(next) => handleAnswerChange(() => setHasBoxAndCharger(next))}
                  />
                </div>

                {/* 4 of 4: Bill / Invoice */}
                <div className="pt-6">
                  <QuestionHeader
                    stepLabel="4 of 4"
                    title="Do you have the bill/invoice?"
                    subtitle="Your purchase bill helps us give a better estimate."
                    icon={
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                        <path
                          d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <path d="M9.5 11.5h5M9.5 15h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    }
                  />
                  <YesNoField
                    value={hasBill}
                    onChange={(next) => handleAnswerChange(() => setHasBill(next))}
                  />
                </div>
              </div>

              {/* Card Bottom Navigation */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#edf2ee] pt-5">
                <Link
                  href={`/phones/${brandId}/${model.id}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#2c4338] transition-colors hover:text-[#148c58] sm:text-sm"
                >
                  <svg aria-hidden="true" viewBox="0 0 16 13" fill="none" className="h-3.5 w-3.5 rotate-180">
                    <path
                      d="M0.7 6.2H14.7M9.2 0.7L14.7 6.2L9.2 11.7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Go Back</span>
                </Link>

                <button
                  type="button"
                  onClick={handleContinue}
                  disabled={isSavingQuote}
                  className="group inline-flex cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#004832] px-7 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#148c58] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40 disabled:cursor-wait disabled:opacity-70"
                >
                  <span>{isSavingQuote ? "Calculating..." : "Continue"}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 13"
                    fill="none"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M0.7 6.2H14.7M9.2 0.7L14.7 6.2L9.2 11.7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              {showExactEstimate && authPhone && (serverEstimate ?? exactEstimate) !== null && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#8fdab3] bg-[#f4fbf6] px-5 py-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#075c3a]">
                      Estimated Exact Value
                    </p>
                    <p className="mt-0.5 text-2xl font-bold tracking-tight text-[#148c58] sm:text-3xl">
                      ₹{(serverEstimate ?? exactEstimate)!.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <p className="max-w-xs text-xs leading-5 text-[#425b50] sm:text-right">
                      Calculated for {model.name} ({selectedVariant.label}) based on your selected condition details.
                    </p>
                    <Link
                      href="/quotes"
                      className="text-xs font-semibold text-[#148c58] underline underline-offset-4 hover:text-[#004832]"
                    >
                      View My Quotes &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Full-Height Summary Preview Card */}
          <aside className="flex">
            <div className="relative flex h-164 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#ccebd7] bg-[linear-gradient(160deg,#dff6e9_0%,#f7fcf9_55%,#dff4e8_100%)] p-6 shadow-[0_14px_34px_rgba(16,40,32,0.06)] sm:p-8 lg:p-10">
              {/* Top Status Pill */}
              <div className="flex justify-center">
                <span
                  ref={statusPillRef}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${allAnswered
                    ? "bg-[#c9f0d9] text-[#075c3a]"
                    : "border border-[#ccebd7] bg-white/85 text-[#425b50]"
                    }`}
                >
                  {allAnswered ? (
                    <CheckBadge />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#148c58]"
                    />
                  )}
                  <span>
                    {allAnswered ? "Details Completed" : `${answeredCount} of 4 Answered`}
                  </span>
                </span>
              </div>

              {/* Phone Showcase + 3 Animated Green Signal Lines */}
              <div className="my-8 flex flex-col items-center">
                <div className="relative flex w-fit items-center justify-center">
                  <PhoneModelVisual
                    imageUrl={model.imageUrl}
                    name={model.name}
                    finish={model.variant}
                    brandId={brandId}
                    className="h-52 w-60 sm:h-60 sm:w-68"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 40 40"
                    fill="none"
                    shapeRendering="geometricPrecision"
                    className="pointer-events-none absolute -right-1 top-1 h-9 w-9 overflow-visible text-[#148c58]"
                  >
                    <path
                      ref={sparkRef1}
                      d="M 8 22 L 14 10"
                      pathLength={1}
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      style={{ opacity: 0 }}
                    />
                    <path
                      ref={sparkRef2}
                      d="M 18 24 L 28 14"
                      pathLength={1}
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      style={{ opacity: 0 }}
                    />
                    <path
                      ref={sparkRef3}
                      d="M 22 30 L 34 26"
                      pathLength={1}
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      style={{ opacity: 0 }}
                    />
                  </svg>
                </div>

                <div className="mt-5 text-center">
                  <h2 className="text-lg font-bold tracking-tight text-[#102820] sm:text-xl">
                    {model.name}
                  </h2>
                  <span className="mt-2 inline-flex items-center rounded-lg border border-[#dce9e1] bg-white/90 px-3 py-1 text-xs font-semibold text-[#2c4338]">
                    {selectedVariant.label}
                  </span>
                </div>
              </div>

              {/* Live Checklist */}
              <ul className="mx-auto w-full max-w-[235px] space-y-3 border-t border-[#ccebd7]/80 pt-5">
                <StatusRow
                  label="Screen"
                  value={selectedScreen?.label ?? null}
                  status={selectedScreen ? "positive" : "pending"}
                />
                <StatusRow
                  label="Battery"
                  value={selectedBattery?.label ?? null}
                  status={selectedBattery ? "positive" : "pending"}
                />
                <StatusRow
                  label="Box & Charger"
                  value={
                    hasBoxAndCharger === null
                      ? null
                      : hasBoxAndCharger
                        ? "Yes"
                        : "No"
                  }
                  status={
                    hasBoxAndCharger === null
                      ? "pending"
                      : hasBoxAndCharger
                        ? "positive"
                        : "negative"
                  }
                />
                <StatusRow
                  label="Bill"
                  value={hasBill === null ? null : hasBill ? "Yes" : "No"}
                  status={
                    hasBill === null
                      ? "pending"
                      : hasBill
                        ? "positive"
                        : "negative"
                  }
                />
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
