import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import QuotesSection from "./QuotesSection";

export const metadata: Metadata = {
  title: "My Quotes | Resell",
  description: "View your saved smartphone resale estimates.",
};

export default function QuotesPage() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-clip bg-[#f6f8f4] text-[#102820]">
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
        <QuotesSection />
      </div>
      <Footer />
    </main>
  );
}
