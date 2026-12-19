import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { fetchModelDetail, mapApiModelDetailToItem } from "@/lib/api";
import { PHONE_BRANDS } from "../../../brands";
import { PHONE_MODELS_BY_BRAND, type PhoneModelItem } from "../../../models";
import PhoneDetailsSection from "./PhoneDetailsSection";

type PageProps = {
  params: Promise<{ brand: string; model: string }>;
  searchParams: Promise<{ variant?: string }>;
};

export function generateStaticParams() {
  return PHONE_BRANDS.flatMap((brand) => {
    const catalog = PHONE_MODELS_BY_BRAND[brand.id];
    if (!catalog) return [];
    return catalog.models.map((model) => ({
      brand: brand.id,
      model: model.id,
    }));
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { brand: brandSlug, model: modelSlug } = await params;
  const normalizedBrand = brandSlug.toLowerCase();
  const staticModel = PHONE_MODELS_BY_BRAND[normalizedBrand]?.models.find(
    (item) => item.id === modelSlug.toLowerCase(),
  );
  const displayName = staticModel?.name ?? modelSlug.replace(/-/g, " ");

  return {
    title: `${displayName} Condition Details | Resell`,
    description: `Answer a few quick questions about your ${displayName} to get its exact resale value.`,
  };
}

async function ModelDetailsContent({ params, searchParams }: PageProps) {
  const [{ brand: brandSlug, model: modelSlug }, { variant: variantSlug }] =
    await Promise.all([params, searchParams]);

  const normalizedBrand = brandSlug.toLowerCase();
  const normalizedModel = modelSlug.toLowerCase();

  let brandName =
    PHONE_BRANDS.find((item) => item.id === normalizedBrand)?.name ??
    normalizedBrand;
  let model: PhoneModelItem | null = null;

  try {
    const apiData = await fetchModelDetail(normalizedBrand, normalizedModel);
    brandName = apiData.brand.name;
    model = mapApiModelDetailToItem(apiData);
  } catch {
    model =
      PHONE_MODELS_BY_BRAND[normalizedBrand]?.models.find(
        (item) => item.id === normalizedModel,
      ) ?? null;
  }

  if (!model || model.variants.length === 0) {
    notFound();
  }

  const selectedVariant =
    model.variants.find((item) => item.id === variantSlug?.toLowerCase()) ??
    model.variants[0];

  return (
    <PhoneDetailsSection
      brandId={normalizedBrand}
      brandName={brandName}
      model={model}
      selectedVariant={selectedVariant}
    />
  );
}

export default function ModelDetailsPage({ params, searchParams }: PageProps) {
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
                <div className="h-[34rem] animate-pulse rounded-3xl bg-white/60" />
              </div>
            </section>
          }
        >
          <ModelDetailsContent params={params} searchParams={searchParams} />
        </Suspense>
      </div>

      <Footer />
    </main>
  );
}
