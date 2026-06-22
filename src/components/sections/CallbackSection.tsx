"use client";

import { useState } from "react";
import { submitCallbackRequest } from "@/lib/client-api";

export default function CallbackSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    const result = await submitCallbackRequest({
      name: "Quick Callback",
      email,
      phone: "pending",
    });

    setStatus(result.success ? "success" : "error");
  }

  return (
    <section className="border-t border-scaler-border py-16">
      <div className="section-container">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-2xl font-bold">Need help? Talk to us</h2>
          <p className="mt-2 text-scaler-muted">
            Leave your email and we&apos;ll get back to you, or call{" "}
            <a href="tel:08047939623" className="text-scaler-accent hover:underline">
              08047939623
            </a>
          </p>

          {status === "success" ? (
            <p className="mt-6 text-scaler-green">Thanks! We&apos;ll be in touch soon.</p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-full border border-scaler-border bg-scaler-surface px-5 py-3 text-sm outline-none focus:border-scaler-accent"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="shrink-0 rounded-full bg-scaler-accent px-6 py-3 text-sm font-semibold text-white hover:bg-scaler-accent-hover disabled:opacity-50"
              >
                {status === "loading" ? "..." : "Request a Call"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
