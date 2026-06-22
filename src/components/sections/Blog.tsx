import type { BlogPost } from "@/lib/types";

interface BlogProps {
  posts: BlogPost[];
}

export default function Blog({ posts }: BlogProps) {
  return (
    <section id="blog" className="py-20 lg:py-28 bg-scaler-surface/50">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-scaler-accent">Blog</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            From the Scaler editorial desk
          </h2>
          <p className="mt-4 text-scaler-muted">
            Deep dives on AI careers, learning strategies, and what the data actually says about the
            market.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <a
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group rounded-2xl border border-scaler-border bg-scaler-surface p-6 transition-all hover:border-scaler-accent/50"
            >
              <h3 className="font-semibold leading-snug group-hover:text-scaler-accent transition-colors">
                {post.title}
              </h3>
              <div className="mt-4 flex items-center justify-between text-xs text-scaler-muted">
                <span>{post.author}</span>
                <span>{post.readTime}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
