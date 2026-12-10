import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Boot from "@/components/Boot";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import { SITE_NAME, SITE_TAGLINE } from "@/content/links";

// Self-hosted fonts (SIL Open Font License), Latin subset.
const bricolage = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  variable: "--font-bricolage",
  display: "swap",
  weight: "200 800",
});

const instrument = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-instrument",
  display: "swap",
  weight: "400 700",
});

const base = process.env.DEPLOY_PRIME_URL || process.env.URL || "http://localhost:3000";

const description =
  "Your back hurts because your joints stopped moving. Ten minutes a day, every joint, from Will Morales. Start with one free routine.";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: {
    default: `${SITE_NAME}: ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  openGraph: { title: `${SITE_NAME}: ${SITE_TAGLINE}`, description, type: "website", images: ["/media/og.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} no-js`}>
      <body id="top" className="min-h-dvh flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-ember focus:text-bone focus:px-4 focus:py-2 focus:rounded-full"
        >
          Skip to content
        </a>
        <Boot />
        <Loader />
        <Nav />
        <div className="grain" aria-hidden="true" />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
