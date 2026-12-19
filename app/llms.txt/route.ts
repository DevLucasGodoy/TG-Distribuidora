import { GUIAS, urlGuia } from "@/lib/guias";
// /llms.txt (llmstxt.org): resumo do site em Markdown para assistentes de IA
// (ChatGPT, Perplexity, Gemini). Sai de lib/seo.ts: endereço, telefone e
// horário acompanham sem editar aqui.
import {
  BRANDS,
  FAQ,
  HORARIO_TEXTO,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_URL,
  UNITS,
  formatPhone,
  urlUnidade,
} from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const unidades = UNITS.map(
    (u) =>
      `- [${u.city}${u.isHQ ? " (matriz)" : ""}](${SITE_URL}${urlUnidade(u)}): ${u.street}, ${u.city} – MS. Telefone ${formatPhone(u.phone)}${
        u.whatsapp !== u.phone ? `, WhatsApp ${formatPhone(u.whatsapp)}` : ""
      }.`,
  ).join("\n");

  const faq = FAQ.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n");

  const texto = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Distribuidora (atacado) para instaladores, revendas e empresas. O site não vende online: o cliente monta uma lista de orçamento e um vendedor da filial responde pelo WhatsApp.

- Horário: ${HORARIO_TEXTO}
- E-mail: ${SITE_EMAIL}
- Marcas: ${BRANDS.join(", ")}

## Unidades

${unidades}

## Páginas

- [Produtos](${SITE_URL}/produtos): catálogo com estoque das filiais e orçamento pelo WhatsApp
- [Marcas](${SITE_URL}/marcas): fabricantes representados
- [Guias para instaladores](${SITE_URL}/guias): CFTV, alarme, fonte e PoE
${GUIAS.map((g) => `  - [${g.titulo}](${SITE_URL}${urlGuia(g)})`).join("\n")}
- [Sobre](${SITE_URL}/sobre): história da empresa
- [Contato](${SITE_URL}/contato): formulário, unidades e perguntas frequentes
- [Política de privacidade](${SITE_URL}/privacidade)

## Perguntas frequentes

${faq}
`;

  return new Response(texto, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
