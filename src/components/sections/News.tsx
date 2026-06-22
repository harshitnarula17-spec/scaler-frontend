import type { NewsItem } from "@/lib/types";

interface NewsProps {
  items: NewsItem[];
}

export default function News({ items }: NewsProps) {
  return (
    <section className="py-20 lg:py-28">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-scaler-accent">News</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Featured in the News
          </h2>
        </div>

        <div className="mx-auto mt-16 max-w-3xl divide-y divide-scaler-border">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <h3 className="font-medium transition-colors hover:text-scaler-accent cursor-pointer">
                {item.title}
              </h3>
              <span className="shrink-0 text-sm text-scaler-muted">{item.date}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
