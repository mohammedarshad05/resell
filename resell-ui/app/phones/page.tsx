import { Suspense } from "react";
import MintPageShell from "@/components/MintPageShell";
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
    <MintPageShell>
      <Suspense fallback={<PhoneBrandSection />}>
        <PhoneBrandsContent />
      </Suspense>
    </MintPageShell>
  );
}
