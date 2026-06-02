import { getRelatedPages } from "@/lib/seo-pages/registry";

export default function RelatedPages({ slugs }: { slugs: string[] }) {
  const pages = getRelatedPages(slugs);
  if (pages.length === 0) return null;
  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-center">Also Explore</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {pages.map((p) => (
            <a
              key={p.slug}
              href={`/${p.slug}`}
              className="p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
            >
              <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700 transition-colors line-clamp-2">
                {p.title}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
