"use client";

import { ChevronDown, CircleAlert, CircleCheck, SendHorizontal } from "lucide-react";
import { useId, useRef, useState } from "react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { home } from "@/content/home";
import type { FormField, FormFieldName } from "@/content/types";
import { waHref } from "@/lib/links";
import { cn } from "@/lib/utils";

const { form } = home.contact;
const { site } = home;

type Values = Record<FormFieldName, string>;
type Errors = Partial<Record<FormFieldName, string>>;
type Status = "idle" | "sending" | "sent" | "error" | "whatsapp";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

const empty = Object.fromEntries(form.fields.map((f) => [f.name, ""])) as Values;

function validate(values: Values): Errors {
  const errors: Errors = {};
  for (const f of form.fields) {
    const v = values[f.name].trim();
    if (f.required && !v) errors[f.name] = form.errors.required;
    else if (v && f.type === "email" && !EMAIL.test(v)) errors[f.name] = form.errors.email;
    else if (v && f.type === "tel" && !PHONE.test(v)) errors[f.name] = form.errors.phone;
  }
  return errors;
}

/** The details as a WhatsApp message (used when no form endpoint is configured). */
function whatsappMessage(values: Values) {
  const lines = [form.whatsappIntro, ""];
  for (const f of form.fields) {
    const v = values[f.name].trim();
    if (v) lines.push(f.type === "textarea" ? `${f.label}:\n${v}` : `${f.label}: ${v}`);
  }
  return lines.join("\n");
}

/**
 * Contact form with client-side validation. Without `form.endpoint` it opens WhatsApp with the
 * details prefilled (nothing is sent until the visitor presses send there); with one, it POSTs JSON.
 */
export function ContactForm({ className }: { className?: string }) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const viaWhatsApp = !form.endpoint;

  const update = (name: FormFieldName, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (submitted) setErrors(validate(next)); // live feedback only after the first attempt
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    const first = form.fields.find((f) => found[f.name]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }

    if (viaWhatsApp) {
      window.open(waHref(site.whatsapp.digits, whatsappMessage(values)), "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(form.endpoint!, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setValues(empty);
      setSubmitted(false);
    } catch {
      setStatus("error");
    }
  };

  const errorCount = Object.keys(errors).length;
  const message =
    status === "whatsapp"
      ? form.whatsappOpened
      : status === "sent"
        ? form.successMessage
        : status === "error"
          ? form.errorMessage
          : submitted && errorCount > 0
            ? form.errors.summary
            : "";
  const good = status === "whatsapp" || status === "sent";

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className={cn("[color-scheme:dark]", className)}>
      <p aria-hidden className="mb-5 text-mock text-muted-foreground">
        <span className="text-brand-300">*</span> {form.requiredHint}
      </p>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        {form.fields.map((f) => (
          <Field
            key={f.name}
            field={f}
            id={`${uid}-${f.name}`}
            value={values[f.name]}
            error={errors[f.name]}
            onChange={(v) => update(f.name, v)}
          />
        ))}
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <ShimmerButton type="submit" disabled={status === "sending"} className="h-12 w-full px-7 text-body sm:w-auto">
          {viaWhatsApp ? <WhatsAppIcon className="size-[18px]" /> : <SendHorizontal className="size-4" />}
          {viaWhatsApp ? form.whatsappSubmitLabel : form.submitLabel}
        </ShimmerButton>
        {viaWhatsApp ? <p className="text-mock text-muted-foreground sm:max-w-[18rem]">{form.whatsappNote}</p> : null}
      </div>

      <p
        role="status"
        className={cn(
          "flex items-start gap-2 text-small empty:hidden",
          message && "mt-5",
          good ? "text-brand-300" : "text-[color-mix(in_oklab,var(--color-danger)_65%,var(--color-white))]",
        )}
      >
        {message ? (
          <>
            {good ? <CircleCheck className="mt-0.5 size-4 shrink-0" /> : <CircleAlert className="mt-0.5 size-4 shrink-0" />}
            {message}
          </>
        ) : null}
      </p>
    </form>
  );
}

const controlClass =
  "w-full rounded-control border border-input bg-ink-950/60 px-4 text-small text-foreground transition-[border-color,background-color] placeholder:text-muted-foreground/70 hover:border-white/25 focus-visible:border-brand-300 aria-invalid:border-[color-mix(in_oklab,var(--color-danger)_75%,var(--color-white))]";

function Field({
  field,
  id,
  value,
  error,
  onChange,
}: {
  field: FormField;
  id: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;
  const common = {
    id,
    name: field.name,
    value,
    required: field.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    autoComplete: field.autoComplete,
  } as const;
  const wide = field.type === "textarea" || field.type === "select";

  return (
    <div className={cn("flex flex-col gap-2", wide && "sm:col-span-2")}>
      <label htmlFor={id} className="text-small font-medium text-foreground">
        {field.label}
        {field.required ? (
          <span aria-hidden className="ml-0.5 text-brand-300">
            *
          </span>
        ) : null}
      </label>

      {field.type === "textarea" ? (
        <textarea
          {...common}
          rows={5}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={cn(controlClass, "min-h-32 resize-y py-3 leading-relaxed")}
        />
      ) : field.type === "select" ? (
        <div className="relative">
          <select
            {...common}
            onChange={(e) => onChange(e.target.value)}
            className={cn(controlClass, "h-12 appearance-none pr-10", !value && "text-muted-foreground")}
          >
            <option value="" disabled>
              {form.selectPlaceholder}
            </option>
            {form.projectTypes.map((t) => (
              <option key={t} value={t} className="bg-ink-950 text-foreground">
                {t}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      ) : (
        <input
          {...common}
          type={field.type}
          inputMode={field.type === "tel" ? "tel" : undefined}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={cn(controlClass, "h-12")}
        />
      )}

      {error ? (
        <p id={errorId} className="text-mock text-[color-mix(in_oklab,var(--color-danger)_65%,var(--color-white))]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
