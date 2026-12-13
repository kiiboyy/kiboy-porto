import type { Metadata, Viewport } from "next";
import { portfolio } from "@rizki/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const { profile } = portfolio;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} — Portofolio`, template: `%s · ${profile.name}` },
  description: profile.summary,
  keywords: ["Muhammad Rizki Sabni", "Bahasa dan Sastra Arab", "UIN Bandung", "Fotografer", "Portofolio"],
  authors: [{ name: profile.name, url: profile.contact.linkedin }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "id_ID",
    url: "/",
    title: `${profile.name} — ${profile.headline}`,
    description: profile.summary,
    siteName: profile.name,
  },
  twitter: { card: "summary_large_image", title: profile.name, description: profile.headline },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#05080e" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* Tandai JS aktif sebelum paint: tanpa JS, konten .reveal tetap terlihat */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Lewati ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
