import type { Program } from "@/lib/types";
import ProgramMarquee from "./ProgramMarquee";

interface HeroProps {
  programs: Program[];
}

export default function Hero({ programs }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 lg:pt-32 lg:pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,102,255,0.15)_0%,_transparent_60%)]" />
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-scaler-accent/5 blur-3xl" />

      <div className="section-container relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 inline-block rounded-full border border-scaler-border bg-scaler-surface px-4 py-1.5 text-xs font-medium text-scaler-muted">
            The market has already changed
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Become the Professional Built for the{" "}
            <em className="text-gradient not-italic">Next Decade in AI.</em>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-scaler-muted">
            The investment that compounds. Strong technical foundations, AI integrated at every
            stage, and a curriculum that evolves as the market does.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#programs"
              className="rounded-full bg-scaler-accent px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-scaler-accent-hover"
            >
              Explore Programs
            </a>
            <a
              href="#stats"
              className="rounded-full border border-scaler-border px-8 py-3.5 text-sm font-semibold transition-colors hover:border-scaler-accent hover:text-scaler-accent"
            >
              Placement Report
            </a>
          </div>

          <div className="mt-12 rounded-2xl border border-scaler-border bg-scaler-surface/50 p-6 backdrop-blur-sm">
            <p className="text-sm font-medium text-scaler-muted">
              Check how AI-Ready is your profile
            </p>
            <button className="mt-3 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-scaler-bg transition-opacity hover:opacity-90">
              Unlock your score now
            </button>
          </div>
        </div>

        <div className="mt-16">
          <ProgramMarquee programs={programs} />
        </div>
      </div>
    </section>
  );
}
