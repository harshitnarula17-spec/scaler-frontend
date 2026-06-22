"use client";

import { useState } from "react";
import { submitCallbackRequest } from "@/lib/client-api";

interface CallbackModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CallbackModal({ open, onClose }: CallbackModalProps) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", program: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    const result = await submitCallbackRequest({
      name: form.name,
      email: form.email,
      phone: form.phone,
      program: form.program || undefined,
    });

    setStatus(result.success ? "success" : "error");
    setMessage(result.message);

    if (result.success) {
      setForm({ name: "", email: "", phone: "", program: "" });
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-2xl border border-scaler-border bg-scaler-surface-elevated p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-scaler-muted transition-colors hover:text-white"
          aria-label="Close"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-xl font-semibold">Request a Callback</h2>
        <p className="mt-1 text-sm text-scaler-muted">Our team will reach out within 24 hours.</p>

        {status === "success" ? (
          <div className="mt-6 rounded-xl bg-scaler-green/10 p-4 text-center text-scaler-green">
            {message}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-scaler-border bg-scaler-bg px-4 py-3 text-sm outline-none transition-colors focus:border-scaler-accent"
            />
            <input
              type="email"
              placeholder="Email Address"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-scaler-border bg-scaler-bg px-4 py-3 text-sm outline-none transition-colors focus:border-scaler-accent"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-scaler-border bg-scaler-bg px-4 py-3 text-sm outline-none transition-colors focus:border-scaler-accent"
            />
            <select
              value={form.program}
              onChange={(e) => setForm({ ...form, program: e.target.value })}
              className="w-full rounded-xl border border-scaler-border bg-scaler-bg px-4 py-3 text-sm text-scaler-muted outline-none transition-colors focus:border-scaler-accent"
            >
              <option value="">Select a Program (Optional)</option>
              <option value="software-ai">Modern Software & AI Engineering</option>
              <option value="data-science">Modern Data Science and ML</option>
              <option value="devops">DevOps, Cloud & AI Platform</option>
              <option value="advanced-aiml">Advanced AIML with Agentic AI</option>
            </select>

            {status === "error" && (
              <p className="text-sm text-red-400">{message}</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-full bg-scaler-accent py-3 text-sm font-semibold text-white transition-colors hover:bg-scaler-accent-hover disabled:opacity-50"
            >
              {status === "loading" ? "Submitting..." : "Request Callback"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
