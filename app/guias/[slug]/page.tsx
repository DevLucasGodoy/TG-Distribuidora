import WhatsAppFiliais from "@/components/WhatsAppFiliais";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GUIAS, guiaDaCategoria, urlGuia } from "@/lib/guias";
import { buscarCategorias, hrefCategoria, lojaConfigurada } from "@/lib/vitrine";
import { urlMarca } from "@/lib/marcas";
import {
  SITE_NAME,
  SITE_URL,
  breadcrumbSchema,
  jsonLdGraph,
} from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
// O link para a categoria vem do Syncro: mesma janela de cache da loja.
export const revalidate = 300;
export const generateStaticParams = () => GUIAS.map((g) => ({ slug: g.slug }));

const guiaDe = async (params: Props["params"]) => {
  const { slug } = await params;
  return GUIAS.find((g) => g.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = await guiaDe(params);
  if (!g) return {};
  return {
    title: g.titulo,
    description: g.resumo,
    alternates: { canonical: urlGuia(g) },
    openGraph: {
      title: `${g.titulo} | ${SITE_NAME}`,
      description: g.resumo,
      url: `${SITE_URL}${urlGuia(g)}`,
      type: "article",
      modifiedTime: g.revisado,
      images: ["/og-image.jpg"],
    },
  };
}

export default async function GuiaPage({ params }: Props) {
  const g = await guiaDe(params);
  if (!g) notFound();
  const outros = GUIAS.filter((x) => x !== g).slice(0, 3);
  const cat = lojaConfigurada
    ? ((await buscarCategorias().catch(() => [])) ?? []).find((c) => guiaDaCategoria(g, c.nome))
    : undefined;

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdGraph([
            {
              "@type": "Article",
              "@id": `${SITE_URL}${urlGuia(g)}#artigo`,
              headline: g.titulo,
              description: g.resumo,
              url: `${SITE_URL}${urlGuia(g)}`,
              inLanguage: "pt-BR",
              dateModified: g.revisado,
              mainEntityOfPage: `${SITE_URL}${urlGuia(g)}`,
              image: `${SITE_URL}/og-image.jpg`,
              author: { "@id": `${SITE_URL}/#organization` },
              publisher: { "@id": `${SITE_URL}/#organization` },
              isPartOf: { "@id": `${SITE_URL}/#website` },
            },
            breadcrumbSchema([
              { name: "Guias", path: "/guias" },
              { name: g.titulo, path: urlGuia(g) },
            ]),
          ]),
        }}
      />
      <Navbar />
      <main id="conteudo" className="pt-20 md:pt-24 pb-24">
        <article className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 py-10 md:py-16">
          <nav aria-label="Trilha" className="text-xs text-on-surface-variant mb-6">
            <Link href="/" className="hover:text-primary">Início</Link> ›{" "}
            <Link href="/guias" className="hover:text-primary">Guias</Link>
          </nav>
          <h1 className="text-3xl md:text-5xl font-headline font-black tracking-tighter text-on-surface mb-4">
            {g.titulo}
          </h1>
          <p className="text-on-surface-variant md:text-lg mb-10">{g.resumo}</p>

          {g.secoes.map((s) => (
            <section key={s.titulo} className="mb-10">
              <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">{s.titulo}</h2>
              {s.paragrafos.map((p) => (
                <p key={p} className="text-on-surface-variant leading-relaxed mb-4">{p}</p>
              ))}
              {s.lista && (
                <ul className="list-disc pl-5 space-y-2 text-on-surface-variant leading-relaxed">
                  {s.lista.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}

          <aside className="mt-14 p-6 md:p-8 rounded-xl bg-surface-container-low">
            <h2 className="text-xl font-headline font-bold text-on-surface mb-3">Monte o orçamento</h2>
            <p className="text-on-surface-variant mb-5">
              Veja os produtos no catálogo ou mande a lista para o vendedor da sua unidade.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={cat ? hrefCategoria(cat) : `/produtos?q=${encodeURIComponent(g.busca)}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-bold text-sm"
              >
                Ver no catálogo <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppFiliais
                texto={`Olá! Li o guia "${g.titulo}" no site e quero um orçamento.`}
                origem={`guia-${g.slug}`}
                className="w-full px-6 py-3 rounded-lg border border-outline-variant text-primary font-bold text-sm hover:border-primary"
              />
            </div>
            {g.marcas.length > 0 && (
              <p className="text-sm text-on-surface-variant mt-5">
                Marcas:{" "}
                {g.marcas.map((m, i) => (
                  <span key={m}>
                    <Link href={urlMarca(m)} className="underline hover:text-primary">{m}</Link>
                    {i < g.marcas.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
            )}
          </aside>

          <nav aria-label="Outros guias" className="mt-14">
            <h2 className="text-xl font-headline font-bold text-on-surface mb-4">Outros guias</h2>
            <ul className="space-y-2">
              {outros.map((o) => (
                <li key={o.slug}>
                  <Link href={urlGuia(o)} className="text-primary underline">{o.titulo}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>
      <Footer />
    </div>
  );
}
