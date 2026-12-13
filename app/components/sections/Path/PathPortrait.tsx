import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Button from "@/app/components/ui/Button";

export interface PathPortraitProps {
  alt: string;
  caption: string;
  linkedinLabel: string;
  linkedinHref: string;
  newTabLabel: string;
}

export default function PathPortrait({
  alt,
  caption,
  linkedinLabel,
  linkedinHref,
  newTabLabel,
}: Readonly<PathPortraitProps>) {
  return (
    <div className="w-full max-w-[240px] lg:max-w-[320px]">
      <figure>
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
          <Image
            src="/photos.png"
            alt={alt}
            fill
            sizes="(min-width: 1024px) 320px, 240px"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-3 text-sm text-fg-muted">{caption}</figcaption>
      </figure>
      <Button
        href={linkedinHref}
        target="_blank"
        rel="noopener noreferrer"
        variant="secondary"
        size="lg"
        className="relative mt-4"
      >
        {linkedinLabel}
        <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
        <span className="sr-only"> {newTabLabel}</span>
      </Button>
    </div>
  );
}
