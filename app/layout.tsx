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

export const metadata: Metadata = {
  title: {
    default: `${site.name}: UX case study and prototype`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${plexMono.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <Providers>
          {/* Pages render their own <main>, so the prototype's top bar can sit outside it */}
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
