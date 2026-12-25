"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { BUDGETS, PROJECT_TYPES, contactSchema, type Budget, type ProjectType } from "@/lib/validation";
import { cn } from "@/lib/utils";

interface FieldErrors {
  [key: string]: string | undefined;
}

export function ContactForm() {
  const router = useRouter();
  const formId = useId();
  const [projectType, setProjectType] = useState<ProjectType>("Brand Identity");
  const [budget, setBudget] = useState<Budget>("$8k – $15k");
  const [values, setValues] = useState({ name: "", email: "", company: "", message: "", timeline: "", website: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting">("idle");

  const update = (field: keyof typeof values) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const parsed = contactSchema.safeParse({ ...values, projectType, budget });
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "form");
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setFormError("Please review the highlighted fields.");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
      };
      if (!response.ok || !result.ok) {
        setErrors(result.fieldErrors ?? {});
        setFormError(result.message ?? "Something went wrong. Please try again.");
        setStatus("idle");
        return;
      }
      router.push(
        `/contact/received?scope=${encodeURIComponent(projectType)}&budget=${encodeURIComponent(budget)}`,
      );
    } catch {
      setFormError("Network error — please check your connection and try again.");
      setStatus("idle");
    }
  }

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-8"
      aria-describedby={formError ? `${formId}-error` : undefined}
    >
      {/* Step 01 — project type */}
      <fieldset className="flex flex-col gap-3">
        <legend className="type-label mb-3 text-obsidian">
          ०१ / 01 — What are we building? <span aria-hidden="true">*</span>
        </legend>
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Project type">
          {PROJECT_TYPES.map((type) => {
            const selected = projectType === type;
            return (
              <button
                key={type}
                type="button"
                aria-pressed={selected}
                onClick={() => setProjectType(type)}
                className={cn(
                  "rounded-full px-[17px] py-[9px] text-[15px] font-medium leading-5 transition-colors duration-150",
                  selected
                    ? "bg-obsidian px-4 py-[8.5px] text-bone"
                    : "border border-obsidian/30 bg-transparent text-obsidian hover:border-obsidian",
                )}
              >
                {type}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Step 02 — budget */}
      <fieldset className="flex flex-col gap-3">
        <legend className="type-label mb-3 text-obsidian">
          ०२ / 02 — Estimated budget <span aria-hidden="true">*</span>
        </legend>
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Estimated budget">
          {BUDGETS.map((option) => {
            const selected = budget === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setBudget(option)}
                className={cn(
                  "rounded-full px-[17px] py-[9px] text-[15px] font-medium leading-5 transition-colors duration-150",
                  selected
                    ? "bg-obsidian px-4 py-[8.5px] text-bone"
                    : "border border-obsidian/30 bg-transparent text-obsidian hover:border-obsidian",
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Step 03 — details */}
      <fieldset className="flex flex-col gap-5">
        <legend className="type-label mb-1 text-obsidian">०३ / 03 — Your details</legend>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="type-label text-obsidian">
              Your name <span aria-hidden="true">*</span>
            </span>
            <input
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Aarav Mehta"
              value={values.name}
              onChange={(event) => update("name")(event.target.value)}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? `${formId}-name-error` : undefined}
              className="w-full border-b border-obsidian/25 bg-transparent pb-[13px] pt-3 text-[18px] leading-[27px] text-obsidian placeholder:text-slate/60 focus:border-obsidian focus:outline-none"
            />
            {errors.name && (
              <span id={`${formId}-name-error`} className="mt-1 flex items-center gap-2 text-[13px] font-medium">
                <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
                {errors.name}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-1">
            <span className="type-label text-obsidian">
              Work email <span aria-hidden="true">*</span>
            </span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="aarav@company.com"
              value={values.email}
              onChange={(event) => update("email")(event.target.value)}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? `${formId}-email-error` : undefined}
              className="w-full border-b border-obsidian/25 bg-transparent pb-[13px] pt-3 text-[18px] leading-[27px] text-obsidian placeholder:text-slate/60 focus:border-obsidian focus:outline-none"
            />
            {errors.email && (
              <span id={`${formId}-email-error`} className="mt-1 flex items-center gap-2 text-[13px] font-medium">
                <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
                {errors.email}
              </span>
            )}
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className="type-label text-obsidian">Company / website</span>
          <input
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="https://company.com"
            value={values.company}
            onChange={(event) => update("company")(event.target.value)}
            className="w-full border-b border-obsidian/25 bg-transparent pb-[13px] pt-3 text-[18px] leading-[27px] text-obsidian placeholder:text-slate/60 focus:border-obsidian focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="type-label text-obsidian">
            Project goals &amp; timeline <span aria-hidden="true">*</span>
          </span>
          <textarea
            name="message"
            required
            rows={3}
            placeholder="Tell us about your project goals and timeline..."
            value={values.message}
            onChange={(event) => update("message")(event.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? `${formId}-message-error` : undefined}
            className="w-full resize-y border-b border-obsidian/25 bg-transparent pb-4 pt-3 text-[18px] leading-[27px] text-obsidian placeholder:text-slate/60 focus:border-obsidian focus:outline-none"
          />
          {errors.message && (
            <span id={`${formId}-message-error`} className="mt-1 flex items-center gap-2 text-[13px] font-medium">
              <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
              {errors.message}
            </span>
          )}
        </label>

        {/* Honeypot — visually hidden, must remain empty */}
        <label className="sr-only" aria-hidden="true">
          Leave this field empty
          <input
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website")(event.target.value)}
          />
        </label>
      </fieldset>

      <div className="flex flex-col gap-3 pt-2">
        {formError && (
          <p
            id={`${formId}-error`}
            role="alert"
            className="flex items-center gap-2 text-[14px] font-medium text-obsidian"
          >
            <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rotate-45 bg-vermilion" />
            {formError}
          </p>
        )}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-vermilion px-8 py-4 font-display text-[20px] font-bold leading-6 tracking-[-0.02em] text-obsidian transition-colors duration-150 hover:bg-[#c7431f] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? "Sending your brief…" : "Send Project Inquiry →"}
        </button>
        <p className="type-label text-center text-[11px] leading-4 text-obsidian/70">
          NDA available upon request. Average response time: &lt; 24 hrs.
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {status === "submitting" ? "Sending your inquiry" : ""}
      </p>
    </form>
  );
}
