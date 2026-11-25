"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import { allServices } from "@/config/site";
import { cn } from "@/lib/utils";
import {
  contactFormSchema,
  type ContactFormInput,
  type ContactFormOutput,
} from "@/lib/validations";
import type { ContactApiResponse } from "@/types";

type Status =
  | { kind: "idle" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const fieldBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-[0.9375rem] text-ink shadow-subtle transition-[border-color,box-shadow] duration-200 placeholder:text-muted-soft/70 focus:outline-none";
const fieldOk =
  "border-line focus:border-primary-400 focus:ring-4 focus:ring-primary-500/12";
const fieldBad =
  "border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-500/12";

export function ContactForm() {
  const uid = useId();
  const mountedAt = useRef<number>(0);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput, unknown, ContactFormOutput>({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      organization: "",
      country: "",
      service: "",
      message: "",
      company: "",
    },
  });

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  const onSubmit = async (values: ContactFormOutput) => {
    setStatus({ kind: "idle" });
    const elapsedMs = Date.now() - mountedAt.current;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsedMs }),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        // Surface server-side field errors on the matching inputs.
        if (!data.ok && data.fieldErrors) {
          for (const [field, messages] of Object.entries(data.fieldErrors)) {
            if (field in values && messages?.[0]) {
              setError(field as keyof ContactFormInput, {
                type: "server",
                message: messages[0],
              });
            }
          }
        }
        setStatus({
          kind: "error",
          message: data.message ?? "Something went wrong. Please try again.",
        });
        return;
      }

      setStatus({ kind: "success", message: data.message });
      reset();
      // Restart the timing clock so a second enquiry isn't flagged as a bot.
      mountedAt.current = Date.now();
    } catch {
      setStatus({
        kind: "error",
        message:
          "We couldn't reach the server. Check your connection and try again.",
      });
    }
  };

  // `handleSubmit` is called inside the event handler rather than during
  // render, so nothing impure is reachable from the render pass.
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    void handleSubmit(onSubmit)(event);
  };

  const fieldId = (name: string) => `${uid}-${name}`;
  const errorId = (name: string) => `${uid}-${name}-error`;

  return (
    <form
      noValidate
      onSubmit={handleFormSubmit}
      className="flex flex-col gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full name */}
        <Field
          label="Full name"
          id={fieldId("fullName")}
          error={errors.fullName?.message}
          errorId={errorId("fullName")}
        >
          <input
            id={fieldId("fullName")}
            type="text"
            autoComplete="name"
            placeholder="Jordan Avery"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? errorId("fullName") : undefined}
            className={cn(fieldBase, errors.fullName ? fieldBad : fieldOk)}
            {...register("fullName")}
          />
        </Field>

        {/* Work email */}
        <Field
          label="Work email"
          id={fieldId("email")}
          error={errors.email?.message}
          errorId={errorId("email")}
        >
          <input
            id={fieldId("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@organization.org"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className={cn(fieldBase, errors.email ? fieldBad : fieldOk)}
            {...register("email")}
          />
        </Field>

        {/* Organization */}
        <Field
          label="Organization name"
          id={fieldId("organization")}
          error={errors.organization?.message}
          errorId={errorId("organization")}
        >
          <input
            id={fieldId("organization")}
            type="text"
            autoComplete="organization"
            placeholder="Your nonprofit or foundation"
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={
              errors.organization ? errorId("organization") : undefined
            }
            className={cn(fieldBase, errors.organization ? fieldBad : fieldOk)}
            {...register("organization")}
          />
        </Field>

        {/* Country */}
        <Field
          label="Country"
          id={fieldId("country")}
          error={errors.country?.message}
          errorId={errorId("country")}
        >
          <input
            id={fieldId("country")}
            type="text"
            autoComplete="country-name"
            placeholder="United States"
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? errorId("country") : undefined}
            className={cn(fieldBase, errors.country ? fieldBad : fieldOk)}
            {...register("country")}
          />
        </Field>
      </div>

      {/* Service */}
      <Field
        label="Service you're interested in"
        id={fieldId("service")}
        error={errors.service?.message}
        errorId={errorId("service")}
      >
        <select
          id={fieldId("service")}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? errorId("service") : undefined}
          className={cn(
            fieldBase,
            errors.service ? fieldBad : fieldOk,
            "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23566078%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-[length:1.15rem] bg-[position:right_1rem_center] bg-no-repeat pr-11",
          )}
          {...register("service")}
        >
          <option value="">Select a service…</option>
          {allServices.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </Field>

      {/* Message */}
      <Field
        label="How can we help?"
        id={fieldId("message")}
        error={errors.message?.message}
        errorId={errorId("message")}
      >
        <textarea
          id={fieldId("message")}
          rows={5}
          placeholder="Tell us about your organization, what you're trying to achieve, and any timing you're working to."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? errorId("message") : undefined}
          className={cn(
            fieldBase,
            errors.message ? fieldBad : fieldOk,
            "min-h-32 resize-y",
          )}
          {...register("message")}
        />
      </Field>

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={fieldId("company")}>
          Company (leave this field empty)
        </label>
        <input
          id={fieldId("company")}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gradient-action px-7 text-[0.9375rem] font-semibold text-white shadow-brand transition-[transform,box-shadow,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-10px_rgba(43,75,254,0.6)] disabled:pointer-events-none disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </>
        )}
      </button>

      {/* Form-level status — announced to assistive technology */}
      <div aria-live="polite" role="status" className="min-h-0">
        {status.kind === "success" ? (
          <p className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            <CheckCircle2
              className="mt-px size-4 shrink-0"
              aria-hidden="true"
            />
            {status.message}
          </p>
        ) : null}

        {status.kind === "error" ? (
          <p className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            <AlertCircle className="mt-px size-4 shrink-0" aria-hidden="true" />
            {status.message}
          </p>
        ) : null}
      </div>

      <p className="text-xs leading-relaxed text-muted-soft">
        We use your details only to respond to this enquiry. See our{" "}
        <Link
          href="/privacy"
          className="font-medium text-primary-600 underline underline-offset-2 hover:text-primary-700"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  errorId,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  errorId: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink-soft">
        {label}
      </label>
      {children}
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-red-600"
        >
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
