"use client";

import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { SmartLink } from "@/components/ui/smart-link";
import { forms } from "@/content/forms";
import type { FormCopy, FormField } from "@/content/types";
import { cn } from "@/lib/utils";

/** Web3Forms access key. Inlined at build time; set it in .env.local and in Vercel (see .env.example). */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Values = Record<string, string>;
type Errors = Record<string, string>;
type Status = "idle" | "sending" | "sent" | "error" | "not-configured";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

function fill(template: string, vars: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (m, key: string) => vars[key] ?? m);
}

function validate(copy: FormCopy, values: Values): Errors {
  const errors: Errors = {};
  for (const f of copy.fields) {
    const v = (values[f.name] ?? "").trim();
    if (f.required && !v) errors[f.name] = copy.errors.required;
    else if (v && f.type === "email" && !EMAIL.test(v)) errors[f.name] = copy.errors.email;
    else if (v && f.type === "tel" && !PHONE.test(v)) errors[f.name] = copy.errors.phone;
  }
  return errors;
}

/**
 * Contact and waitlist form: client-side validation, then a JSON POST to Web3Forms (email to the team).
 * Success replaces the form; a failure, or a build without NEXT_PUBLIC_WEB3FORMS_KEY, shows an error
 * with a fallback link instead of failing silently. "botcheck" is the Web3Forms honeypot.
 */
export function LeadForm({
  copy,
  product,
  initial,
  className,
}: {
  copy: FormCopy;
  product?: string;
  /** Preset field values, e.g. the service a quote form is on. */
  initial?: Values;
  className?: string;
}) {
  const empty = Object.fromEntries(copy.fields.map((f) => [f.name, initial?.[f.name] ?? ""])) as Values;
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [sentName, setSentName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const botRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  // After a successful send the form is replaced: move focus to the confirmation.
  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const update = (name: string, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (submitted) setErrors(validate(copy, next)); // live feedback only after the first attempt
    if (status === "error" || status === "not-configured") setStatus("idle");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setSubmitted(true);
    const found = validate(copy, values);
    setErrors(found);
    const first = copy.fields.find((f) => found[f.name]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    if (!ACCESS_KEY) {
      setStatus("not-configured");
      return;
    }

    const name = (values.name ?? "").trim();
    // Every field value is available to the subject template ({service}, {company}…), plus {product}.
    const vars = { ...values, name, product: product ?? "" };
    setStatus("sending");
    try {
      const res = await fetch(forms.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: fill(copy.subject, vars),
          from_name: name,
          ...(product ? { product } : {}),
          ...Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()])),
          botcheck: botRef.current?.checked ?? false,
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (!res.ok || !data?.success) throw new Error(String(res.status));
      setSentName(name);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className={cn("flex min-h-64 flex-col items-center justify-center gap-4 py-10 text-center outline-none", className)}
      >
        <span className="grid size-14 place-items-center rounded-full bg-brand-600/20 text-brand-300 shadow-[0_0_40px_-8px_var(--color-brand-600)]">
          <CircleCheck aria-hidden className="size-7" strokeWidth={1.75} />
        </span>
        <p className="max-w-md font-display text-h3 text-foreground">
          {fill(copy.successMessage, { name: sentName, product: product ?? "" })}
        </p>
      </div>
    );
  }

  const sending = status === "sending";
  const failure = status === "error" ? copy.errorMessage : status === "not-configured" ? copy.notConfiguredMessage : "";
  const summary = !failure && submitted && Object.keys(errors).length > 0 ? copy.errors.summary : "";

  return (
    <form ref={formRef} noValidate aria-busy={sending} onSubmit={onSubmit} className={className}>
      <p aria-hidden className="mb-5 text-mock text-muted-foreground">
        <span className="text-link">*</span> {copy.requiredHint}
      </p>

      {/* Web3Forms honeypot: invisible to people, bots tick it. */}
      <input ref={botRef} type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        {copy.fields.map((f) => (
          <Field
            key={f.name}
            field={f}
            id={`${uid}-${f.name}`}
            placeholder={copy.selectPlaceholder}
            value={values[f.name] ?? ""}
            error={errors[f.name]}
            onChange={(v) => update(f.name, v)}
          />
        ))}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <ShimmerButton
          type="submit"
          disabled={sending}
          className="h-12 w-full px-7 text-body disabled:cursor-wait disabled:opacity-85 sm:w-auto"
        >
          {sending ? <LoaderCircle aria-hidden className="size-4 motion-safe:animate-spin" /> : null}
          {sending ? copy.sendingLabel : copy.submitLabel}
        </ShimmerButton>
        {copy.alt ? (
          <p className="text-center text-small text-muted-foreground sm:text-left">
            {copy.alt.prompt}{" "}
            <SmartLink href={copy.alt.href} external={copy.alt.external} className="font-medium text-link underline-offset-4 hover:underline">
              {copy.alt.label}
            </SmartLink>
          </p>
        ) : null}
      </div>
      {copy.legal ? (
        <p className="mt-4 text-[13px] leading-snug text-muted-foreground">
          {copy.legal.before}
          <SmartLink href={copy.legal.link.href} className="text-link underline underline-offset-2">
            {copy.legal.link.label}
          </SmartLink>
          {copy.legal.after}
        </p>
      ) : null}

      <div role="status" className="empty:hidden">
        {failure ? (
          <p className="mt-5 flex items-start gap-2.5 rounded-control border border-[color-mix(in_oklab,var(--color-danger)_45%,transparent)] bg-[color-mix(in_oklab,var(--color-danger)_10%,transparent)] p-3.5 text-small text-foreground">
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-danger" />
            <span>
              {failure}{" "}
              <SmartLink
                href={copy.fallback.href}
                external={copy.fallback.external}
                className="font-medium underline underline-offset-4 hover:text-link"
              >
                {copy.fallback.label}
              </SmartLink>
            </span>
          </p>
        ) : summary ? (
          <p className="mt-5 flex items-start gap-2 text-small text-foreground">
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-danger" />
            {summary}
          </p>
        ) : null}
      </div>
    </form>
  );
}

const controlClass =
  "w-full rounded-control border border-input bg-background px-4 text-small text-foreground transition-[border-color,background-color] placeholder:text-muted-foreground/70 hover:border-foreground/30 focus-visible:border-ring aria-invalid:border-destructive";

function Field({
  field,
  id,
  placeholder,
  value,
  error,
  onChange,
}: {
  field: FormField;
  id: string;
  placeholder: string;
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

  return (
    <div className={cn("flex flex-col gap-2", field.wide && "sm:col-span-2")}>
      <label htmlFor={id} className="text-small font-medium text-foreground">
        {field.label}
        {field.required ? (
          <span aria-hidden className="ml-0.5 text-link">
            *
          </span>
        ) : null}
      </label>

      {field.type === "textarea" ? (
        <textarea
          {...common}
          rows={4}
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
              {placeholder}
            </option>
            {(field.options ?? []).map((o) => (
              <option key={o} value={o} className="bg-background text-foreground">
                {o}
              </option>
            ))}
            {(field.groups ?? []).map((g) => (
              <optgroup key={g.label} label={g.label} className="bg-background text-foreground">
                {g.options.map((o) => (
                  <option key={o} value={o} className="bg-background text-foreground">
                    {o}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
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
        <p id={errorId} className="text-mock text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
