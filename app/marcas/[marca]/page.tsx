// Página de cada marca: /marcas/hikvision, /marcas/jfl...
// Server component, gerada de PARCEIROS (lib/marcas.ts). Os produtos vêm do
// Syncro (busca pelo nome da marca), com o mesmo cache de 5 min da loja.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProdutoCard from "@/components/loja/ProdutoCard";
import { PARCEIROS, brandSchema, produtosDaMarca, slugMarca, urlMarca } from "@/lib/marcas";
import { guiasRelacionados, urlGuia } from "@/lib/guias";
import { SITE_URL, UNITS, breadcrumbSchema, jsonLdGraph, linkWhatsApp, urlUnidade } from "@/lib/seo";
import { hrefProduto, tituloProduto } from "@/lib/vitrine";
import { MessageCircle } from "lucide-react";

type Props = { params: Promise<{ marca: string }> };

export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return PARCEIROS.map((p) => ({ marca: slugMarca(p.name) }));
}

const marcaDe = async (params: Props["params"]) => {
  const { marca } = await params;
  return PARCEIROS.find((p) => slugMarca(p.name) === marca);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = await marcaDe(params);
  if (!m) return {};
  const title = `${m.name} em Mato Grosso do Sul`;
  // Syncro respondeu e a marca não tem produto: página rasa, fora do Google.
  const vazia = (await produtosDaMarca(m.name))?.itens.length === 0;
  const description = `Produtos ${m.name} no atacado na TG Distribuidora: ${m.desc} Estoque em Dourados, Campo Grande, Ponta Porã e Três Lagoas, orçamento pelo WhatsApp.`;
  return {
    // `absolute`: o layout de /marcas define título fixo e corta o template do raiz.
    title: { absolute: `${title} | TG Distribuidora` },
    description,
    alternates: { canonical: urlMarca(m.name) },
    ...(vazia ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: `${title} | TG Distribuidora`,
      description,
      url: `${SITE_URL}${urlMarca(m.name)}`,
      type: "website",
      images: ["/og-image.jpg"],
    },
  };
}

export default async function MarcaPage({ params }: Props) {
  const m = await marcaDe(params);
  if (!m) notFound();

  const vitrine = await produtosDaMarca(m.name);
  const itens = vitrine?.itens ?? [];
  const outras = PARCEIROS.filter((p) => p.category === m.category && p !== m);
  const guias = guiasRelacionados({ marca: m.name });

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdGraph([
            {
              "@type": "CollectionPage",
              "@id": `${SITE_URL}${urlMarca(m.name)}#pagina`,
              name: `${m.name} na TG Distribuidora`,
              url: `${SITE_URL}${urlMarca(m.name)}`,
              inLanguage: "pt-BR",
              about: brandSchema(m.name, SITE_URL),
              isPartOf: { "@id": `${SITE_URL}/#website` },
              ...(itens.length
                ? {
                    mainEntity: {
                      "@type": "ItemList",
                      itemListElement: itens.map((it, i) => ({
                        "@type": "ListItem",
                        position: i + 1,
                        url: `${SITE_URL}${hrefProduto(it)}`,
                        name: tituloProduto(it.descricao),
                      })),
                    },
                  }
                : {}),
            },
            breadcrumbSchema([
              { name: "Marcas", path: "/marcas" },
              { name: m.name, path: urlMarca(m.name) },
            ]),
          ]),
        }}
      />
      <Navbar />
      <main id="conteudo" className="pt-16">
        <section className="bg-surface-container-low py-14 md:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid md:grid-cols-[1fr_auto] gap-10 items-center">
            <div>
              <nav aria-label="Trilha" className="text-xs text-on-surface-variant mb-6">
                <Link href="/" className="hover:text-primary">Início</Link> ›{" "}
                <Link href="/marcas" className="hover:text-primary">Marcas</Link> ›{" "}
                <span className="text-on-surface">{m.name}</span>
              </nav>
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
                {m.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-on-surface mb-5">
                {m.name} <span className="text-primary">no atacado em MS</span>
              </h1>
              <p className="text-on-surface-variant md:text-lg max-w-2xl mb-8">
                {m.desc} A TG Distribuidora atende instaladores, revendas e empresas com estoque nas
                unidades de{" "}
                {UNITS.map((u, i) => (
                  <span key={u.slug}>
                    <Link href={urlUnidade(u)} className="underline hover:text-primary">{u.city}</Link>
                    {i < UNITS.length - 2 ? ", " : i === UNITS.length - 2 ? " e " : "."}
                  </span>
                ))}
              </p>
              <Link
                href={`/produtos?q=${encodeURIComponent(m.name)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 transition-colors"
              >
                Buscar {m.name} na loja
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div
              className="relative w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden flex items-center justify-center border border-neutral-200"
              style={{ background: m.fundo ?? "#fff" }}
            >
              <Image
                src={m.img}
                alt={`Logo ${m.name}`}
                fill
                sizes="256px"
                className={m.capa ? "object-cover" : "object-contain p-6"}
                referrerPolicy="no-referrer"
                priority
              />
            </div>
          </div>
        </section>

        <section className="py-14 md:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-headline font-bold text-on-surface mb-6">Produtos {m.name}</h2>
            {itens.length ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                {itens.map((item, i) => (
                  <ProdutoCard key={item.codProd} item={item} formato={vitrine!.formatoPreco} prioridade={i < 4} />
                ))}
              </div>
            ) : (
              <div>
                <p className="text-on-surface-variant mb-4">
                  Consulte a disponibilidade de produtos {m.name} com o vendedor da sua unidade:
                </p>
                <ul className="flex flex-wrap gap-2">
                  {UNITS.map((u) => (
                    <li key={u.slug}>
                      <a
                        href={linkWhatsApp(u.whatsapp, `Olá! Vim pelo site e procuro produtos ${m.name}.`, `marca-${slugMarca(m.name)}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-200 bg-white text-sm font-bold text-on-surface hover:border-primary hover:text-primary"
                      >
                        <MessageCircle className="w-4 h-4" />
                        {u.city}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {outras.length > 0 && (
              <div className="mt-14">
                <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">
                  Outras marcas de {m.category}
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {outras.map((o) => (
                    <li key={o.name}>
                      <Link
                        href={urlMarca(o.name)}
                        className="inline-block px-4 py-2 rounded-full border border-neutral-200 bg-white text-sm text-on-surface hover:border-primary hover:text-primary"
                      >
                        {o.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {guias.length > 0 && (
              <nav aria-label="Guias relacionados" className="mt-14">
                <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">Guias para instaladores</h2>
                <ul className="space-y-2">
                  {guias.map((g) => (
                    <li key={g.slug}>
                      <Link href={urlGuia(g)} className="text-primary underline">{g.titulo}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
