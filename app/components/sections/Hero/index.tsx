import HeroActions from "@/app/components/sections/Hero/HeroActions";
import Sona from "@/app/components/ui/Sona";
import TraceSection from "@/app/components/ui/TraceSection";
import type { HeroProps } from "@/app/types/sections";

export default function Hero({ hero, common, showCv }: Readonly<HeroProps>) {
  return (
    <TraceSection
      id="hero"
      density="hero"
      label={hero.name}
      className="pt-[calc(var(--bar)+3rem)] lg:pt-[calc(var(--bar)+5rem)] lg:pb-24"
    >
      <div className="grid items-center gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <p className="text-sm font-semibold tracking-wide text-fg-muted">{hero.byline}</p>
          <h1 className="mt-5 max-w-[10ch] font-display text-display text-balance">{hero.name}</h1>
        </div>
        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <p className="max-w-[34em] text-lg leading-normal text-pretty text-fg-muted lg:text-xl">
            {hero.tagline}
          </p>
          <HeroActions hero={hero} common={common} showCv={showCv} className="mt-6" />
        </div>
        <div className="flex min-w-0 items-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-center lg:self-stretch lg:border-l lg:border-border lg:pl-10">
          <Sona
            id="domingos-franco"
            weight="hero"
            className="h-auto w-36 text-signal sm:w-52 lg:w-full lg:max-w-80"
          />
        </div>
      </div>
    </TraceSection>
  );
}
