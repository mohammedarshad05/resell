import { Suspense } from "react";
import MintPageShell from "@/components/MintPageShell";
import { type ApiCategoryItem, fetchCategories } from "@/lib/api";
import CategoriesSection from "./CategoriesSection";
import CategoryCards from "./CategoryCards";

export const metadata = {
  title: "Choose a Category | Resell",
  description:
    "Select a category below to get an instant, accurate estimate for your used electronics.",
};

async function CategoriesListContent() {
  let categories: ApiCategoryItem[] | undefined;
  try {
    categories = await fetchCategories();
  } catch {
    categories = undefined;
  }
  return <CategoryCards categories={categories} />;
}

export default function CategoriesPage() {
  return (
    <MintPageShell>
      <CategoriesSection />
      <Suspense fallback={<CategoryCards />}>
        <CategoriesListContent />
      </Suspense>
    </MintPageShell>
  );
}
