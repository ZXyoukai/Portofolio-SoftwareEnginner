import type { Metadata } from "next";
import { notFound } from "next/navigation";
import UsesList from "@/app/components/sections/Uses/UsesList";
import Button from "@/app/components/ui/Button";
import PageHead from "@/app/components/ui/PageHead";
import { skillGroups } from "@/app/content/skills";
import { SITE_NAME } from "@/app/lib/constants";
import { getDictionary } from "@/app/lib/i18n/dictionary";
import { sectionHref } from "@/app/lib/i18n/hrefs";
import { isLocale } from "@/app/lib/i18n/locales";

interface UsesPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({
  params,
}: Readonly<UsesPageProps>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const title = `${dict.uses.title} — ${SITE_NAME}`;
  const description = dict.uses.lede;
  const path = `/${lang}/uses`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: {
        pt: "/pt/uses",
        en: "/en/uses",
        "x-default": "/pt/uses",
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: lang === "pt" ? "pt_AO" : "en_GB",
      images: [`/${lang}/opengraph-image`],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function UsesPage({ params }: Readonly<UsesPageProps>) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw;
  const dict = await getDictionary(lang);

  return (
    <main id="main-content">
      <PageHead>
        <h1 className="max-w-[20ch] font-display text-title text-balance text-fg-base">
          {dict.uses.title}
        </h1>
        <p className="measure mt-6 text-lg text-fg-muted">{dict.uses.lede}</p>
      </PageHead>
      <div className="mx-auto w-full max-w-page px-5 pb-20 lg:px-8 lg:pb-28">
        <UsesList lang={lang} groups={skillGroups} copy={dict.skills} />
        <div className="border-t border-border pt-8">
          <p className="measure text-fg-base">{dict.uses.linux}</p>
          <div className="mt-8">
            <Button href={sectionHref(lang, "contact", false)}>
              {dict.uses.ctaContact}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
