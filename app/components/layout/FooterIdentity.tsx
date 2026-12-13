import { sectionHref } from "@/app/lib/i18n/hrefs";
import type { Locale } from "@/app/lib/i18n/locales";
import LogoMark from "@/app/components/layout/LogoMark";
import { CV_PATH, SHORT_NAME } from "@/app/lib/constants";

interface FooterIdentityProps {
  lang: Locale;
  name: string;
  role: string;
  location: string;
  homeLabel: string;
  cvLabel: string;
  showCv: boolean;
}

export default function FooterIdentity({
  lang,
  name,
  role,
  location,
  homeLabel,
  cvLabel,
  showCv,
}: Readonly<FooterIdentityProps>) {
  return (
    <div className="flex flex-col">
      <a
        href={sectionHref(lang, "hero", false)}
        aria-label={homeLabel}
        className="inline-flex min-h-11 w-fit items-center gap-3 font-display text-lg font-medium text-fg-base transition-colors duration-color ease-standard hover:text-signal"
      >
        <LogoMark />
        {SHORT_NAME}
      </a>
      <p className="mt-4 text-base text-fg-base">{name}</p>
      <p className="mt-1 text-sm text-fg-muted">{role}</p>
      <p className="mt-1 text-sm text-fg-muted">{location}</p>
      {showCv ? (
        <a
          href={CV_PATH}
          download="cv.pdf"
          className="trace-link mt-4 inline-flex min-h-11 items-center text-sm"
        >
          {cvLabel}
        </a>
      ) : null}
    </div>
  );
}
