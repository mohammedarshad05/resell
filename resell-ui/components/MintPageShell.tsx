import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

/**
 * Shared full-height page wrapper with sticky Navbar, mint gradient backdrop,
 * decorative radial blurs, and Footer across all interior routes.
 */
export default function MintPageShell({ children }: { children: ReactNode }) {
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
        {children}
      </div>
      <Footer />
    </main>
  );
}
