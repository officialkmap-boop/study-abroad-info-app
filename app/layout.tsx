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
    "A Bangladesh-first platform that helps students compare subjects, countries, universities, costs, work rules, and realistic next steps.",
  keywords: [
    "study abroad from Bangladesh",
    "Bangladesh scholarship search",
    "Germany Canada UK Sweden Japan Korea China study guide",
  ],
  openGraph: {
    title: "StudyJatra",
    description:
      "Compare subjects, destinations, scholarships, costs, and grounded student evidence in one Bangladesh-first research platform.",
    url: siteUrl,
    siteName: "StudyJatra",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StudyJatra",
    description:
      "A Bangladesh-first platform for subject-first study planning, scholarships, and grounded source-backed decisions.",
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
