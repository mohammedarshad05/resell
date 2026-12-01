"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { animateHeroImage } from "./script";

export default function Hero() {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    return animateHeroImage(imageRef.current);
  }, []);
  return (
    <section className="relative py-12 lg:py-20">
      <div className="lg:container mx-auto px-4">
        <div className="grid items-center gap-2 md:grid-cols-[1.05fr_0.95fr]">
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

          <div className="relative mx-auto  w-full max-w-153">
            <Image
              ref={imageRef}
              src="/images/iphone.png"
              alt="Smartphones with an instant resale estimate"
              width={888}
              height={599}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              className="h-auto w-full drop-shadow-[0_20px_28px_rgba(0,68,43,0.12)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}