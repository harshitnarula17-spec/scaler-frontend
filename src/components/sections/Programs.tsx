"use client";

import { useState } from "react";
import type { Program } from "@/lib/types";

interface ProgramsProps {
  programs: Program[];
}

export default function Programs({ programs }: ProgramsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = programs[activeIndex];

  if (!active) return null;

  return (
    <section id="programs" className="py-20 lg:py-28">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-scaler-accent">Program</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Find the AI Path for your role
          </h2>
          <p className="mt-4 text-scaler-muted">
            Instructors, mentors, and leaders from industry who shape what you learn and how you grow.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {programs.map((program, index) => (
            <button
              key={program.id}
              onClick={() => setActiveIndex(index)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                index === activeIndex
                  ? "bg-scaler-accent text-white"
                  : "border border-scaler-border text-scaler-muted hover:border-scaler-accent hover:text-white"
              }`}
            >
              {program.category}
            </button>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-scaler-border bg-scaler-surface overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <p className="text-sm font-medium text-scaler-accent">{active.subtitle}</p>
              <h3 className="mt-2 text-2xl font-bold lg:text-3xl">{active.title}</h3>

              <div className="mt-6 flex items-center gap-6">
                <div className="flex items-center gap-1">
                  <span className="text-lg font-bold text-yellow-400">★</span>
                  <span className="font-semibold">{active.rating}+</span>
                  <span className="text-sm text-scaler-muted">({active.ratingCount} Ratings)</span>
                </div>
                <div className="h-4 w-px bg-scaler-border" />
                <div>
                  <span className="text-2xl font-bold">{active.durationMonths}</span>
                  <span className="ml-1 text-sm text-scaler-muted">Months</span>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-scaler-muted">
                  What you&apos;ll build
                </p>
                {active.highlights.map((highlight, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-scaler-accent/10 text-xs font-bold text-scaler-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-scaler-muted">{highlight}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-scaler-border bg-scaler-bg p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-scaler-muted">
                  How roles evolve with AI?
                </p>
                <p className="mt-2 text-sm">{active.roleEvolution}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={active.href}
                  className="rounded-full bg-scaler-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-scaler-accent-hover"
                >
                  Go To Program
                </a>
                <button className="rounded-full border border-scaler-border px-6 py-2.5 text-sm font-semibold transition-colors hover:border-scaler-accent">
                  Download Brochure
                </button>
              </div>
            </div>

            <div className="relative hidden min-h-[400px] bg-gradient-to-br from-scaler-accent/20 via-scaler-surface-elevated to-scaler-bg lg:block">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-scaler-accent/20 text-3xl">
                    🤖
                  </div>
                  <p className="text-lg font-semibold">{active.category}</p>
                  <p className="mt-1 text-sm text-scaler-muted">AI-Integrated Learning</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
