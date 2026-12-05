"use client";

import { useState } from "react";
import { useExperience } from "@/lib/store";

type Status = "idle" | "sending" | "sent" | "error";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export default function ContactModal() {
  const contactOpen = useExperience((s) => s.contactOpen);
  const contactContext = useExperience((s) => s.contactContext);
  const closeContact = useExperience((s) => s.closeContact);

  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  if (!contactOpen) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      preferredDate: String(form.get("preferredDate") ?? ""),
      message: [contactContext ? `Interested in: ${contactContext}` : null, String(form.get("message") ?? "")]
        .filter(Boolean)
        .join("\n"),
    };

    setStatus("sending");
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error ?? "Something went wrong");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Book a viewing</h2>
            {contactContext && <p className="text-xs text-slate-500">{contactContext}</p>}
          </div>
          <button onClick={() => { closeContact(); setStatus("idle"); }} className="text-slate-400 hover:text-slate-600" aria-label="Close">
            ✕
          </button>
        </div>

        {status === "sent" ? (
          <div className="py-6 text-center">
            <p className="text-base font-medium text-emerald-600">Request sent!</p>
            <p className="mt-1 text-sm text-slate-500">Our sales team will reach out shortly to confirm your appointment.</p>
            <button
              onClick={() => { closeContact(); setStatus("idle"); }}
              className="mt-5 rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input name="name" required placeholder="Full name" className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none" />
            <input name="email" type="email" required placeholder="Email" className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none" />
            <input name="phone" required placeholder="Phone" className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none" />
            <input name="preferredDate" type="date" required className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none" />
            <textarea name="message" rows={3} placeholder="Message (optional)" className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none" />

            {status === "error" && <p className="text-xs text-rose-500">{errorMessage}</p>}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-1 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Request viewing"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
