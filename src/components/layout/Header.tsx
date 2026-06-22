"use client";

import { useState } from "react";
import Link from "next/link";
import CallbackModal from "./CallbackModal";

const navLinks = [
  { label: "Program", href: "#programs" },
  { label: "Masterclass", href: "#" },
  { label: "AI Labs", href: "#" },
  { label: "Alumni", href: "#stories" },
];

const resourceLinks = [
  { label: "Why Scaler", href: "#why-scaler" },
  { label: "Stories", href: "#stories" },
  { label: "Podcast", href: "#podcast" },
  { label: "Placement Report", href: "#stats" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-scaler-border/50 bg-scaler-bg/80 backdrop-blur-xl">
        <div className="section-container flex h-16 items-center justify-between lg:h-18">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-scaler-accent font-bold text-white">
              S
            </div>
            <span className="text-lg font-semibold tracking-tight">Scaler</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-scaler-muted transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="group relative">
              <button className="flex items-center gap-1 text-sm font-medium text-scaler-muted transition-colors hover:text-white">
                Resources
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="invisible absolute left-0 top-full mt-2 w-48 rounded-xl border border-scaler-border bg-scaler-surface-elevated py-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
                {resourceLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block px-4 py-2 text-sm text-scaler-muted transition-colors hover:bg-scaler-surface hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              onClick={() => setCallbackOpen(true)}
              className="rounded-full border border-scaler-border px-5 py-2 text-sm font-medium transition-colors hover:border-scaler-accent hover:text-scaler-accent"
            >
              Request A Callback
            </button>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-scaler-border bg-scaler-surface lg:hidden">
            <nav className="section-container flex flex-col gap-1 py-4">
              {[...navLinks, ...resourceLinks].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-scaler-muted transition-colors hover:bg-scaler-surface-elevated hover:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setCallbackOpen(true);
                }}
                className="mt-2 rounded-full bg-scaler-accent px-5 py-2.5 text-sm font-medium text-white"
              >
                Request A Callback
              </button>
            </nav>
          </div>
        )}
      </header>

      <CallbackModal open={callbackOpen} onClose={() => setCallbackOpen(false)} />
    </>
  );
}
