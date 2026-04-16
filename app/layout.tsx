import type { Metadata } from "next";
import { Hind_Siliguri, Sora } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const display = Sora({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Hind_Siliguri({
  variable: "--font-body",
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nexa Abroad",
    template: "%s | Nexa Abroad",
  },
  description:
    "A Bangladesh-first platform that helps students compare subjects, countries, universities, costs, work rules, and realistic next steps.",
  keywords: [
    "study abroad from Bangladesh",
    "Bangladesh scholarship search",
    "study abroad consultancies Bangladesh",
    "Germany Canada UK Sweden Japan Korea China study guide",
  ],
  openGraph: {
    title: "Nexa Abroad",
    description:
      "Compare subjects, destinations, scholarships, costs, consultancy profiles, and grounded student evidence in one Bangladesh-first research platform.",
    url: siteUrl,
    siteName: "Nexa Abroad",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexa Abroad",
    description:
      "A Bangladesh-first platform for subject-first study planning, scholarships, and grounded source-backed decisions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full">
        <div className="relative flex min-h-full flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
