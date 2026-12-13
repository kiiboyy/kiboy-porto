"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { contactRequestSchema, type ContactResponse } from "@rizki/content";
import { cn } from "@/lib/cn";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };
type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const fields = [
  { name: "name", label: "Nama", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subjek", type: "text", autoComplete: "off" },
] as const;

export function ContactForm({ apiUrl, fallbackEmail }: { apiUrl: string | null; fallbackEmail: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    const parsed = contactRequestSchema.safeParse(payload);

    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});

    if (!apiUrl) {
      const { subject, message } = parsed.data;
      window.location.href = `mailto:${fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(`${apiUrl}/v1/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json().catch(() => ({ ok: false }))) as ContactResponse;
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Gagal mengirim pesan.");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Gagal mengirim pesan." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="card flex h-full flex-col items-center justify-center py-16 text-center">
        <CheckCircle2 className="size-10 text-accent" aria-hidden />
        <p className="mt-4 text-2xl font-semibold tracking-tight">Pesan terkirim.</p>
        <p className="mt-1 text-muted">Terima kasih — saya akan segera membalas.</p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setStatus({ kind: "idle" })}>
          Kirim pesan lain
        </button>
      </div>
    );
  }

  const inputCls = (invalid: boolean) =>
    cn(
      "mt-1.5 w-full rounded-xl bg-surface-2 px-4 py-3 text-[15px] outline-none ring-1 transition",
      "placeholder:text-muted/70 focus:bg-surface focus:ring-2 focus:ring-accent",
      invalid ? "ring-red-500" : "ring-transparent",
    );

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-4" aria-describedby="form-status">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.name === "subject" ? "sm:col-span-2" : undefined}>
            <label htmlFor={f.name} className="text-sm font-medium">
              {f.label}
            </label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              aria-invalid={!!errors[f.name]}
              aria-describedby={errors[f.name] ? `${f.name}-err` : undefined}
              className={inputCls(!!errors[f.name])}
            />
            {errors[f.name] && (
              <p id={`${f.name}-err`} className="mt-1 text-xs text-red-500">
                {errors[f.name]}
              </p>
            )}
          </div>
        ))}
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-err" : undefined}
          className={cn(inputCls(!!errors.message), "resize-y")}
        />
        {errors.message && (
          <p id="message-err" className="mt-1 text-xs text-red-500">
            {errors.message}
          </p>
        )}
      </div>
      {/* Honeypot: disembunyikan dari manusia, diisi oleh bot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Perusahaan</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" className="btn btn-primary" disabled={status.kind === "sending"}>
          {status.kind === "sending" && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {status.kind === "sending" ? "Mengirim…" : "Kirim pesan"}
        </button>
        <p id="form-status" role="status" className="text-sm text-muted">
          {status.kind === "error" && (
            <>
              <span className="text-red-500">{status.message}</span>{" "}
              <a href={`mailto:${fallbackEmail}`} className="text-accent hover:underline">
                Email langsung
              </a>
            </>
          )}
          {status.kind !== "error" && !apiUrl && "Form akan membuka aplikasi email Anda."}
        </p>
      </div>
    </form>
  );
}
