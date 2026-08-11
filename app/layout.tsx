import type { Metadata } from "next";
import { Inter, Noto_Sans_Bengali } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getRequestLocale } from "@/lib/locale.server";
import "./globals.css";

const display = Inter({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const bengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "StudyJatra",
    template: "%s | StudyJatra",
  },
  description:
    "A Bangladesh-first study abroad Reality Check with verified-input BDT planning, scholarship dependency, official sources, and family-ready next steps.",
  keywords: [
    "study abroad from Bangladesh",
    "Bangladesh scholarship search",
    "study abroad reality check Bangladesh",
    "study abroad cost Bangladesh BDT",
    "Bangladesh scholarship and university guide",
  ],
  openGraph: {
    title: "StudyJatra",
    description:
      "Build a source-backed cost plan, assess scholarship dependency, and understand risk before you apply abroad.",
    url: siteUrl,
    siteName: "StudyJatra",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StudyJatra",
    description:
      "A Bangladesh-first Reality Check for source-backed study abroad decisions.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${bengali.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full">
        <div className="relative flex min-h-full flex-col">
          <SiteHeader locale={locale} />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
