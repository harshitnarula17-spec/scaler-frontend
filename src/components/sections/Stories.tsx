import type { SuccessStory } from "@/lib/types";

interface StoriesProps {
  stories: SuccessStory[];
}

export default function Stories({ stories }: StoriesProps) {
  return (
    <section id="stories" className="py-20 lg:py-28 bg-scaler-surface/50">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Real AI-era career moves, not generic success stories.
          </h2>
          <p className="mt-4 text-scaler-muted">
            Numbers tell part of the story. These are the role shifts behind them.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stories.map((story) => (
            <div
              key={story.id}
              className="group rounded-2xl border border-scaler-border bg-scaler-surface p-6 transition-all hover:border-scaler-accent/50"
            >
              {story.hikePercent > 0 && (
                <span className="inline-block rounded-full bg-scaler-green/10 px-3 py-1 text-xs font-semibold text-scaler-green">
                  {story.hikePercent}% Hike
                </span>
              )}

              <h3 className="mt-4 text-lg font-semibold">{story.name}</h3>
              <p className="text-sm text-scaler-accent">
                {story.currentRole}, {story.currentCompany}
              </p>

              <div className="mt-4 space-y-1 text-xs text-scaler-muted">
                <p>
                  <span className="text-scaler-text/60">Before:</span> {story.previousRole},{" "}
                  {story.previousCompany}
                </p>
                <p>
                  <span className="text-scaler-text/60">Now:</span> {story.currentRole},{" "}
                  {story.currentCompany}
                </p>
              </div>

              {story.offersCount && (
                <p className="mt-4 text-xs font-semibold text-scaler-orange">
                  {story.offersCount} OFFERS
                </p>
              )}
            </div>
          ))}
        </div>

        {stories.find((s) => s.quote) && (
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-scaler-border bg-scaler-surface p-8 text-center">
            <p className="text-lg italic leading-relaxed text-scaler-muted">
              &ldquo;{stories.find((s) => s.quote)?.quote}&rdquo;
            </p>
            <p className="mt-4 text-sm font-medium">
              — {stories.find((s) => s.quoteAuthor)?.quoteAuthor}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
