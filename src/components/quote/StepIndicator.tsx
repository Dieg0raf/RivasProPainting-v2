export default function StepIndicator({ step }: { step: 1 | 2 }) {
  return (
    <div className="mb-[17px] flex items-center gap-3 text-[15px] text-[#53627a] md:mb-[27px] md:gap-4">
      <span>Step {step} of 2</span>
      <i className="h-1 flex-1 bg-primary-red" aria-hidden="true" />
      <i className="h-1 flex-1 bg-[#dfe4eb]" aria-hidden="true">
        <span
          className={`block h-full origin-left bg-primary-red motion-safe:transition-transform motion-safe:duration-200 ${step === 2 ? "scale-x-100" : "scale-x-0"}`}
        />
      </i>
    </div>
  );
}
