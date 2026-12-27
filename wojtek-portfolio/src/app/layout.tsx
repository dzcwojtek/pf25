import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { Cursor } from "@/components/Cursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { DebugMenu } from "@/components/DebugMenu";
import { site } from "@/content/site";
import { introScript } from "@/lib/intro";
import { bootScript } from "@/lib/settings";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: site.title, template: `%s - ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#131416" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${bootScript};${introScript}` }} />
      </head>
      <body>
        <a href="#main" className="dark-btn fixed left-4 top-4 z-[100] -translate-y-24 px-4 py-2 text-sm focus:translate-y-0">
          Skip to content
        </a>
        <span aria-hidden className="frame-line is-left" />
        <span aria-hidden className="frame-line is-right" />
        {children}
        <div aria-hidden className="bottom-blur" />
        <Cursor />
        <SmoothScroll />
        <DebugMenu />
      </body>
    </html>
  );
}
