import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/site";
import "./site.css";

const title = "Blood Test & Pathology Lab in Kataka | MM Diagnostic";
const description = "Free blood pressure check at MM Diagnostic Center, CDA Sector 10, Kataka. Blood tests and pathology lab. Call 70085 28405.";
const image = { url: "/og-image.png", width: 1200, height: 630, alt: "MM Diagnostic Center, blood test and pathology lab in CDA Sector 10, Kataka" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  keywords: "blood test in Kataka, pathology lab in Kataka, patho lab Katak, diagnostic center CDA Sector 10, blood test near CDA, sugar test, HbA1c test, thyroid test, lipid profile, liver function test, kidney function test, health checkup Kataka, MM Diagnostic Center",
  authors: [{ name: "MM Diagnostic Center" }],
  alternates: { canonical: "/" },
  icons: { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23e63946'/%3E%3Ctext x='32' y='43' font-family='Arial' font-size='28' font-weight='700' text-anchor='middle' fill='white'%3EMM%3C/text%3E%3C/svg%3E" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: { type: "website", siteName: "MM Diagnostic Center", title, description, url: "/", locale: "en_IN", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  other: { "geo.region": "IN-OD", "geo.placename": "CDA Sector 10, Kataka", "geo.position": "20.4842268;85.8225637" },
};

export const viewport: Viewport = { themeColor: "#08364a" };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <meta name="google-site-verification" content="vrnpeWeq0JdCvW4MWWQOoQJwh_Sr4fbuAhCza90GFqE" />
      <body>{children}</body>
    </html>
  );
}
