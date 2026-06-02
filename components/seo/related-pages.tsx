import { getRelatedPages } from "@/lib/seo-pages/registry";

export default function RelatedPages({ slugs }: { slugs: string[] }) {
  const pages = getRelatedPages(slugs);
  if (pages.length === 0) return null;
  return (
    <section className="bg-muted py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-center">Also Explore</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {pages.map((p) => (
            <a
              key={p.slug}
              href={`/${p.slug}`}
              className="p-4 bg-card border border-border rounded-lg hover:border-primary/40 hover:shadow-md transition-all group"
            >
              <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors line-clamp-2">
                {p.title}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
