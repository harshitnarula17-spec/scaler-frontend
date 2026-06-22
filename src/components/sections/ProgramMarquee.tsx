import type { Program } from "@/lib/types";

interface ProgramMarqueeProps {
  programs: Program[];
}

export default function ProgramMarquee({ programs }: ProgramMarqueeProps) {
  const items = [...programs, ...programs];

  return (
    <div className="overflow-hidden">
      <div className="marquee-track flex w-max gap-4">
        {items.map((program, i) => (
          <div
            key={`${program.id}-${i}`}
            className="flex shrink-0 items-center gap-3 rounded-full border border-scaler-border bg-scaler-surface px-5 py-2.5"
          >
            <span className="h-2 w-2 rounded-full bg-scaler-accent" />
            <span className="whitespace-nowrap text-sm font-medium">{program.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
