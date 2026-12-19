import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GUIAS, urlGuia } from "@/lib/guias";
import { SITE_URL, breadcrumbSchema, jsonLdGraph } from "@/lib/seo";

const description =
  "Guias técnicos de CFTV, alarme, fonte e PoE para instaladores: como escolher equipamento e dimensionar a obra.";

export const metadata: Metadata = {
  title: "Guias para instaladores",
  description,
  alternates: { canonical: "/guias" },
  openGraph: {
    title: "Guias para instaladores | TG Distribuidora",
    description,
    url: `${SITE_URL}/guias`,
    type: "website",
    images: ["/og-image.jpg"],
  },
};

export default function GuiasPage() {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdGraph([
            {
              "@type": "CollectionPage",
              "@id": `${SITE_URL}/guias#pagina`,
              name: "Guias para instaladores",
              url: `${SITE_URL}/guias`,
              inLanguage: "pt-BR",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              mainEntity: {
                "@type": "ItemList",
                itemListElement: GUIAS.map((g, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  url: `${SITE_URL}${urlGuia(g)}`,
                  name: g.titulo,
                })),
              },
            },
            breadcrumbSchema([{ name: "Guias", path: "/guias" }]),
          ]),
        }}
      />
      <Navbar />
      <main id="conteudo" className="pt-20 md:pt-24 pb-24">
        <section className="bg-surface-container-low py-14 md:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
              Para instaladores
            </span>
            <h1 className="text-4xl md:text-6xl font-headline font-black tracking-tighter text-on-surface mb-6">
              Guias de CFTV e alarme
            </h1>
            <p className="text-on-surface-variant md:text-lg max-w-2xl">{description}</p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 md:py-24">
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GUIAS.map((g) => (
              <li key={g.slug}>
                <Link
                  href={urlGuia(g)}
                  className="hover-lift group flex flex-col h-full bg-white p-6 rounded-xl border border-neutral-100 hover:border-primary"
                >
                  <h2 className="text-xl font-headline font-bold text-on-surface mb-3 group-hover:text-primary">
                    {g.titulo}
                  </h2>
                  <p className="text-sm text-on-surface-variant flex-grow">{g.resumo}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">
                    Ler guia <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
