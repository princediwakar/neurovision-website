import { InfoContentBlock } from "@/lib/seo-pages/types";

export function getPlainText(content: string | InfoContentBlock[]): string {
  if (typeof content === "string") return content;
  return content
    .map((block) => {
      switch (block.type) {
        case "paragraphs": return block.items.join(" ");
        case "bullets": return block.items.join(" ");
        case "highlight": return block.text;
      }
    })
    .join(" ");
}

export default function SectionContent({ content, className }: { content: string | InfoContentBlock[]; className?: string }) {
  if (typeof content === "string") {
    return <p className={className ?? "text-foreground leading-relaxed text-lg"}>{content}</p>;
  }

  return (
    <div className="space-y-4">
      {content.map((block, i) => {
        switch (block.type) {
          case "paragraphs":
            return (
              <div key={i} className="space-y-3">
                {block.items.map((text, j) => (
                  <p key={j} className="text-foreground leading-relaxed text-lg">{text}</p>
                ))}
              </div>
            );
          case "bullets":
            return (
              <ul key={i} className="space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-0.5 shrink-0">&bull;</span>
                    <span className="text-foreground text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "highlight":
            return (
              <div key={i} className="border border-border rounded-lg p-5 bg-muted/50">
                {block.title && <p className="font-semibold text-foreground mb-2">{block.title}</p>}
                <p className="text-foreground leading-relaxed text-lg">{block.text}</p>
              </div>
            );
        }
      })}
    </div>
  );
}
