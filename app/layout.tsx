import type { Metadata } from "next";
import "./globals.css";
import { brand } from "@/data/brand";

const title = `${brand.name} | Software Developer & Backend Engineering`;
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL;
let siteUrl: URL | undefined;
if (rawUrl) {
  try {
    const candidate = new URL(rawUrl);
    if (candidate.protocol === "https:" || candidate.protocol === "http:")
      siteUrl = candidate;
  } catch {
    /* Leave canonical metadata unset until configured. */
  }
}

export const metadata: Metadata = {
  title,
  description: brand.description,
  authors: [{ name: brand.name }],
  ...(siteUrl ? { metadataBase: siteUrl, alternates: { canonical: "/" } } : {}),
  openGraph: {
    title,
    description: brand.description,
    type: "website",
    locale: "en_CA",
    siteName: `${brand.name} – Portfolio`,
    ...(siteUrl ? { url: "/" } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: brand.description,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/brand-icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
