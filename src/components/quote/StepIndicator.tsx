export default function StepIndicator({ step }: { step: 1 | 2 }) {
  return (
    <div
      className="mb-[17px] flex items-center gap-3 text-[15px] text-[#53627a] md:mb-[27px] md:gap-4"
      aria-label={`Step ${step} of 2`}
    >
      <span aria-hidden="true">Step {step} of 2</span>
      <i className="h-1 flex-1 bg-primary-red" aria-hidden="true" />
      <i
        className={`h-1 flex-1 ${step === 2 ? "bg-primary-red" : "bg-[#dfe4eb]"}`}
        aria-hidden="true"
      />
    </div>
  );
}
