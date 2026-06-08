export default function Breadcrumbs({ slug, title, lang }: { slug: string; title: string; lang: string }) {
  const homeLabel = lang === "hi" ? "होम" : "Home";
  const homeHref = lang === "hi" ? "/hi" : "/";
  return (
    <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-4 py-3 text-sm">
      <ol className="flex items-center gap-2 text-muted-foreground flex-wrap">
        <li>
          <a href={homeHref} className="hover:text-primary transition-colors">{homeLabel}</a>
        </li>
        <li className="text-muted-foreground/50">/</li>
        <li className="text-foreground font-medium truncate max-w-[200px] sm:max-w-[300px] md:max-w-[400px]" aria-current="page">
          {title}
        </li>
      </ol>
    </nav>
  );
}
