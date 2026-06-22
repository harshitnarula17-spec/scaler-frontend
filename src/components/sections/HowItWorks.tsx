import type { HowItWorksStep } from "@/lib/types";

interface HowItWorksProps {
  steps: HowItWorksStep[];
}

export default function HowItWorks({ steps }: HowItWorksProps) {
  return (
    <section className="py-20 lg:py-28">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-scaler-accent">
            How Scaler Works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            This isn&apos;t an AI content library. It&apos;s a system built around AI-era progress.
          </h2>
          <p className="mt-4 text-scaler-muted">
            Designed for people with jobs, ambition, and limited time. Structure, people, practice,
            and accountability are built in.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.id}
              className="rounded-2xl border border-scaler-border bg-scaler-surface p-6 transition-all hover:border-scaler-accent/30"
            >
              <span className="text-3xl font-bold text-scaler-accent/30">{step.step}</span>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-scaler-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
