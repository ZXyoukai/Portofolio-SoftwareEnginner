import { notFound } from "next/navigation";
import { SITE_NAME } from "@/app/lib/constants";
import { ogContentType, ogSize, renderOg } from "@/app/lib/og-card";
import { isLocale } from "@/app/lib/i18n/locales";

export const alt = SITE_NAME;
export const size = ogSize;
export const contentType = ogContentType;

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return renderOg(lang);
}
