// Página de cada filial: /lojas/dourados, /lojas/campo-grande...
// Server component, gerada no build a partir de UNITS (lib/seo.ts). Mudou
// endereço, telefone ou foto? Mude em lib/seo.ts: a página e o schema
// LocalBusiness acompanham.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin, MessageCircle, Phone, ArrowRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  BRANDS,
  HORARIO_TEXTO,
  SITE_URL,
  UNITS,
  breadcrumbSchema,
  formatPhone,
  jsonLdGraph,
  linkWhatsApp,
  localBusinessSchemas,
  urlUnidade,
} from "@/lib/seo";
import {
  MIN_PRODUTOS_CATEGORIA,
  buscarCategorias,
  hrefCategoria,
  lojaConfigurada,
  tituloProduto,
} from "@/lib/vitrine";

type Props = { params: Promise<{ cidade: string }> };

export const dynamicParams = false;
// As categorias vêm do Syncro: mesma janela de cache da loja.
export const revalidate = 300;

export function generateStaticParams() {
  return UNITS.map((u) => ({ cidade: u.slug }));
}

const unidadeDe = async (params: Props["params"]) => {
  const { cidade } = await params;
  return UNITS.find((u) => u.slug === cidade);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const u = await unidadeDe(params);
  if (!u) return {};
  const title = `Segurança eletrônica em ${u.city} – MS`;
  const description = `TG Distribuidora em ${u.city}: câmeras, CFTV, alarmes, controle de acesso e automatização no atacado para instaladores e revendas. ${u.street}. Telefone ${formatPhone(u.phone)}.`;
  return {
    title,
    description,
    alternates: { canonical: urlUnidade(u) },
    openGraph: {
      title: `${title} | TG Distribuidora`,
      description,
      url: `${SITE_URL}${urlUnidade(u)}`,
      type: "website",
      images: [u.img],
    },
  };
}

const whatsapp = (e164: string, city: string, slug: string) =>
  linkWhatsApp(e164, `Olá! Vim pelo site e quero falar com a unidade de ${city}.`, `loja-${slug}`);

export default async function LojaPage({ params }: Props) {
  const u = await unidadeDe(params);
  if (!u) notFound();
  const i = UNITS.indexOf(u);
  const outras = UNITS.filter((x) => x !== u);
  const categorias = lojaConfigurada
    ? ((await buscarCategorias().catch(() => [])) ?? []).filter((c) => c.quantidade >= MIN_PRODUTOS_CATEGORIA)
    : [];
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${u.street}, ${u.city}, MS`)}`;
  const rota = `https://www.google.com/maps/dir/?api=1&destination=${u.lat},${u.lng}`;

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdGraph([
            localBusinessSchemas[i],
            breadcrumbSchema([
              { name: "Lojas", path: "/lojas" },
              { name: u.city, path: urlUnidade(u) },
            ]),
          ]),
        }}
      />
      <Navbar />
      <main id="conteudo" className="pt-16">
        <section className="bg-surface-container-low py-14 md:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <nav aria-label="Trilha" className="text-xs text-on-surface-variant mb-6">
                <Link href="/" className="hover:text-primary">Início</Link> ›{" "}
                <Link href="/lojas" className="hover:text-primary">Lojas</Link> ›{" "}
                <span className="text-on-surface">{u.city}</span>
              </nav>
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
                {u.isHQ ? "Matriz" : "Filial"} TG Distribuidora
              </span>
              <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-on-surface mb-5">
                Segurança eletrônica em <span className="text-primary">{u.city}</span>
              </h1>
              <p className="text-on-surface-variant md:text-lg mb-8">
                {u.resumo} Câmeras, CFTV, alarmes, controle de acesso, automatização de portões,
                cabos e energia, com estoque na loja e atendimento para instaladores, revendas e
                empresas.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsapp(u.whatsapp, u.city, u.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp de {u.city}
                </a>
                <Link
                  href="/produtos"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-outline-variant text-primary font-bold hover:border-primary transition-colors"
                >
                  Ver produtos
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={u.img}
                alt={`Fachada da TG Distribuidora em ${u.city}`}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="py-14 md:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-5">
            <div className="rounded-xl border border-neutral-200 bg-white p-6">
              <MapPin className="w-6 h-6 text-primary mb-3" />
              <h2 className="font-headline font-bold text-on-surface mb-2">Endereço</h2>
              <address className="not-italic text-on-surface-variant mb-3">
                {u.street}
                <br />
                {u.city} – MS
              </address>
              <div className="flex flex-wrap gap-4">
                <a href={rota} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-primary hover:underline">
                  Como chegar
                </a>
                <a href={mapa} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-primary hover:underline">
                  Abrir no mapa
                </a>
              </div>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-white p-6">
              <Phone className="w-6 h-6 text-primary mb-3" />
              <h2 className="font-headline font-bold text-on-surface mb-2">Telefone</h2>
              <p className="text-on-surface-variant">
                <a href={`tel:${u.phone}`} className="hover:text-primary">{formatPhone(u.phone)}</a>
              </p>
              {u.whatsapp !== u.phone && (
                <p className="text-on-surface-variant">
                  WhatsApp:{" "}
                  <a href={whatsapp(u.whatsapp, u.city, u.slug)} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    {formatPhone(u.whatsapp)}
                  </a>
                </p>
              )}
            </div>
            <div className="rounded-xl border border-neutral-200 bg-white p-6">
              <Clock className="w-6 h-6 text-primary mb-3" />
              <h2 className="font-headline font-bold text-on-surface mb-2">Horário</h2>
              <p className="text-on-surface-variant">{HORARIO_TEXTO}</p>
            </div>
          </div>

          {/* Mapa embutido sem chave de API; lazy para não pesar no LCP. */}
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-10">
            <iframe
              title={`Mapa da TG Distribuidora em ${u.city}`}
              src={`https://maps.google.com/maps?q=${u.lat},${u.lng}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[320px] md:h-[420px] rounded-2xl border-0"
            />
          </div>

          {categorias.length > 0 && (
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-14">
              <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">
                Produtos em {u.city}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {categorias.map((c) => (
                  <li key={c.codigo}>
                    <Link
                      href={hrefCategoria(c)}
                      className="inline-block px-3 py-1.5 rounded-full border border-neutral-200 bg-white text-sm text-on-surface hover:border-primary hover:text-primary"
                    >
                      {tituloProduto(c.nome)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-14">
            <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">
              Marcas disponíveis em {u.city}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {BRANDS.map((b) => (
                <li key={b}>
                  <Link
                    href={`/produtos?q=${encodeURIComponent(b)}`}
                    className="inline-block px-3 py-1.5 rounded-full border border-neutral-200 bg-white text-sm text-on-surface hover:border-primary hover:text-primary"
                  >
                    {b}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-14">
            <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">Outras unidades</h2>
            <ul className="grid sm:grid-cols-3 gap-4">
              {outras.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={urlUnidade(o)}
                    className="block rounded-xl border border-neutral-200 bg-white p-5 hover:border-primary transition-colors"
                  >
                    <span className="font-bold text-on-surface">{o.city}</span>
                    <span className="block text-sm text-on-surface-variant">{o.street}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
