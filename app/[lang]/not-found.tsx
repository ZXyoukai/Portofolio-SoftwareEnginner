import type { Metadata } from "next";
import NotFoundClient from "@/app/[lang]/NotFoundClient";
import { getDictionary } from "@/app/lib/i18n/dictionary";
import { isLocale } from "@/app/lib/i18n/locales";

interface NotFoundMetadataProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({
  params,
}: Readonly<NotFoundMetadataProps>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: { absolute: dict.notFound.metaTitle },
    description: dict.notFound.metaDescription,
    robots: { index: false, follow: true },
    alternates: {},
  };
}

export default function NotFound() {
  return <NotFoundClient />;
}
