import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getArchiveStudies, getFeaturedStudies, getStudy } from "@/app/content/studies";
import Footer from "@/app/components/layout/Footer";
import LogoMark from "@/app/components/layout/LogoMark";
import MobileContactBar from "@/app/components/layout/MobileContactBar";
import SkipLink from "@/app/components/layout/SkipLink";
import CommandProvider from "@/app/components/command/CommandProvider";
import NavbarSlot from "@/app/components/providers/NavbarSlot";
import { ThemeProvider } from "@/app/components/providers/ThemeProvider";
import { SITE_NAME, SITE_URL, BRAND_HEX } from "@/app/lib/constants";
import { HAS_CV } from "@/app/lib/cv.server";
import { fontVariables } from "@/app/lib/fonts";
import { getDictionary } from "@/app/lib/i18n/dictionary";
import { LanguageProvider } from "@/app/lib/i18n/LanguageProvider";
import { isLocale } from "@/app/lib/i18n/locales";
import { personJsonLd, serializeJsonLd } from "@/app/lib/jsonLd";
import { themeBootScript } from "@/app/lib/themeBoot";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams(): Array<{ lang: "pt" | "en" }> {
  return [{ lang: "pt" }, { lang: "en" }];
}

export const viewport: Viewport = {
  themeColor: BRAND_HEX.bg,
};

interface RootLayoutProps {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({
  params,
}: Readonly<Pick<RootLayoutProps, "params">>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const path = `/${lang}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: dict.meta.title },
    description: dict.meta.description,
    alternates: {
      canonical: path,
      languages: { pt: "/pt", en: "/en", "x-default": "/pt" },
    },
    openGraph: {
      title: dict.meta.ogTitle,
      description: dict.meta.ogDescription,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: lang === "pt" ? "pt_AO" : "en_GB",
      alternateLocale: lang === "pt" ? ["en_GB"] : ["pt_AO"],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.ogTitle,
      description: dict.meta.ogDescription,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<RootLayoutProps>) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw;
  const dict = await getDictionary(lang);
  const studies = getArchiveStudies();
  const featured = getFeaturedStudies();
  const webserv = getStudy("webserv");
  const jsonLd = serializeJsonLd(personJsonLd({ lang, jobTitle: dict.hero.title }));

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={fontVariables}
    >
      <body className="flex min-h-svh flex-col bg-bg-base font-sans text-fg-base antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <ThemeProvider>
          <LanguageProvider key={lang} lang={lang} t={dict}>
            <CommandProvider key={lang} studies={studies} showCv={HAS_CV}>
              <SkipLink />
              <NavbarSlot lang={lang} t={dict} showCv={HAS_CV} logo={<LogoMark />} />
              <div className="flex-1">{children}</div>
              {webserv ? (
                <Footer
                  lang={lang}
                  t={dict}
                  showCv={HAS_CV}
                  featured={featured}
                  webserv={webserv}
                />
              ) : null}
              <MobileContactBar />
            </CommandProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
