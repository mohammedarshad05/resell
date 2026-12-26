import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MintPageShell from "@/components/MintPageShell";
import { fetchModelDetail, mapApiModelDetailToItem } from "@/lib/api";
import { PHONE_BRANDS } from "../../brands";
import { PHONE_MODELS_BY_BRAND, type PhoneModelItem } from "../../models";
import PhoneVariantSection from "./PhoneVariantSection";

type PageProps = {
  params: Promise<{ brand: string; model: string }>;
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
  const staticBrand = PHONE_BRANDS.find((item) => item.id === normalizedBrand);
  const staticModel = PHONE_MODELS_BY_BRAND[normalizedBrand]?.models.find(
    (item) => item.id === modelSlug.toLowerCase(),
  );

  const displayName = staticModel?.name ?? modelSlug.replace(/-/g, " ");
  if (!staticBrand && !staticModel) {
    return {
      title: `${displayName} | Resell`,
    };
  }

  return {
    title: `Sell Old ${displayName} | Resell`,
    description: `Choose your ${displayName} storage variant to check its market resale value.`,
  };
}

async function ModelVariantContent({ params }: PageProps) {
  const { brand: brandSlug, model: modelSlug } = await params;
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

  if (!model) {
    notFound();
  }

  return (
    <PhoneVariantSection
      brandId={normalizedBrand}
      brandName={brandName}
      model={model}
    />
  );
}

export default function ModelVariantPage({ params }: PageProps) {
  return (
    <MintPageShell>
      <Suspense
        fallback={
          <section className="relative py-12 lg:py-20">
            <div className="lg:container mx-auto px-4">
              <div className="h-96 animate-pulse rounded-3xl bg-white/60" />
            </div>
          </section>
        }
      >
        <ModelVariantContent params={params} />
      </Suspense>
    </MintPageShell>
  );
}
