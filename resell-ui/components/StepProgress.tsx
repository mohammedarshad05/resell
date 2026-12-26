interface StepProgressProps {
  step: 1 | 2 | 3 | 4;
  label: string;
}

/** Shared step pill + 4-segment progress bar for the phone valuation flow. */
export default function StepProgress({ step, label }: StepProgressProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3.5">
      <span className="inline-flex items-center rounded-full bg-[#c9f0d9] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#075c3a]">
        {label}
      </span>
      <div aria-label={`Step ${step} of 4`} className="flex items-center gap-1.5">
        {[1, 2, 3, 4].map((index) => (
          <span
            key={index}
            className={`h-1 w-10 rounded-full sm:w-12 ${
              index <= step ? "bg-[#148c58]" : "bg-[#dce6df]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
