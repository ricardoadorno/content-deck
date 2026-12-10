import { Badge } from "@deckjam/ui/components/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@deckjam/ui/components/card";
import { useEffect, useRef } from "react";
import { tagTone } from "../../packages/editorial";
import type { LibraryImage } from "./library-media";
import type { ReferenceContent } from "./library-store";

function ReferenceImage({
  image,
  alt,
  compact,
}: Pick<LibraryImage, "image"> & { alt: string; compact: boolean }) {
  const element = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const target = element.current;
    if (!target) return;
    const url = URL.createObjectURL(image);
    target.src = url;
    return () => {
      target.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [image]);
  return (
    <img
      ref={element}
      alt={alt}
      className={`block w-full rounded-sm object-contain ${compact ? "max-h-32" : ""}`}
    />
  );
}

export function referenceLabel(reference: ReferenceContent) {
  return (
    reference.title?.trim() ||
    (reference.kind === "image" ? "Imagem sem título" : "Texto sem título")
  );
}

export function ReferenceCard({
  reference,
  tags,
  compact = false,
}: {
  reference: ReferenceContent;
  tags: string[];
  compact?: boolean;
}) {
  const label = referenceLabel(reference);
  return (
    <Card
      className="min-w-0 [overflow-wrap:anywhere]"
      size={compact ? "sm" : "default"}
    >
      <CardHeader>
        <CardTitle>{label}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {reference.kind === "text" ? (
          <p className="whitespace-pre-wrap">{reference.text}</p>
        ) : (
          <ReferenceImage
            image={reference.image}
            alt={label}
            compact={compact}
          />
        )}
        {tags.length > 0 && (
          <ul aria-label="Tags" className="flex flex-wrap gap-1">
            {[...new Set(tags)].map((tag) => (
              <li key={tag}>
                <Badge
                  className="editorial-tag h-auto max-w-full whitespace-normal"
                  data-editorial-tone={tagTone(tag)}
                >
                  {tag}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
