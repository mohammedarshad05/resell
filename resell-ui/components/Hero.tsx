import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-2 px-6 pb-20 pt-10 sm:px-10 sm:pt-14 md:grid-cols-[1.05fr_0.95fr] md:pb-24 md:pt-12">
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
                className="absolute -bottom-2 left-0 h-[16px] w-full overflow-visible"
                viewBox="0 0 202 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M5 9C68.3333 1.66667 131 -0.333333 193 3M60 14C106.667 5.33333 152.333 2.33333 197 5"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  stroke="#148C58"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-6 text-[#425b50] sm:text-base">
            Select a category below to get an instant, accurate estimate for
            your used electronics.
          </p>
        </div>

        <div className="relative mx-auto -my-2 w-full max-w-[610px] md:-my-8">
          <Image
            src="/images/hero-image.png"
            alt="Smartphones with an instant resale estimate"
            width={888}
            height={599}
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            className="h-auto w-full drop-shadow-[0_20px_28px_rgba(0,68,43,0.12)]"
          />
        </div>
      </div>
    </section>
  );
}