import CategoryCards from "@/components/CategoryCards";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Choose a Category | Resell",
  description:
    "Select a category below to get an instant, accurate estimate for your used electronics.",
};

export default function CategoriesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8f4] text-[#102820] flex flex-col justify-between">
      <div className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#f8fbf7_0%,#e6f5eb_68%,#c9ead7_100%)] pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-48 top-40 h-[28rem] w-[28rem] rounded-full bg-[#d4efdf]/80 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-52 top-8 h-[42rem] w-[42rem] rounded-full bg-[#b7e2ca]/65 blur-3xl"
        />

        <Navbar />

        <section className="pt-14 pb-8 sm:pt-20 sm:pb-12">
          <div className="lg:container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#c9f0d9] px-3 py-1.5 text-[11px] font-semibold text-[#075c3a] sm:text-xs">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#148c58]" />
                Get the best value
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-[#102820] sm:text-4xl lg:text-5xl">
                Choose a category
              </h1>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#425b50] sm:text-base">
                Select a category below to get an instant, accurate estimate for your used electronics.
              </p>
            </div>
          </div>
        </section>

        <CategoryCards className="mt-4 sm:mt-6" />
      </div>

      <Footer />
    </main>
  );
}
