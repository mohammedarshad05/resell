"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import type { ScreenOptionId } from "./conditionConfig";

export function CheckBadge({ className = "" }: { className?: string }) {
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

export function QuestionHeader({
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

export function YesNoField({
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
            className={`relative flex cursor-pointer items-center justify-center rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40 sm:text-[13px] ${
              isSelected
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

export function ScreenThumbnail({ kind }: { kind: ScreenOptionId }) {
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

export function StatusRow({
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
        <span
          className={
            status === "pending" ? "font-normal italic" : "font-semibold text-[#102820]"
          }
        >
          {value ?? "Not selected"}
        </span>
      </span>
    </li>
  );
}

export function ValidationToast({
  open,
  toastKey,
  missingQuestions,
  onDismiss,
}: {
  open: boolean;
  toastKey: number;
  missingQuestions: string[];
  onDismiss: () => void;
}) {
  return (
    <AnimatePresence mode="wait">
      {open && missingQuestions.length > 0 && (
        <motion.div
          key={toastKey}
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
                <path
                  d="M10 6.5v4.2M10 13.5h.01"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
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
              onClick={onDismiss}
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
              key={toastKey}
              className="animate-toast-timer h-full w-full bg-[#ef4444]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
