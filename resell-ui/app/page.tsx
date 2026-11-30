import CategoryCards from "@/components/CategoryCards";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8f4] text-[#102820]">
      <div className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#f8fbf7_0%,#e6f5eb_68%,#c9ead7_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-48 top-40 h-[28rem] w-[28rem] rounded-full bg-[#d4efdf]/80 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-52 top-8 h-[42rem] w-[42rem] rounded-full bg-[#b7e2ca]/65 blur-3xl"
        />
        <Navbar />
        <Hero />
        <CategoryCards />
      </div>
      <HowItWorks />
      <Faq />
      <Footer />
      {/* The API-connected estimator is preserved in components/QuoteEstimator.tsx and is not mounted here. */}
    </main>
  );
}
