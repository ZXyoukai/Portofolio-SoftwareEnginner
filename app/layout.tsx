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

export const metadata: Metadata = {
  title: "Domingos Germano Franco — Software Engineer",
  description:
    "Portfolio of Domingos Germano Franco, Software Engineer and Backend Developer based in Luanda, Angola. Specialised in NestJS, Go, AWS, Clean Architecture and system design.",
  keywords: [
    "Software Engineer",
    "Backend Developer",
    "NestJS",
    "Go",
    "TypeScript",
    "AWS",
    "Clean Architecture",
    "Luanda",
    "Angola",
    "Domingos Franco",
    "Domingos Germano Franco",
  ],
  authors: [{ name: "Domingos Germano Franco" }],
  metadataBase: new URL("https://domingosgermano.dev"),
  openGraph: {
    title: "Domingos Germano Franco — Software Engineer",
    description:
      "Backend Developer with 5+ years of experience in scalable APIs, cloud infrastructure and system design.",
    type: "website",
    locale: "pt_AO",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Domingos Germano Franco — Software Engineer",
    description:
      "Backend Developer with 5+ years of experience in scalable APIs, cloud infrastructure and system design.",
  },
  robots: {
    index: true,
    follow: true,
  },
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
