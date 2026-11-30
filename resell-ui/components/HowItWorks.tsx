const steps = [
  {
    number: "01",
    title: "Select Device & Condition",
    description: "Choose your phone model and answer a few quick questions.",
    icon: "phone",
  },
  {
    number: "02",
    title: "Get Your Instant Estimate",
    description: "Our pricing algorithm will instantly calculate the best possible resale value.",
    icon: "tag",
  },
  {
    number: "03",
    title: "Complete Your Sale",
    description: "Drop it off or opt for free pickup to get paid quickly.",
    icon: "check",
  },
];

function StepIcon({ kind }: { kind: string }) {
  if (kind === "phone") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
        <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M10 6h4M11 18h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "tag") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
        <path d="m20 13-7 7-10-10V3h7l10 10Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <circle cx="7.5" cy="7.5" r="1" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
      <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#f7f8f5] px-6 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-[#102820] sm:text-3xl">
            <span aria-hidden="true" className="h-7 w-[3px] rounded-full bg-[#148c58]" />
            How It Works
          </h2>
          <p className="mt-3 text-sm text-[#66776e]">
            Select your device and condition to get your instant resale quote.
          </p>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-[#e7ece8] bg-white p-5 shadow-[0_8px_24px_rgba(24,56,40,0.07)] sm:p-6"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d9f3e3] text-[#08734a]">
                  <StepIcon kind={step.icon} />
                </span>
                <span className="text-sm font-semibold text-[#8b9b91]">{step.number}</span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#102820]">{step.title}</h3>
              <p className="mt-2 text-xs leading-5 text-[#6b7b72]">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}