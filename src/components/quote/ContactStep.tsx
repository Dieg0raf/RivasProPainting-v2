import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Loader2 } from "lucide-react";
import type { QuoteFormValues } from "./quoteConfig";

type Props = {
  register: UseFormRegister<QuoteFormValues>;
  errors: FieldErrors<QuoteFormValues>;
  isSubmitting: boolean;
  submitError: string | null;
  onBack: () => void;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
};

type FieldName = Exclude<keyof QuoteFormValues, "services">;

const FIELDS: {
  name: FieldName;
  label: string;
  wide?: boolean;
  type?: string;
  autoComplete: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}[] = [
  { name: "first_name", label: "First name", autoComplete: "given-name" },
  { name: "last_name", label: "Last name", autoComplete: "family-name" },
  {
    name: "email",
    label: "Email",
    wide: true,
    type: "email",
    autoComplete: "email",
    inputMode: "email",
  },
  {
    name: "phone",
    label: "Phone",
    wide: true,
    type: "tel",
    autoComplete: "tel",
    inputMode: "tel",
  },
];

const controlClass = (invalid: boolean) =>
  `mt-[7px] block w-full rounded-[3px] border bg-white p-[13px] text-base font-normal text-primary-blue outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/20 ${
    invalid ? "border-[#ae1834]" : "border-[#adb8c5]"
  }`;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={id} className="mt-1 block text-sm font-normal text-[#ae1834]">
      {message}
    </span>
  );
}

export default function ContactStep({
  register,
  errors,
  isSubmitting,
  submitError,
  onBack,
  onSubmit,
}: Props) {
  return (
    <div>
      <h2 className="text-[26px] font-bold tracking-[-1px] md:text-[35px] md:tracking-[-1.5px]">
        How can we reach you?
      </h2>
      <form
        noValidate
        onSubmit={onSubmit}
        className="mt-6 grid grid-cols-2 gap-3 md:gap-4"
      >
        {FIELDS.map(({ name, label, wide, type, autoComplete, inputMode }) => {
          const message = errors[name]?.message;
          return (
            <label
              key={name}
              className={`min-w-0 text-sm font-bold md:text-base ${wide ? "col-span-2" : ""}`}
            >
              {label}
              <input
                type={type ?? "text"}
                autoComplete={autoComplete}
                inputMode={inputMode}
                aria-invalid={!!message}
                aria-describedby={message ? `${name}-error` : undefined}
                className={controlClass(!!message)}
                {...register(name)}
              />
              <FieldError id={`${name}-error`} message={message} />
            </label>
          );
        })}

        <label className="col-span-2 min-w-0 text-sm font-bold md:text-base">
          Project details
          <textarea
            placeholder="Which rooms or surfaces?"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${controlClass(!!errors.message)} h-[100px] resize-y`}
            {...register("message")}
          />
          <FieldError id="message-error" message={errors.message?.message} />
        </label>

        {submitError && (
          <p
            role="alert"
            className="col-span-2 rounded border border-[#ae1834]/40 bg-[#ae1834]/5 p-3 text-[15px] font-semibold text-[#ae1834]"
          >
            {submitError}
          </p>
        )}

        <div className="col-span-2 grid grid-cols-[1fr_2.5fr] gap-3 md:gap-4">
          <button
            type="button"
            onClick={onBack}
            disabled={isSubmitting}
            className="rounded border border-[#a9b6c6] bg-white font-semibold transition-colors hover:bg-[#edf3f8] disabled:opacity-60"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="flex items-center justify-center gap-2 rounded bg-primary-red px-2 py-[15px] font-semibold text-white transition-colors hover:bg-[#bc2233] disabled:opacity-70 md:px-[22px] md:py-[17px]"
          >
            {isSubmitting && (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            )}
            {isSubmitting ? "Sending…" : "Request my free quote"}
          </button>
        </div>
      </form>
    </div>
  );
}
