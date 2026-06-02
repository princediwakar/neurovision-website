import { generateJsonLd } from "@/lib/seo-pages/metadata-factory";
import { SeoPage } from "@/lib/seo-pages/types";

export default function JsonLdScripts({ page }: { page: SeoPage }) {
  const jsonLdBlocks = generateJsonLd(page);
  return (
    <>
      {jsonLdBlocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}
