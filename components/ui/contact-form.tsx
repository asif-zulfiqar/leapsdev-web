"use client";

import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle, SendHorizontal } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { home } from "@/content/home";
import type { FormField, FormFieldName, Link } from "@/content/types";
import { cn } from "@/lib/utils";

const { form } = home.contact;

/** Web3Forms access key. Inlined at build time; set it in .env.local and in Vercel (see .env.example). */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Values = Record<FormFieldName, string>;
type Errors = Partial<Record<FormFieldName, string>>;
type Status = "idle" | "sending" | "sent" | "error" | "not-configured";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

const empty = Object.fromEntries(form.fields.map((f) => [f.name, ""])) as Values;
const withName = (template: string, name: string) => template.replace("{name}", name);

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

/**
 * Contact form: client-side validation, then a JSON POST to Web3Forms (email to the team).
 * Success replaces the form; a failure, or a build without NEXT_PUBLIC_WEB3FORMS_KEY, shows an
 * error with a WhatsApp fallback instead of failing silently. "botcheck" is the Web3Forms honeypot.
 */
export function ContactForm({ className }: { className?: string }) {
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

  const update = (name: FormFieldName, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (submitted) setErrors(validate(next)); // live feedback only after the first attempt
    if (status === "error" || status === "not-configured") setStatus("idle");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    const first = form.fields.find((f) => found[f.name]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    if (!ACCESS_KEY) {
      setStatus("not-configured");
      return;
    }

    const name = values.name.trim();
    setStatus("sending");
    try {
      const res = await fetch(form.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: withName(form.subject, name),
          from_name: name,
          name,
          email: values.email.trim(),
          phone: values.phone.trim(),
          company: values.company.trim(),
          project_type: values.projectType,
          details: values.details.trim(),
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
          <CircleCheck className="size-7" strokeWidth={1.75} />
        </span>
        <p className="max-w-sm font-display text-h3 text-foreground">{withName(form.successMessage, sentName)}</p>
      </div>
    );
  }

  const sending = status === "sending";
  const failure = status === "error" ? form.errorMessage : status === "not-configured" ? form.notConfiguredMessage : "";
  const summary = !failure && submitted && Object.keys(errors).length > 0 ? form.errors.summary : "";

  return (
    <form
      ref={formRef}
      noValidate
      aria-busy={sending}
      onSubmit={onSubmit}
      className={cn("[color-scheme:dark]", className)}
    >
      <p aria-hidden className="mb-5 text-mock text-muted-foreground">
        <span className="text-brand-300">*</span> {form.requiredHint}
      </p>

      {/* Web3Forms honeypot: invisible to people, bots tick it. */}
      <input ref={botRef} type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />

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

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <ShimmerButton
          type="submit"
          disabled={sending}
          className="h-12 w-full px-7 text-body disabled:cursor-wait disabled:opacity-85 sm:w-auto"
        >
          {sending ? <LoaderCircle className="size-4 motion-safe:animate-spin" /> : <SendHorizontal className="size-4" />}
          {sending ? form.sendingLabel : form.submitLabel}
        </ShimmerButton>
        <p className="text-center text-small text-muted-foreground sm:text-left">
          {form.whatsappAlt.prompt}{" "}
          <ExternalLink link={form.whatsappAlt} className="font-medium text-link underline-offset-4 hover:underline" />
        </p>
      </div>

      <div role="status" className="empty:hidden">
        {failure ? (
          <div className="mt-5 flex items-start gap-2.5 rounded-control border border-[color-mix(in_oklab,var(--color-danger)_45%,transparent)] bg-[color-mix(in_oklab,var(--color-danger)_10%,transparent)] p-3.5 text-small text-[color-mix(in_oklab,var(--color-danger)_65%,var(--color-white))]">
            <CircleAlert className="mt-0.5 size-4 shrink-0" />
            <span>
              {failure}{" "}
              <ExternalLink
                link={form.whatsappFallback}
                className="inline-flex items-center gap-1.5 font-semibold text-foreground underline underline-offset-4"
              >
                <WhatsAppIcon className="size-4 text-brand-300" />
              </ExternalLink>
            </span>
          </div>
        ) : summary ? (
          <p className="mt-5 flex items-start gap-2 text-small text-[color-mix(in_oklab,var(--color-danger)_65%,var(--color-white))]">
            <CircleAlert className="mt-0.5 size-4 shrink-0" />
            {summary}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function ExternalLink({ link, className, children }: { link: Link; className?: string; children?: React.ReactNode }) {
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {link.label}
    </a>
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
