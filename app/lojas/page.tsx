// /lojas: índice das unidades (gerado de UNITS em lib/seo.ts).
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, PhoneCall } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  HORARIO_TEXTO,
  SITE_URL,
  UNITS,
  breadcrumbSchema,
  formatPhone,
  jsonLdGraph,
  urlUnidade,
} from "@/lib/seo";

const description = `Unidades da TG Distribuidora em ${UNITS.map((u) => u.city).join(", ")}: endereço, telefone, WhatsApp e horário.`;

export const metadata: Metadata = {
  title: "Lojas em Mato Grosso do Sul",
  description,
  alternates: { canonical: "/lojas" },
  openGraph: {
    title: "Lojas em Mato Grosso do Sul | TG Distribuidora",
    description,
    url: `${SITE_URL}/lojas`,
    type: "website",
    images: ["/og-image.jpg"],
  },
};

export default function LojasPage() {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdGraph([
            {
              "@type": "CollectionPage",
              "@id": `${SITE_URL}/lojas#pagina`,
              name: "Lojas da TG Distribuidora",
              url: `${SITE_URL}/lojas`,
              inLanguage: "pt-BR",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              mainEntity: {
                "@type": "ItemList",
                itemListElement: UNITS.map((u, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  url: `${SITE_URL}${urlUnidade(u)}`,
                  name: `TG Distribuidora ${u.city}`,
                })),
              },
            },
            breadcrumbSchema([{ name: "Lojas", path: "/lojas" }]),
          ]),
        }}
      />
      <Navbar />
      <main id="conteudo" className="pt-20 md:pt-24 pb-24">
        <section className="bg-surface-container-low py-14 md:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-6xl font-headline font-black tracking-tighter text-on-surface mb-6">
              Lojas da TG em <span className="text-primary">Mato Grosso do Sul</span>
            </h1>
            <p className="text-on-surface-variant md:text-lg max-w-2xl">
              Quatro unidades com estoque e vendedor próprio. {HORARIO_TEXTO}.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 md:py-24">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {UNITS.map((u) => (
              <li key={u.slug}>
                <Link
                  href={urlUnidade(u)}
                  className="hover-lift group flex flex-col sm:flex-row h-full bg-white rounded-xl overflow-hidden border border-neutral-100 hover:border-primary"
                >
                  <div className="relative w-full sm:w-48 h-40 sm:h-auto shrink-0">
                    <Image src={u.img} alt={`Fachada da TG Distribuidora em ${u.city}`} fill sizes="(max-width: 640px) 100vw, 12rem" className="object-cover" />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{u.tipo}</span>
                    <h2 className="text-xl font-headline font-bold text-on-surface group-hover:text-primary">{u.city}</h2>
                    <p className="text-sm text-on-surface-variant">{u.resumo}</p>
                    <p className="flex items-start gap-2 text-xs text-on-surface-variant">
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" /> {u.street}
                    </p>
                    <p className="flex items-center gap-2 text-xs text-on-surface-variant">
                      <PhoneCall className="w-4 h-4" aria-hidden="true" /> {formatPhone(u.phone)}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-primary">
                      Ver a loja <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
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
