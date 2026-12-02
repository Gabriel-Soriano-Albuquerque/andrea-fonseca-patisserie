import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileOrderBar } from "@/components/layout/MobileOrderBar";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { site } from "@/content/site";
import { bakeryJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Doceria e Confeitaria no Espinheiro, Recife`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "doceria em Espinheiro",
    "confeitaria em Recife",
    "bolos personalizados em Recife",
    "encomenda de bolos Recife",
    "kits de festa Recife",
    "sobremesas Recife",
  ],
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: "/brand/banner-original.png", width: 1180, height: 413, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fef9f3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Marca o documento com JS ativo (animações de revelação só valem com JS). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bakeryJsonLd()) }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main id="conteudo" className="flex-1 pt-20 md:pt-28">
          {children}
        </main>
        <Footer />
        <MobileOrderBar />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
