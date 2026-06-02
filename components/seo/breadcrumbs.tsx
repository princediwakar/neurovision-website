import { CLINIC } from "@/lib/seo-pages/constants";

export default function Breadcrumbs({ slug, title }: { slug: string; title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-4 py-3 text-sm">
      <ol className="flex items-center gap-2 text-gray-500 flex-wrap">
        <li>
          <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
        </li>
        <li className="text-gray-300">/</li>
        <li className="text-gray-700 font-medium truncate max-w-[300px]" aria-current="page">
          {title}
        </li>
      </ol>
    </nav>
  );
}
