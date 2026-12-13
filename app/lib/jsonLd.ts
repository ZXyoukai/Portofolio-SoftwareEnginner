import type { Locale } from "@/app/lib/i18n/locales";
import {
  EMAIL,
  GITHUB_PROFILE_URL,
  LINKEDIN_URL,
  PHONES,
  SITE_NAME,
  SITE_URL,
} from "@/app/lib/constants";

export interface PersonJsonLd {
  "@context": "https://schema.org";
  "@type": "Person";
  name: string;
  jobTitle: string;
  email: string;
  telephone: string[];
  address: {
    "@type": "PostalAddress";
    addressLocality: "Luanda";
    addressCountry: "AO";
  };
  url: string;
  sameAs: string[];
  image: string;
}

interface JsonLdAuthor {
  "@type": "Person";
  name: string;
}

export interface CreativeWorkJsonLd {
  "@context": "https://schema.org";
  "@type": "CreativeWork";
  name: string;
  description: string;
  author: JsonLdAuthor;
}

export interface SoftwareSourceCodeJsonLd {
  "@context": "https://schema.org";
  "@type": "SoftwareSourceCode";
  name: string;
  description: string;
  codeRepository: string;
  author: JsonLdAuthor;
}

export interface PersonJsonLdInput {
  lang: Locale;
  jobTitle: string;
}

export interface CaseStudyJsonLdInput {
  name: string;
  description: string;
  codeRepository: string | null;
  authorName: string;
}

export type JsonLdNode = PersonJsonLd | CreativeWorkJsonLd | SoftwareSourceCodeJsonLd;

export function personJsonLd(input: PersonJsonLdInput): PersonJsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    jobTitle: input.jobTitle,
    email: `mailto:${EMAIL}`,
    telephone: PHONES.map((phone) => phone.tel),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Luanda",
      addressCountry: "AO",
    },
    url: `${SITE_URL}/${input.lang}`,
    sameAs: [GITHUB_PROFILE_URL, LINKEDIN_URL],
    image: `${SITE_URL}/photos.png`,
  };
}

export function caseStudyJsonLd(
  input: CaseStudyJsonLdInput,
): CreativeWorkJsonLd | SoftwareSourceCodeJsonLd {
  const author: JsonLdAuthor = { "@type": "Person", name: input.authorName };
  if (input.codeRepository) {
    return {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: input.name,
      description: input.description,
      codeRepository: input.codeRepository,
      author,
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: input.name,
    description: input.description,
    author,
  };
}

/** Escape "<" so the payload cannot close the script element. */
export function serializeJsonLd(data: JsonLdNode): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
