import { Suspense } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { type ApiBrandSummary, fetchPhoneBrands } from "@/lib/api";
import PhoneBrandSection from "./PhoneBrandSection";

export const metadata = {
  title: "Select Phone Brand | Resell",
  description:
    "Choose your phone brand to get started and estimate your device's current market value.",
};

async function PhoneBrandsContent() {
  let apiBrands: ApiBrandSummary[] | undefined;
  try {
    apiBrands = await fetchPhoneBrands();
  } catch {
    apiBrands = undefined;
  }

  return <PhoneBrandSection apiBrands={apiBrands} />;
}

export default function PhonesPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#f6f8f4] text-[#102820] flex flex-col">
      <Navbar />
      <div className="relative isolate flex-1 overflow-hidden bg-[linear-gradient(115deg,#f8fbf7_0%,#e6f5eb_68%,#c9ead7_100%)] pt-[78px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-48 top-40 h-[28rem] w-[28rem] rounded-full bg-[#d4efdf]/80 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-52 top-8 h-[42rem] w-[42rem] rounded-full bg-[#b7e2ca]/65 blur-3xl"
        />

        <Suspense fallback={<PhoneBrandSection />}>
          <PhoneBrandsContent />
        </Suspense>
      </div>

      <Footer />
    </main>
  );
}
