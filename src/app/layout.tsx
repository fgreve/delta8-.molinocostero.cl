import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Delta-8 vs Delta-9 THC",
    template: "%s | Delta-8 vs Delta-9 THC"
  },
  description: "Delta-8 vs Delta-9 THC — portal educativo del ecosistema molinocostero.cl.",
  metadataBase: new URL("https://delta8.molinocostero.cl"),
  openGraph: {
    title: "Delta-8 vs Delta-9 THC",
    description: "Delta-8 vs Delta-9 THC — portal educativo del ecosistema molinocostero.cl.",
    type: "website",
    locale: "es_CL",
    url: "https://delta8.molinocostero.cl",
    siteName: "Delta-8 vs Delta-9 THC",
  },
  alternates: { canonical: "https://delta8.molinocostero.cl" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Molino Costero",
  "url": "https://molinocostero.cl",
  "description": "Asociacion de cultivo colectivo de cannabis medicinal sin fines de lucro en Santiago de Chile, constituida bajo la Ley 20.500, con trazabilidad seed-to-patient y analisis HPLC por lote.",
  "sameAs": ["https://molinocostero.cl"]
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Delta-8 vs Delta-9 THC",
  "url": "https://delta8.molinocostero.cl",
  "inLanguage": "es-CL",
  "publisher": {"@type": "Organization", "name": "Molino Costero", "url": "https://molinocostero.cl"}
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
