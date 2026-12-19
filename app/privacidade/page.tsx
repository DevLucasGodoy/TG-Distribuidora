// Política de privacidade (LGPD, Lei 13.709/2018). Descreve só o que o site
// faz de fato. Mudou algo (analytics, pixel, novo formulário)? Atualize aqui
// e a data de "Atualizada em".
import type { Metadata } from "next";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_EMAIL, SITE_URL, breadcrumbSchema, jsonLdGraph, organizationSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a TG Distribuidora trata os dados enviados pelo site: formulário de contato, lista de orçamento e seus direitos pela LGPD.",
  alternates: { canonical: "/privacidade" },
  openGraph: {
    title: "Política de Privacidade | TG Distribuidora",
    url: `${SITE_URL}/privacidade`,
    type: "website",
    images: ["/og-image.jpg"],
  },
};

const ATUALIZADA = "19 de dezembro de 2026";

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdGraph([breadcrumbSchema([{ name: "Política de Privacidade", path: "/privacidade" }])]),
        }}
      />
      <Navbar />
      <main id="conteudo" className="pt-16">
        <article className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 py-14 md:py-24 text-on-surface-variant leading-relaxed [&_h2]:text-on-surface [&_h2]:font-headline [&_h2]:font-bold [&_h2]:text-xl [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-1 [&_a]:text-primary [&_a]:underline">
          <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-on-surface mb-3">
            Política de Privacidade
          </h1>
          <p className="text-sm">Atualizada em {ATUALIZADA}.</p>

          <p>
            Esta política explica quais dados a {organizationSchema.legalName} (&quot;TG Distribuidora&quot;)
            recebe pelo site {SITE_URL.replace(/^https?:\/\//, "")}, para que usa e quais são os seus
            direitos pela Lei Geral de Proteção de Dados (Lei 13.709/2018).
          </p>

          <h2>1. Formulário de contato</h2>
          <p>
            Ao enviar o formulário da página <Link href="/contato">Contato</Link>, recebemos o seu nome,
            e-mail, o assunto escolhido e a mensagem. Usamos esses dados só para responder ao seu
            contato. A base legal é o seu pedido (art. 7º, V da LGPD).
          </p>
          <p>
            O envio é feito pelo serviço FormSubmit (formsubmit.co), que encaminha a mensagem para o
            nosso e-mail. Guardamos a conversa pelo tempo necessário ao atendimento e, havendo
            negócio, pelos prazos exigidos em lei.
          </p>

          <h2>2. Lista de orçamento</h2>
          <p>
            A lista de orçamento da loja fica guardada no seu próprio navegador (armazenamento local),
            não nos nossos servidores. Ao pedir o orçamento, enviamos ao nosso sistema de vendas só os
            códigos e as quantidades dos produtos e a filial escolhida, e a conversa continua no
            WhatsApp, cujo tratamento de dados segue a política do próprio WhatsApp.
          </p>

          <h2>3. Cookies e rastreamento</h2>
          <p>
            O site não usa cookies de publicidade nem ferramentas de rastreamento de terceiros. Se isso
            mudar, esta página será atualizada antes e você poderá recusar.
          </p>

          <h2>4. Compartilhamento</h2>
          <p>
            Não vendemos nem cedemos seus dados. Eles passam apenas pelos serviços necessários para o
            site funcionar (hospedagem, envio do formulário e o sistema de vendas da TG) e podem ser
            entregues a autoridades quando a lei exigir.
          </p>

          <h2>5. Seus direitos</h2>
          <p>Pela LGPD, você pode a qualquer momento:</p>
          <ul>
            <li>confirmar se tratamos dados seus e pedir acesso a eles;</li>
            <li>corrigir dados incompletos ou errados;</li>
            <li>pedir a exclusão dos dados tratados com base no seu consentimento;</li>
            <li>saber com quem compartilhamos seus dados.</li>
          </ul>
          <p>
            Para isso, escreva para <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>. Respondemos em
            até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
          </p>

          <h2>6. Segurança</h2>
          <p>
            O site usa conexão criptografada (HTTPS) e cabeçalhos de segurança no navegador. Nenhum
            sistema é 100% seguro; se houver incidente que traga risco a você, avisaremos.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
