import Button from "@/app/components/ui/Button";
import { CV_PATH, GITHUB_PROFILE_URL } from "@/app/lib/constants";
import { cn } from "@/app/lib/utils";
import type { Dictionary } from "@/app/types/dictionary";

interface HeroActionsProps {
  hero: Dictionary["hero"];
  common: Dictionary["common"];
  showCv: boolean;
  className?: string;
}

export default function HeroActions({
  hero,
  common,
  showCv,
  className,
}: Readonly<HeroActionsProps>) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <Button href="#work" size="lg">
        {hero.cta.projects}
      </Button>
      <Button href="#contact" variant="secondary" size="lg">
        {hero.cta.contact}
      </Button>
      <Button
        href={GITHUB_PROFILE_URL}
        variant="ghost"
        size="lg"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${hero.cta.github} (${common.opensInNewTab})`}
        className="px-3"
      >
        {hero.cta.github}
      </Button>
      {showCv ? (
        <Button href={CV_PATH} variant="ghost" size="lg" download className="px-3">
          {hero.cta.downloadCv}
        </Button>
      ) : null}
    </div>
  );
}
