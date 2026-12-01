import Link from "next/link";

const categories = [
  { name: "Phones", status: "Active", kind: "phone", available: true },
  { name: "Laptops", status: "Coming Soon", kind: "laptop", available: false },
  { name: "Audio", status: "Coming Soon", kind: "audio", available: false },
  { name: "Gaming", status: "Coming Soon", kind: "gaming", available: false },
];

function CategoryArtwork({ kind }: { kind: string }) {
  if (kind === "phone") {
    return (
      <svg aria-hidden="true" viewBox="0 0 72 80" className="h-[68px] w-[62px]">
        <defs>
          <linearGradient id="phone-screen" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#283d36" />
            <stop offset="1" stopColor="#050a08" />
          </linearGradient>
        </defs>
        <rect x="21" y="4" width="35" height="70" rx="8" fill="#111b17" />
        <rect x="24" y="8" width="29" height="62" rx="6" fill="url(#phone-screen)" />
        <path d="M27 58c10-3 15-15 26-23v35H27V58Z" fill="#439e72" opacity=".8" />
        <rect x="34" y="10" width="9" height="2" rx="1" fill="#26352e" />
      </svg>
    );
  }

  if (kind === "laptop") {
    return (
      <svg aria-hidden="true" viewBox="0 0 96 72" className="h-[62px] w-[86px]">
        <rect x="18" y="8" width="60" height="42" rx="3" fill="#aeb8b3" />
        <rect x="21" y="11" width="54" height="36" rx="1.5" fill="#e5e9e6" />
        <path d="M10 53h76l-6 7H16l-6-7Z" fill="#9ba7a0" />
        <path d="M39 55h18" stroke="#718078" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "audio") {
    return (
      <svg aria-hidden="true" viewBox="0 0 80 80" className="h-[68px] w-[68px]">
        <path d="M16 43v-5a24 24 0 0 1 48 0v5" fill="none" stroke="#8c9690" strokeWidth="7" strokeLinecap="round" />
        <rect x="11" y="39" width="15" height="25" rx="7" fill="#343d38" />
        <rect x="54" y="39" width="15" height="25" rx="7" fill="#343d38" />
        <path d="M18 45v13M61 45v13" stroke="#69766e" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 88 72" className="h-[62px] w-[78px]">
      <rect x="11" y="15" width="10" height="43" rx="3" fill="#232b27" />
      <rect x="24" y="20" width="44" height="38" rx="6" fill="#313b35" />
      <path d="M68 31h9v16h-9" fill="#18211c" />
      <circle cx="37" cy="35" r="3" fill="#a7b3ac" />
      <circle cx="54" cy="43" r="3" fill="#a7b3ac" />
      <path d="M37 43h.1M45 35h.1" stroke="#a7b3ac" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function CategoryCards({
  className = "",
}: {
  className?: string;
} = {}) {
  return (
    <section
      id="categories"
      aria-label="Device categories"
      className={`relative z-10 py-12 lg:py-20 ${className}`.trim()}
    >
      <div className="lg:container mx-auto px-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {categories.map((category) => {
            const className = `relative min-h-[132px] rounded-2xl border border-transparent bg-white p-3 text-left transition-colors duration-300 ease-out focus-visible:outline-none sm:min-h-[148px] sm:p-4 ${
              category.available
                ? "group hover:border-[#36ad74] focus-visible:border-[#36ad74]"
                : ""
            }`;
            const content = (
              <>
                <div className="flex h-[76px] items-center justify-center sm:h-[88px]">
                  <CategoryArtwork kind={category.kind} />
                </div>
                <div className="mt-1 flex h-7 items-center justify-between">
                  <span className="text-sm font-semibold text-[#273b31] transition-colors duration-300 ease-out group-hover:text-[#004832]">
                    {category.name}
                  </span>
                  {category.available && (
                    <span className="flex h-7 w-7 -translate-x-1.5 scale-95 items-center justify-center rounded-full bg-[#004832] text-white opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                        <path d="M4 10h11m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  )}
                </div>
                <span
                  className={`absolute right-3 top-3 rounded-full px-2 py-1 text-[9px] font-semibold ${
                    category.available
                      ? "bg-[#d5f3e1] text-[#147345]"
                      : "bg-[#f0f1ef] text-[#7b837e]"
                  }`}
                >
                  {category.available ? "● Active" : category.status}
                </span>
              </>
            );

            return category.available ? (
              <Link key={category.name} href="#how-it-works" className={className}>
                {content}
              </Link>
            ) : (
              <article
                key={category.name}
                aria-label={`${category.name}, coming soon`}
                className={className}
              >
                {content}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
