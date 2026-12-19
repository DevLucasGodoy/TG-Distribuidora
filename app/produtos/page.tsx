// Server component: busca a 1ª página da vitrine (mais vendidos) para que
// produtos e links saiam no HTML, e publica o ItemList. Busca e filtros
// continuam no navegador, em Catalogo.tsx.
import ProdutosPage from "./Catalogo";

// Igual ao POR_PAGINA do Catalogo.tsx (valor de módulo client não atravessa para o servidor).
const POR_PAGINA = 24;
import { SITE_URL, breadcrumbSchema, jsonLdGraph } from "@/lib/seo";
import { buscarCategorias, buscarVitrine, hrefProduto, lojaConfigurada, tituloProduto } from "@/lib/vitrine";

export const revalidate = 300;

export default async function Page() {
  // Tudo em paralelo; o que falhar vira null e o navegador busca de novo.
  const [inicial, promocao, novidades, categorias] = lojaConfigurada
    ? await Promise.all([
        buscarVitrine({ destaque: "mais_vendidos", limit: POR_PAGINA }).catch(() => null),
        buscarVitrine({ destaque: "promocao", limit: 16 }).catch(() => null),
        buscarVitrine({ destaque: "novidades", limit: 16 }).catch(() => null),
        buscarCategorias().catch(() => null),
      ])
    : [null, null, null, null];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdGraph([breadcrumbSchema([{ name: "Produtos", path: "/produtos" }])]),
        }}
      />
      {inicial?.itens.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdGraph([
              {
                "@type": "ItemList",
                name: "Mais vendidos",
                itemListElement: inicial.itens.map((item, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  url: `${SITE_URL}${hrefProduto(item)}`,
                  name: tituloProduto(item.descricao),
                })),
              },
            ]),
          }}
        />
      ) : null}
      <ProdutosPage dados={{ inicial, promocao, novidades, categorias }} />
    </>
  );
}
