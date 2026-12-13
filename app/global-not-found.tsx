import type { Metadata } from "next";
import NotFoundClient from "@/app/[lang]/NotFoundClient";
import CommandProvider from "@/app/components/command/CommandProvider";
import Footer from "@/app/components/layout/Footer";
import LogoMark from "@/app/components/layout/LogoMark";
import MobileContactBar from "@/app/components/layout/MobileContactBar";
import SkipLink from "@/app/components/layout/SkipLink";
import NavbarSlot from "@/app/components/providers/NavbarSlot";
import { ThemeProvider } from "@/app/components/providers/ThemeProvider";
import { en } from "@/app/content/en";
import { pt } from "@/app/content/pt";
import { getArchiveStudies, getFeaturedStudies, getStudy } from "@/app/content/studies";
import { SITE_URL } from "@/app/lib/constants";
import { HAS_CV } from "@/app/lib/cv.server";
import { fontVariables } from "@/app/lib/fonts";
import { LanguageProvider } from "@/app/lib/i18n/LanguageProvider";
import { requestLocale } from "@/app/lib/i18n/requestLocale";
import { themeBootScript } from "@/app/lib/themeBoot";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await requestLocale();
  const dict = lang === "en" ? en : pt;
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: dict.notFound.metaTitle },
    description: dict.notFound.metaDescription,
    robots: { index: false, follow: true },
  };
}

export default async function GlobalNotFound() {
  const lang = await requestLocale();
  const dict = lang === "en" ? en : pt;
  const studies = getArchiveStudies();
  const featured = getFeaturedStudies();
  const webserv = getStudy("webserv");

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fontVariables} dark`}
    >
      <body className="flex min-h-svh flex-col bg-bg-base font-sans text-fg-base antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <ThemeProvider>
          <LanguageProvider key={lang} lang={lang} t={dict}>
            <CommandProvider key={lang} studies={studies} showCv={HAS_CV}>
              <SkipLink />
              <NavbarSlot lang={lang} t={dict} showCv={HAS_CV} logo={<LogoMark />} />
              <div className="flex-1">
                <NotFoundClient />
              </div>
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
