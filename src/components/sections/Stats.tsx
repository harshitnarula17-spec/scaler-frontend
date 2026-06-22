"use client";

import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/lib/types";

interface StatsProps {
  stats: Stat[];
}

function AnimatedNumber({ value, suffix }: { value: string; suffix?: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const target = parseFloat(value);
          const isDecimal = value.includes(".");
          const duration = 1500;
          const start = performance.now();

          function animate(now: number) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;

            setDisplay(isDecimal ? current.toFixed(1) : Math.round(current).toString());

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          }

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {suffix?.startsWith(" LPA") ? `₹${display}` : display}
      {suffix}
    </span>
  );
}

export default function Stats({ stats }: StatsProps) {
  return (
    <section id="stats" className="py-20 lg:py-28 bg-scaler-surface/50">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-scaler-accent">
            Shaping careers since 2019
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            In the AI era, proof matters, more than empty promises
          </h2>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <p className="text-4xl font-bold text-scaler-accent lg:text-5xl">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm leading-relaxed text-scaler-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-scaler-muted">
          Based on the 2026 Scaler career transition assessment
        </p>
      </div>
    </section>
  );
}
