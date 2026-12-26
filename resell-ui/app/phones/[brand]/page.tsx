import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MintPageShell from "@/components/MintPageShell";
import {
  type ApiPaginationMeta,
  fetchBrandModels,
  mapApiBrandModelsToCatalog,
} from "@/lib/api";
import { PHONE_BRANDS } from "../brands";
import { type BrandModelCatalog, PHONE_MODELS_BY_BRAND } from "../models";
import PhoneModelSection from "./PhoneModelSection";

type PageProps = {
  params: Promise<{ brand: string }>;
};

export function generateStaticParams() {
  return PHONE_BRANDS.map((brand) => ({ brand: brand.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { brand: brandSlug } = await params;
  const normalizedSlug = brandSlug.toLowerCase();
  const staticBrand = PHONE_BRANDS.find((item) => item.id === normalizedSlug);
  const brandName =
    staticBrand?.name ??
    normalizedSlug.charAt(0).toUpperCase() + normalizedSlug.slice(1);

  return {
    title: `Choose your ${brandName} model | Resell`,
    description: `Pick your ${brandName} smartphone model to get an accurate instant resale estimate.`,
  };
}

async function BrandModelsContent({ params }: PageProps) {
  const { brand: brandSlug } = await params;
  const normalizedSlug = decodeURIComponent(brandSlug).toLowerCase();
  const staticBrand = PHONE_BRANDS.find((item) => item.id === normalizedSlug);
  const staticCatalog = PHONE_MODELS_BY_BRAND[normalizedSlug];

  let brandName = staticBrand?.name ?? normalizedSlug;
  let catalog: BrandModelCatalog | null = null;
  let initialPagination: ApiPaginationMeta | null = null;
  let usingApi = false;

  try {
    const apiData = await fetchBrandModels(normalizedSlug, { limit: 24 });
    brandName = apiData.brand.name;
    catalog = mapApiBrandModelsToCatalog(apiData);
    initialPagination = apiData.pagination ?? null;
    usingApi = true;
  } catch {
    if (staticBrand && staticCatalog) {
      catalog = staticCatalog;
    }
  }

  if (!catalog) {
    notFound();
  }

  return (
    <PhoneModelSection
      brandId={normalizedSlug}
      brandName={brandName}
      catalog={catalog}
      initialPagination={initialPagination}
      usingApi={usingApi}
    />
  );
}

export default function BrandModelsPage({ params }: PageProps) {
  return (
    <MintPageShell>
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
    </MintPageShell>
  );
}
