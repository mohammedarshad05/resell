const questions = [
  {
    question: "How do you calculate the resale value?",
    answer:
      "The estimate is based on your device model and the condition details you provide.",
  },
  {
    question: "What happens if my device has undisclosed damage?",
    answer:
      "The device is checked before a final offer. If its condition differs from your answers, the estimate may be adjusted.",
  },
  {
    question: "How and when do I get paid?",
    answer:
      "Payment details will be shared when the device sale process is available.",
  },
];

export default function Faq() {
  return (
    <section
      id="faq"
      className="bg-[linear-gradient(110deg,#eef8f0_0%,#dcefe3_100%)] py-12 lg:py-20"
    >
      <div className="lg:container mx-auto px-4">
        <div className="grid gap-8 rounded-[22px] bg-white/90 p-6 shadow-[0_12px_32px_rgba(26,65,46,0.04)] sm:p-8 md:grid-cols-[0.85fr_1.5fr] md:gap-12 md:p-10">
          <div>
            <h2 className="flex items-start gap-2 text-xl font-bold leading-tight tracking-tight text-[#102820]">
              <span
                aria-hidden="true"
                className="mt-0.5 h-7 w-[3px] shrink-0 rounded-full bg-[#148c58]"
              />
              Frequently Asked Questions
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#718078]">
              Find answers to common questions about our resale process.
            </p>
          </div>

          <div className="divide-y divide-[#e7ece8]">
            {questions.map((item) => (
              <details key={item.question} className="group py-4 first:pt-0 last:pb-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-[#30443a] marker:hidden">
                  {item.question}
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-lg font-light text-[#456557] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-xl pr-8 pt-3 text-xs leading-5 text-[#748178]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
