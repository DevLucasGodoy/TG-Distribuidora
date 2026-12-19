// Página de cada categoria (departamento do Syncro): /produtos/categoria/12-cftv.
// Server component com cache de 5 min. Só o código na URL importa; o resto é
// slug. Categoria com menos de MIN_PRODUTOS_CATEGORIA produtos sai noindex e
// fora do sitemap (página rasa não ajuda e pode puxar o site para baixo).
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProdutoCard from "@/components/loja/ProdutoCard";
import { GUIAS, guiaDaCategoria, urlGuia } from "@/lib/guias";
import { SITE_URL, UNITS, breadcrumbSchema, jsonLdGraph, urlUnidade } from "@/lib/seo";
import {
  MIN_PRODUTOS_CATEGORIA,
  buscarCategorias,
  buscarVitrine,
  codDoSegmento,
  hrefCategoria,
  hrefProduto,
  lojaConfigurada,
  tituloProduto,
} from "@/lib/vitrine";

type Props = { params: Promise<{ categoria: string }> };

export const revalidate = 300;

async function carregar(seg: string) {
  const cod = codDoSegmento(seg);
  if (cod == null || !lojaConfigurada) return null;
  const cats = await buscarCategorias().catch(() => null);
  const cat = cats?.find((c) => c.codigo === cod);
  if (!cat) return null;
  const vitrine = await buscarVitrine({ depto: cod, limit: 24 }).catch(() => null);
  return { cat, vitrine };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dados = await carregar((await params).categoria);
  if (!dados) return { title: "Categoria não encontrada", robots: { index: false }, alternates: { canonical: null } };
  const { cat } = dados;
  const nome = tituloProduto(cat.nome);
  const description = `${nome} no atacado na TG Distribuidora: ${cat.quantidade} produtos com estoque em Dourados, Campo Grande, Ponta Porã e Três Lagoas. Orçamento pelo WhatsApp.`;
  return {
    title: { absolute: `${nome} no atacado em MS | TG Distribuidora` },
    description,
    alternates: { canonical: hrefCategoria(cat) },
    ...(cat.quantidade < MIN_PRODUTOS_CATEGORIA ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: `${nome} no atacado em MS | TG Distribuidora`,
      description,
      url: `${SITE_URL}${hrefCategoria(cat)}`,
      type: "website",
      images: ["/og-image.jpg"],
    },
  };
}

export default async function CategoriaPage({ params }: Props) {
  const seg = (await params).categoria;
  const dados = await carregar(seg);
  if (!dados) notFound();
  const { cat, vitrine } = dados;
  // Nome da categoria mudou no Syncro: leva para o slug novo.
  if (`/produtos/categoria/${seg}` !== hrefCategoria(cat)) permanentRedirect(hrefCategoria(cat));

  const nome = tituloProduto(cat.nome);
  const itens = vitrine?.itens ?? [];
  const guias = GUIAS.filter((g) => guiaDaCategoria(g, cat.nome));

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdGraph([
            {
              "@type": "CollectionPage",
              "@id": `${SITE_URL}${hrefCategoria(cat)}#pagina`,
              name: `${nome} na TG Distribuidora`,
              url: `${SITE_URL}${hrefCategoria(cat)}`,
              inLanguage: "pt-BR",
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
              { name: "Produtos", path: "/produtos" },
              { name: nome, path: hrefCategoria(cat) },
            ]),
          ]),
        }}
      />
      <Navbar />
      <main id="conteudo" className="pt-20 md:pt-24 pb-24">
        <section className="bg-surface-container-low py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <nav aria-label="Trilha" className="text-xs text-on-surface-variant mb-6">
              <Link href="/" className="hover:text-primary">Início</Link> ›{" "}
              <Link href="/produtos" className="hover:text-primary">Produtos</Link> ›{" "}
              <span className="text-on-surface">{nome}</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-headline font-black tracking-tighter text-on-surface mb-4">
              {nome} <span className="text-primary">no atacado em MS</span>
            </h1>
            <p className="text-on-surface-variant md:text-lg max-w-3xl">
              {cat.quantidade} {cat.quantidade === 1 ? "produto" : "produtos"} de {nome.toLowerCase()} com
              estoque nas unidades de{" "}
              {UNITS.map((u, i) => (
                <span key={u.slug}>
                  <Link href={urlUnidade(u)} className="underline hover:text-primary">{u.city}</Link>
                  {i < UNITS.length - 2 ? ", " : i === UNITS.length - 2 ? " e " : "."}
                </span>
              ))}{" "}
              Monte sua lista e um vendedor da sua filial responde com o orçamento pelo WhatsApp.
            </p>
            {cat.secoes.length > 0 && (
              <ul className="flex flex-wrap gap-2 mt-6">
                {cat.secoes.map((s) => (
                  <li key={s.codigo}>
                    <Link
                      href={`/produtos?depto=${cat.codigo}&secao=${s.codigo}`}
                      className="inline-block px-3 py-1.5 rounded-full border border-neutral-200 bg-white text-sm text-on-surface hover:border-primary hover:text-primary"
                    >
                      {tituloProduto(s.nome)} <span className="text-neutral-400">({s.quantidade})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10">
          {itens.length ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
              {itens.map((item, i) => (
                <ProdutoCard key={item.codProd} item={item} formato={vitrine!.formatoPreco} prioridade={i < 4} />
              ))}
            </div>
          ) : (
            <p className="text-on-surface-variant">O catálogo está indisponível no momento.</p>
          )}
          {vitrine?.proximoCursor != null && (
            <div className="mt-10 flex justify-center">
              <Link
                href={`/produtos?depto=${cat.codigo}`}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-neutral-200 bg-white font-bold text-sm text-on-surface hover:border-primary hover:text-primary"
              >
                Ver todos os produtos de {nome.toLowerCase()}
                <ArrowRight className="w-4 h-4" />
              </Link>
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
        </section>
      </main>
      <Footer />
    </div>
  );
}
