export default function CategoriesSection() {
  return (
    <section className="py-12 lg:py-20">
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
  );
}
