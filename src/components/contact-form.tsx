"use client";

import { useState, type FormEvent } from "react";
import { contactSchema } from "@/lib/contact";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const INTERESTS = ["Investor", "Anchor client", "Energy partner", "EPC / supplier", "Other"] as const;
const field = "mt-1 w-full rounded-sm border border-line-strong bg-ink px-3 py-2 text-sm focus:border-volt";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      setStatus({ kind: "error", message: parsed.error.issues[0]?.message ?? "Check the form." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(parsed.data) });
      const body = (await res.json()) as { success: boolean; error: string | null };
      if (res.ok && body.success) setStatus({ kind: "sent" });
      else setStatus({ kind: "error", message: body.error ?? "Delivery failed." });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again." });
    }
  }

  if (status.kind === "sent") {
    return <p role="status" className="rounded-md border border-ok/50 bg-ok/5 p-5 text-sm">Message delivered to the configured inbox.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-md border border-line bg-panel p-5 sm:grid-cols-2" noValidate>
      <label className="text-xs text-muted">Name<input name="name" required className={field} autoComplete="name" /></label>
      <label className="text-xs text-muted">Email<input name="email" type="email" required className={field} autoComplete="email" /></label>
      <label className="text-xs text-muted">Organization<input name="organization" className={field} autoComplete="organization" /></label>
      <label className="text-xs text-muted">Interest
        <select name="interest" className={field} defaultValue="Investor">
          {INTERESTS.map((i) => <option key={i}>{i}</option>)}
        </select>
      </label>
      <label className="text-xs text-muted sm:col-span-2">Message<textarea name="message" required rows={5} className={field} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={status.kind === "sending"} className="rounded-sm bg-volt px-5 py-2.5 text-sm font-medium text-ink disabled:opacity-60">
          {status.kind === "sending" ? "Sending…" : "Send"}
        </button>
        {status.kind === "error" && <p role="alert" className="text-sm text-risk">{status.message}</p>}
      </div>
    </form>
  );
}
