import FooterIdentity from "@/app/components/layout/FooterIdentity";
import FooterSocial from "@/app/components/layout/FooterSocial";
import FooterWork from "@/app/components/layout/FooterWork";
import type { CaseStudy } from "@/app/types/content";
import type { FooterProps } from "@/app/types/sections";

function footerStudies(featured: readonly CaseStudy[], webserv: CaseStudy): readonly CaseStudy[] {
  const seen = new Set<string>();
  const studies: CaseStudy[] = [];
  for (const study of [...featured, webserv]) {
    if (seen.has(study.id)) continue;
    seen.add(study.id);
    studies.push(study);
  }
  return studies;
}

export default function Footer({ lang, t, showCv, featured, webserv }: Readonly<FooterProps>) {
  const year = new Date().getFullYear();

  return (
    <footer aria-label={t.footer.ariaLabel} className="ground-night border-t border-border pb-28 md:pb-0">
      <div className="mx-auto grid max-w-page gap-12 px-5 pt-16 md:grid-cols-3 lg:px-8">
        <FooterIdentity
          lang={lang}
          name={t.hero.name}
          role={t.hero.title}
          location={t.contact.location}
          homeLabel={t.navbar.logoAriaLabel}
          cvLabel={t.hero.cta.downloadCv}
          showCv={showCv}
        />
        <FooterWork title={t.footer.workTitle} navLabel={`${t.footer.workTitle} · ${t.footer.ariaLabel}`} lang={lang} studies={footerStudies(featured, webserv)} />
        <FooterSocial
          title={t.footer.connect}
          emailLabel={t.contact.emailLabel}
          phoneLabel={t.contact.phoneLabel}
          linkedinLabel={t.path.linkedin}
          githubLabel={t.hero.cta.github}
          newTab={t.common.opensInNewTab}
        />
      </div>
      <div className="mx-auto mt-12 max-w-page px-5 pb-8 lg:px-8">
        <div className="flex flex-col gap-2 border-t border-border pt-6 text-sm text-fg-muted lg:flex-row lg:justify-between lg:gap-12">
          <p className="lg:shrink-0">
            © {year} {t.hero.name}. {t.footer.rights}
          </p>
          <p className="text-pretty lg:text-right">
            {t.footer.madeWith} {t.footer.drawings}
          </p>
        </div>
      </div>
    </footer>
  );
}
