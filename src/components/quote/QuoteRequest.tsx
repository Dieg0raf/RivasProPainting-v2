"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../shared/motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema } from "@/components/shared/utils";
import { PHONE_DISPLAY } from "@/components/header/utils";
import QuoteIntro from "./QuoteIntro";
import StepIndicator from "./StepIndicator";
import ServiceStep from "./ServiceStep";
import ContactStep from "./ContactStep";
import QuoteSuccess from "./QuoteSuccess";
import { STEP_ONE_FIELDS, type QuoteFormValues } from "./quoteConfig";

const SUBMIT_ERROR = `We couldn't send your request. Please try again, or call us at ${PHONE_DISPLAY}.`;

export default function QuoteRequest() {
  const [step, setStep] = useState<1 | 2>(1);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const shownStep = useRef(step);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      message: "",
      services: [],
    },
  });

  const services = watch("services");

  // Move focus to the new step's heading so keyboard and screen reader users follow along.
  // Layout effect: the step change lands after an awaited validation, so a passive effect
  // could paint the new step at full opacity for a frame before the animation starts.
  useLayoutEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    const content = paneRef.current?.querySelector<HTMLElement>("[data-step]");
    if (content && !prefersReducedMotion()) {
      content.animate?.(
        [{ opacity: 0.4, transform: `translateX(${step === 2 ? 9 : -9}px)` },
         { opacity: 1, transform: "none" }],
        { duration: 210, easing: "ease-out" }
      );
    }
    const heading = paneRef.current?.querySelector<HTMLElement>("h2");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
    paneRef.current?.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [step]);

  const toggleService = (id: string) => {
    const next = services.includes(id)
      ? services.filter((s) => s !== id)
      : [...services, id];
    setValue("services", next, { shouldValidate: !!errors.services });
  };

  const goToContact = async () => {
    if (await trigger([...STEP_ONE_FIELDS])) setStep(2);
  };

  const onSubmit = async (values: QuoteFormValues) => {
    setSubmitError(null);
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data || data.error) {
        setSubmitError(SUBMIT_ERROR);
        return;
      }
      setSent(true);
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    } catch (error) {
      console.error(error);
      setSubmitError(SUBMIT_ERROR);
    }
  };

  if (sent) return <QuoteSuccess />;

  return (
    <div className="flex-1 bg-white text-primary-blue md:grid md:grid-cols-[36%_1fr]">
      <QuoteIntro />
      <div
        ref={paneRef}
        className="scroll-mt-24 px-[18px] py-6 md:self-center md:px-[52px] md:py-[46px]"
      >
        <StepIndicator step={step} />
        <div data-step={step}>
          {step === 1 ? (
            <ServiceStep
              selected={services}
              onToggle={toggleService}
              error={errors.services?.message}
              onContinue={goToContact}
            />
          ) : (
            <ContactStep
              register={register}
              errors={errors}
              isSubmitting={isSubmitting}
              submitError={submitError}
              onBack={() => {
                setSubmitError(null);
                setStep(1);
              }}
              onSubmit={handleSubmit(onSubmit)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
