import type { Metadata } from "next";
import MintPageShell from "@/components/MintPageShell";
import QuotesSection from "./QuotesSection";

export const metadata: Metadata = {
  title: "My Quotes | Resell",
  description: "View your saved smartphone resale estimates.",
};

export default function QuotesPage() {
  return (
    <MintPageShell>
      <QuotesSection />
    </MintPageShell>
  );
}
