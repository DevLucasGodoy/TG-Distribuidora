// 404 do site inteiro (inclusive produto que saiu da vitrine): mantém menu e
// rodapé e leva o visitante de volta para onde dá para seguir.
import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <Navbar />
      <main id="conteudo" className="pt-16">
        <section className="max-w-2xl mx-auto px-5 sm:px-6 lg:px-8 py-16 md:py-32 text-center">
          <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Erro 404</span>
          <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-on-surface mb-4">
            Página não encontrada
          </h1>
          <p className="text-on-surface-variant md:text-lg mb-8">
            O endereço pode ter mudado ou o produto saiu do catálogo. Procure na loja ou fale com a gente.
          </p>
          <form action="/produtos" role="search" className="relative max-w-md mx-auto mb-8">
            <label htmlFor="busca-404" className="sr-only">
              Buscar produto
            </label>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" aria-hidden />
            <input
              id="busca-404"
              type="search"
              name="q"
              placeholder="Buscar produto, marca ou código"
              className="w-full rounded-xl border border-neutral-200 bg-white py-3.5 pl-12 pr-4"
            />
          </form>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/produtos" className="px-6 py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary/90">
              Ver produtos
            </Link>
            <Link href="/contato" className="px-6 py-3 rounded-lg border border-outline-variant text-primary font-bold hover:border-primary">
              Falar com a TG
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
