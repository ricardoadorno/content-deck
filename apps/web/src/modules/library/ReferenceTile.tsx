import { useLayoutEffect, useRef } from "react";
import { ReferenceCard, referenceLabel } from "./ReferenceCard";
import type { LibraryReference } from "./library-store";

export function ReferenceTile({
  reference,
  tags,
}: {
  reference: LibraryReference;
  tags: string[];
}) {
  const tile = useRef<HTMLLIElement>(null);
  const card = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const item = tile.current;
    const article = card.current;
    if (!item || !article) return;

    // Pack cards in four-pixel rows, reserving the vertical gap in each span.
    const measure = () => {
      const height = article.getBoundingClientRect().height;
      const rows = Math.ceil((height + 16) / 4);
      item.style.setProperty("grid-row-end", `span ${rows}`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(article);
    return () => observer.disconnect();
  }, []);

  return (
    <li ref={tile} className="min-w-0 self-start">
      <article
        ref={card}
        aria-label={referenceLabel(reference)}
        className="rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        tabIndex={0}
      >
        <ReferenceCard reference={reference} tags={tags} />
      </article>
    </li>
  );
}
