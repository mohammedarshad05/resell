import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative py-12 lg:py-20">
      <div className="lg:container mx-auto px-4">
        <div className="grid items-center gap-4 md:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10 max-w-xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#c9f0d9] px-3 py-1.5 text-[11px] font-semibold text-[#075c3a] sm:text-xs">
              <span aria-hidden="true" className="text-[#148c58]">↗</span>
              Get the best value
            </p>
            <h1 className="text-[clamp(2.15rem,3.8vw,3.25rem)] font-bold leading-[1.03] tracking-[-0.055em] text-[#102820]">
              Know your device&apos;s true resale value in{" "}
              <span className="relative inline-block whitespace-nowrap text-[#148c58]">
                seconds.
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 h-[15px] w-full overflow-visible"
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
            <p className="mt-5 max-w-md text-sm leading-6 text-[#425b50] sm:text-base">
              Select a category below to get an instant, accurate estimate for
              your used electronics.
            </p>
            <div className="mt-10">
              <Link
                href="/categories"
                className="group inline-flex items-center justify-center gap-4 whitespace-nowrap rounded-md bg-[#004832] text-base font-semibold uppercase leading-[1.66] tracking-[-0.03em] text-white no-underline transition-all duration-500 px-12 py-4"
              >
                <span>CHOOSE A CATEGORY</span>
                <svg
                  className="transform transition-transform duration-300 group-hover:translate-x-[6px]"
                  width="14"
                  height="11"
                  viewBox="0 0 16 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.699951 6.2002H14.7M9.19995 0.700195L14.7 6.2002L9.19995 11.7002"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-153">
            <Image
              src="/images/hero-image.webp"
              alt="Smartphones with an instant resale estimate"
              width={888}
              height={599}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              className="h-auto w-full drop-shadow-[0_20px_28px_rgba(0,68,43,0.12)]"
            />

            {/* Connector line from green dot to Instant Estimate card */}
            <svg
              aria-hidden="true"
              viewBox="0 0 888 599"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              shapeRendering="geometricPrecision"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
            >
              <path
                d="M 480 383 L 568 162 Q 575 145 593 145 L 690 145"
                pathLength={1}
                stroke="#148C58"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-callout-line"
              />
            </svg>

            {/* 20px 60%-opacity green dot with light-green circle border */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[54%] top-[64%] z-20 -translate-x-1/2 -translate-y-1/2"
            >
              <span className="animate-dot-pulse absolute inset-0 rounded-full border border-[#86efac]/70" />
              <span className="animate-dot-in relative flex h-[20px] w-[20px] items-center justify-center rounded-full border-2 border-[#86efac] bg-[#148c58]/60 shadow-[0_0_14px_rgba(20,140,88,0.45)]">
                <span className="h-2 w-2 rounded-full bg-[#d1fae5]" />
              </span>
            </span>

            {/* Floating Instant Estimate card */}
            <div className="animate-estimate-card absolute right-0 top-[12%] z-20 flex items-center gap-2.5 rounded-2xl border border-[#ccebd7] bg-[#f4fbf6]/95 px-3 py-2 shadow-[0_14px_30px_rgba(0,68,43,0.14)] backdrop-blur-sm sm:-right-5 sm:top-[14%] sm:gap-3.5 sm:px-4 sm:py-3 lg:-right-8">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#cbeed8] text-[#148c58] sm:h-11 sm:w-11">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 sm:h-5 sm:w-5"
                >
                  <path
                    d="M4 16L10 10L13.5 13.5L20 7M14.5 7H20V12.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <p className="text-[10px] font-medium leading-tight text-[#1e352b] sm:text-xs">
                  Instant Estimate
                </p>
                <p className="mt-0.5 text-sm font-bold leading-none tracking-tight text-[#0f241c] sm:text-xl">
                  ₹xx,xxx
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}