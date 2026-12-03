import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { PHONE_BRANDS } from "../brands";
import { PHONE_MODELS_BY_BRAND } from "../models";
import PhoneModelSection from "./PhoneModelSection";

type PageProps = {
  params: Promise<{ brand: string }>;
};

export function generateStaticParams() {
  return PHONE_BRANDS.map((brand) => ({ brand: brand.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { brand: brandSlug } = await params;
  const brand = PHONE_BRANDS.find((item) => item.id === brandSlug.toLowerCase());

  if (!brand) {
    return {
      title: "Select Model | Resell",
    };
  }

  return {
    title: `Choose your ${brand.name} model | Resell`,
    description: `Pick your ${brand.name} smartphone model to get an accurate instant resale estimate.`,
  };
}

async function BrandModelsContent({ params }: PageProps) {
  const { brand: brandSlug } = await params;
  const normalizedSlug = brandSlug.toLowerCase();
  const brand = PHONE_BRANDS.find((item) => item.id === normalizedSlug);
  const catalog = PHONE_MODELS_BY_BRAND[normalizedSlug];

  if (!brand || !catalog) {
    notFound();
  }

  return (
    <PhoneModelSection
      brandId={brand.id}
      brandName={brand.name}
      catalog={catalog}
    />
  );
}

export default function BrandModelsPage({ params }: PageProps) {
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

        <Suspense
          fallback={
            <section className="relative py-12 lg:py-20">
              <div className="lg:container mx-auto px-4">
                <div className="h-96 animate-pulse rounded-2xl bg-white/60" />
              </div>
            </section>
          }
        >
          <BrandModelsContent params={params} />
        </Suspense>
      </div>

      <Footer />
    </main>
  );
}
