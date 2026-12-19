"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { loginWithPhone } from "@/lib/api";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (phoneNumber: string) => void;
}

const COUNTRY_CODES = [
  { code: "+91", label: "India", digits: 10 },
  { code: "+1", label: "US", digits: 10 },
  { code: "+44", label: "UK", digits: 10 },
  { code: "+971", label: "UAE", digits: 9 },
] as const;

function CountryFlag({ code }: { code: string }) {
  if (code === "+91") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] shadow-[0_0_0_1px_rgba(16,40,32,0.08)]">
        <rect width="24" height="5.33" fill="#FF9933" />
        <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
        <rect y="10.67" width="24" height="5.33" fill="#138808" />
        <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.7" />
        <circle cx="12" cy="8" r="0.5" fill="#000080" />
      </svg>
    );
  }
  return (
    <span className="inline-flex h-3.5 w-5 items-center justify-center rounded-[2px] bg-[#eef4f0] text-[9px] font-bold text-[#102820]">
      {code.replace("+", "")}
    </span>
  );
}

export default function AuthModal({ open, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [countryCode, setCountryCode] = useState<(typeof COUNTRY_CODES)[number]["code"]>("+91");
  const [phoneInput, setPhoneInput] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [socialHint, setSocialHint] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const selectedCountry =
    COUNTRY_CODES.find((item) => item.code === countryCode) ?? COUNTRY_CODES[0];

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  const handlePhoneChange = (rawValue: string) => {
    const digitsOnly = rawValue.replace(/\D/g, "").slice(0, selectedCountry.digits);
    setPhoneInput(digitsOnly);
    if (errorMessage) setErrorMessage("");
    if (socialHint) setSocialHint("");
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (phoneInput.length < selectedCountry.digits) {
      setErrorMessage(
        `Please enter a valid ${selectedCountry.digits}-digit mobile number.`,
      );
      inputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    try {
      const response = await loginWithPhone(countryCode, phoneInput);
      onSuccess(response.fullPhone);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to sign in right now. Please try again.",
      );
      inputRef.current?.focus();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocialPlaceholder = (provider: string) => {
    setSocialHint(`${provider} sign-in is coming soon — please enter your mobile number above.`);
    inputRef.current?.focus();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1c16]/45 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", duration: 0.42, bounce: 0.14 }}
            onClick={(event) => event.stopPropagation()}
            className="relative grid w-full max-w-[780px] overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_rgba(16,40,32,0.24)] md:grid-cols-[0.44fr_0.56fr]"
          >
            {/* Left Side: Brand Visual & Headline */}
            <div className="relative flex flex-col overflow-hidden bg-[linear-gradient(155deg,#daf5e6_0%,#ebf9f1_52%,#c9eed8_100%)] p-7 pb-0 sm:p-8 sm:pb-0">
              {/* Soft curved background accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#b9e7cb]/55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 top-16 h-48 w-48 rounded-full bg-white/35"
              />

              <div className="relative z-10">
                {/* Resell Logo */}
                <div className="inline-flex items-center gap-2 text-[19px] font-bold tracking-tight text-[#102820]">
                  <span className="relative flex h-5 w-5 items-center justify-center">
                    <span className="absolute left-0 top-1 h-3 w-3 rounded-[3px] bg-[#148c58]" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-[3px] bg-[#8ddbb2]" />
                  </span>
                  <span>resell</span>
                </div>

                {/* Headline with Hero typography & animated underline */}
                <h2 className="mt-4 text-[1.65rem] font-bold leading-[1.06] tracking-[-0.055em] text-[#102820] sm:text-[1.85rem]">
                  Get your
                  <br />
                  device&apos;s value
                  <br />
                  in a{" "}
                  <span className="relative inline-block whitespace-nowrap text-[#148c58]">
                    few clicks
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
                </h2>

                <p className="mt-4 max-w-[235px] text-xs leading-5 text-[#425b50] sm:text-[13px]">
                  Login or sign up to continue with your valuation.
                </p>
              </div>

              {/* Bottom Phone Visual + 3 Green Signal Lines + Mini Chart Card */}
              <div className="relative z-10 mt-6 hidden items-end justify-center md:flex">
                <div className="relative w-full max-w-[260px]">
                  <Image
                    src="/images/hero-image.png"
                    alt="Smartphone valuation preview"
                    width={888}
                    height={599}
                    className="h-auto w-full translate-y-2 drop-shadow-[0_14px_24px_rgba(0,68,43,0.16)]"
                  />

                  {/* 3 Green Signal Lines */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 40 40"
                    fill="none"
                    className="pointer-events-none absolute right-5 -top-3 h-8 w-8 text-[#148c58]"
                  >
                    <path
                      d="M8 24 12 10M18 25 27 12M23 31 35 25"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Mini Chart Floating Tile */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-2 top-[46%] flex h-11 w-11 items-center justify-center rounded-xl border border-[#d6ecde] bg-white shadow-[0_10px_24px_rgba(16,40,32,0.12)]"
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-[#148c58]">
                      <path
                        d="M4 18h16M7 18v-4M12 18v-6M17 18v-8"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                      <path
                        d="m6 11 4.5-3.5L14 9.5 18.5 5M15.5 5h3v3"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Login / Sign Up Form */}
            <div className="relative flex flex-col justify-center bg-white px-6 py-8 sm:px-10 sm:py-10">
              {/* Close Button */}
              <button
                type="button"
                aria-label="Close login modal"
                onClick={onClose}
                className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#30443a] transition-colors hover:bg-[#f2f6f4] hover:text-[#102820]"
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path
                    d="m5 5 10 10m0-10L5 15"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {/* Login / Sign Up Segmented Switch */}
              <div className="flex justify-center">
                <div
                  role="tablist"
                  aria-label="Authentication mode"
                  className="inline-flex rounded-full bg-[#eef3f0] p-1"
                >
                  {[
                    { id: "login", label: "Login" },
                    { id: "signup", label: "Sign Up" },
                  ].map((tab) => {
                    const isActive = mode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setMode(tab.id as "login" | "signup");
                          setErrorMessage("");
                          setSocialHint("");
                        }}
                        className={`cursor-pointer rounded-full px-6 py-1.5 text-xs transition-all duration-200 ${isActive
                          ? "border border-[#56c58b] bg-white font-semibold text-[#004832] shadow-[0_2px_8px_rgba(16,40,32,0.06)]"
                          : "border border-transparent font-medium text-[#4b6156] hover:text-[#102820]"
                          }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Greeting */}
              <div className="mt-6 text-center">
                <h3
                  id="auth-modal-heading"
                  className="text-2xl font-bold tracking-tight text-[#102820]"
                >
                  {mode === "login" ? "Welcome back!" : "Create an account"}
                </h3>
                <p className="mt-1.5 text-xs text-[#546b5f] sm:text-[13px]">
                  {mode === "login"
                    ? "Enter your mobile number to continue"
                    : "Enter your mobile number to get started"}
                </p>
              </div>

              {/* Mobile Number Form */}
              <form onSubmit={handleSubmit} className="mt-6" noValidate>
                <label htmlFor="auth-mobile-number" className="sr-only">
                  Mobile number
                </label>
                <div
                  className={`flex items-center rounded-xl border bg-white px-3.5 py-2.5 transition-colors ${errorMessage
                    ? "border-[#dc2626] ring-2 ring-[#dc2626]/15"
                    : "border-[#dce6df] focus-within:border-[#148c58] focus-within:ring-2 focus-within:ring-[#148c58]/15"
                    }`}
                >
                  <div className="relative flex items-center gap-1.5 pr-3">
                    <CountryFlag code={countryCode} />
                    <select
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(event) => {
                        setCountryCode(
                          event.target.value as (typeof COUNTRY_CODES)[number]["code"],
                        );
                        setPhoneInput("");
                        setErrorMessage("");
                      }}
                      className="cursor-pointer appearance-none bg-transparent pr-4 text-xs font-semibold text-[#102820] focus:outline-none sm:text-[13px]"
                    >
                      {COUNTRY_CODES.map((item) => (
                        <option key={item.code} value={item.code}>
                          {item.code}
                        </option>
                      ))}
                    </select>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 12"
                      fill="none"
                      className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[#52665b]"
                    >
                      <path
                        d="m3 4.5 3 3 3-3"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <span aria-hidden="true" className="mr-3 h-5 w-px bg-[#dce6df]" />

                  <input
                    ref={inputRef}
                    id="auth-mobile-number"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    value={phoneInput}
                    onChange={(event) => handlePhoneChange(event.target.value)}
                    placeholder="Enter mobile number"
                    className="w-full bg-transparent text-sm text-[#102820] placeholder:text-[#96a69d] focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <p role="alert" className="mt-2 text-xs font-medium text-[#dc2626]">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group mt-4 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#004832] py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#148c58] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#148c58]/40 disabled:cursor-wait disabled:opacity-70"
                >
                  <span>{isSubmitting ? "Verifying..." : "Continue"}</span>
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
              </form>

              {/* Divider */}
              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-[#e7ece8]" />
                <span className="text-[11px] font-medium text-[#7c8e84]">
                  or continue with
                </span>
                <span className="h-px flex-1 bg-[#e7ece8]" />
              </div>

              {/* 3 Social / Quick Options */}
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  aria-label="Continue with Google"
                  onClick={() => handleSocialPlaceholder("Google")}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#e3eae5] bg-white shadow-[0_2px_8px_rgba(16,40,32,0.04)] transition-colors hover:border-[#8fdab3]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
                      fill="#EA4335"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label="Continue with Apple"
                  onClick={() => handleSocialPlaceholder("Apple")}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#e3eae5] bg-white text-[#111827] shadow-[0_2px_8px_rgba(16,40,32,0.04)] transition-colors hover:border-[#8fdab3]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 28" className="h-5 w-5 fill-current">
                    <path d="M19.66 14.84c-.03-2.96 2.42-4.39 2.53-4.46-1.38-2.02-3.53-2.3-4.29-2.33-1.8-.19-3.55 1.08-4.47 1.08-.93 0-2.34-1.06-3.85-1.03-1.96.03-3.79 1.16-4.8 2.93-2.08 3.6-.53 8.9 1.47 11.81.99 1.43 2.16 3.03 3.69 2.97 1.49-.06 2.05-.96 3.85-.96 1.8 0 2.31.96 3.86.92 1.6-.02 2.61-1.43 3.58-2.86 1.14-1.66 1.6-3.28 1.62-3.36-.04-.02-3.16-1.21-3.19-4.71ZM16.72 6.08c.81-.99 1.36-2.36 1.21-3.74-1.17.05-2.61.78-3.44 1.76-.74.86-1.4 2.27-1.23 3.61 1.31.1 2.65-.66 3.46-1.63Z" />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label="Continue with Device OTP"
                  onClick={() => inputRef.current?.focus()}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#e3eae5] bg-white text-[#102820] shadow-[0_2px_8px_rgba(16,40,32,0.04)] transition-colors hover:border-[#8fdab3]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M10.5 6h3M11 17.5h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {socialHint && (
                <p className="mt-3 text-center text-[11px] font-medium text-[#148c58]">
                  {socialHint}
                </p>
              )}

              {/* Security Note */}
              <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-[#6d8176]">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 text-[#52665b]">
                  <path
                    d="M10 2.5 4 5v4.8c0 3.8 2.6 7.2 6 8.2 3.4-1 6-4.4 6-8.2V5l-6-2.5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m7.5 10.2 1.8 1.8 3.4-3.6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Your information is safe with us</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
