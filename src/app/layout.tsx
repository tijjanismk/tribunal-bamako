import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollEffects } from "@/components/ScrollEffects";
import { site, home, labels } from "@/content/site";
import "./globals.css";
import "./news.css";
import "./effects.css";
import "./textes.css";
import "./navigation.css";
import "./statistics.css";
const sans = localFont({
  src: "../fonts/Roboto.woff2",
  weight: "400 700",
  variable: "--sans",
  display: "swap",
});
const serif = localFont({
  src: "../fonts/Merriweather.woff2",
  variable: "--serif",
  display: "swap",
  weight: "400 700",
});
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.defaultUrl),
  title: {
    default: labels.home + " – " + site.name,
    template: "%s – " + site.name,
  },
  description: home.intro,
  openGraph: {
    type: "website",
    locale: "fr_ML",
    siteName: site.name,
    title: site.name,
    description: home.intro,
    images: ["/images/bamako_city_6516521.jpg"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const organisation = {
    "@context": "https://schema.org",
    "@type": "GovernmentOrganization",
    name: site.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: "SE-103 33",
      addressLocality: "Bamako",
      addressCountry: "ML",
    },
    telephone: site.phone,
    email: site.email,
  };
  return (
    <html lang="fr" className={sans.variable + " " + serif.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }}
        />
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <ScrollEffects />
      </body>
    </html>
  );
}
