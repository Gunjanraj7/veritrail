import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";

import { Providers } from "@/components/shared/providers";
import { SiteFooter } from "@/components/shared/site-footer";
import { site } from "@/lib/site";

import "./globals.css";

// next/font downloads both fonts at build time and serves them from our own
// domain, with tuned fallback metrics so text doesn't jump when they load.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Plex Mono isn't a variable font, so load only the weights IDs and
// timestamps need.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

const title = `${site.name}: UX case study and prototype`;

export const metadata: Metadata = {
  // Link previews need absolute URLs, e.g. for the image from opengraph-image.tsx.
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.author }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description: site.description,
    url: "/",
    locale: "en_GB",
  },
  // X reads og:image too; this only asks for the large card.
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${plexMono.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        {/* First stop for keyboard users: past the header and nav, straight
            to the page's <main id="main">. Hidden until it has focus. */}
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-surface px-4 py-2 type-label text-ink shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Providers>
          {/* Pages render their own <main>, so the prototype's top bar can sit outside it */}
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
