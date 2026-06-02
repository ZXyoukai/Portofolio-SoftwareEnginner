import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/app/hooks/useTheme";
import { LanguageProvider } from "@/app/hooks/useLanguage";
import Navbar from "@/app/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://domgermano.dev";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Domingos Germano Franco — Software Engineer",
    template: "%s | Domingos Germano Franco",
  },
  description:
    "Portfolio of Domingos Germano Franco, Software Engineer and Backend Developer based in Luanda, Angola. 5+ years building scalable APIs, cloud infrastructure and distributed systems with NestJS, Go, TypeScript and AWS.",
  keywords: [
    "Software Engineer Angola",
    "Backend Developer Luanda",
    "Domingos Germano Franco",
    "Domingos Franco",
    "DomGermano",
    "Estudante da 42 Luanda",
    "42 Luanda student",
    "Software Engineer",
    "NestJS developer",
    "Go developer",
    "TypeScript",
    "AWS",
    "Docker",
    "PostgreSQL",
    "Clean Architecture",
    "System Design",
    "REST API",
    "WebSocket",
    "React Native",
    "Next.js",
    "42 Luanda",
    "Bulir Technology",
    "Angola developer",
    "Luanda tech",
  ],
  authors: [{ name: "Domingos Germano Franco", url: BASE_URL }],
  creator: "Domingos Germano Franco",
  category: "technology",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Domingos Germano Franco — Software Engineer",
    description:
      "Backend Developer with 5+ years of experience building scalable APIs, cloud infrastructure and distributed systems. Based in Luanda, Angola.",
    type: "website",
    url: BASE_URL,
    siteName: "Domingos Germano Franco — Portfolio",
    locale: "pt_AO",
    alternateLocale: "en_US",
    images: [
      {
        url: "/photo.png",
        width: 1200,
        height: 630,
        alt: "Domingos Germano Franco — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Domingos Germano Franco — Software Engineer",
    description:
      "Backend Developer with 5+ years of experience building scalable APIs, cloud infrastructure and distributed systems. Based in Luanda, Angola.",
    images: ["/photo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Domingos Germano Franco",
  url: BASE_URL,
  image: `${BASE_URL}/photo.png`,
  jobTitle: "Software Engineer",
  description:
    "Software Engineer and Backend Developer with 5+ years of experience based in Luanda, Angola.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Luanda",
    addressCountry: "AO",
  },
  sameAs: [
    "https://linkedin.com/in/domingos-germano-franco-231550296",
    "https://github.com/ZXyoukai",
  ],
  knowsAbout: [
    "NestJS",
    "Go",
    "TypeScript",
    "AWS",
    "Docker",
    "PostgreSQL",
    "System Design",
    "Clean Architecture",
    "REST API",
    "React Native",
  ],
};

/**
 * Inline script injected before React hydration to prevent flash of wrong theme.
 * Reads localStorage and applies the 'dark' class synchronously.
 */
const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch(e) {}
})();
`.trim();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Anti-flash: apply theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* JSON-LD structured data — Person schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-base)] text-[var(--fg-base)]">
        <ThemeProvider>
          <LanguageProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
