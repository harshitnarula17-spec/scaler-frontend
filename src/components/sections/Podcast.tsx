import type { Podcast } from "@/lib/types";

interface PodcastProps {
  podcasts: Podcast[];
}

export default function Podcast({ podcasts }: PodcastProps) {
  return (
    <section id="podcast" className="py-20 lg:py-28">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-scaler-accent">Podcast</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Conversations with the people shaping AI
          </h2>
          <p className="mt-4 text-scaler-muted">
            Founders, engineers, and researchers share what they are actually building, hiring for,
            and betting on.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {podcasts.map((podcast) => (
            <div
              key={podcast.id}
              className="group cursor-pointer rounded-2xl border border-scaler-border bg-scaler-surface overflow-hidden transition-all hover:border-scaler-accent/50"
            >
              <div className="flex h-40 items-center justify-center bg-gradient-to-br from-scaler-accent/20 to-scaler-surface-elevated">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-scaler-accent text-white transition-transform group-hover:scale-110">
                  <svg className="h-6 w-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold leading-snug group-hover:text-scaler-accent transition-colors">
                  {podcast.title}
                </h3>
                <p className="mt-2 text-sm text-scaler-muted">ft. {podcast.guest}</p>
                <p className="text-xs text-scaler-muted/70">{podcast.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
