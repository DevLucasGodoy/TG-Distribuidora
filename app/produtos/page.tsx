// Server component: busca a 1ª página da vitrine (mais vendidos) para que
// produtos e links saiam no HTML, e publica o ItemList. Busca e filtros
// continuam no navegador, em Catalogo.tsx.
import ProdutosPage from "./Catalogo";

// Igual ao POR_PAGINA do Catalogo.tsx (valor de módulo client não atravessa para o servidor).
const POR_PAGINA = 24;
import { SITE_URL, jsonLdGraph } from "@/lib/seo";
import { buscarVitrine, hrefProduto, lojaConfigurada, tituloProduto } from "@/lib/vitrine";

export const revalidate = 300;

export default async function Page() {
  const inicial = lojaConfigurada
    ? await buscarVitrine({ destaque: "mais_vendidos", limit: POR_PAGINA }).catch(() => null)
    : null;

  return (
    <>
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
      <ProdutosPage inicial={inicial} />
    </>
  );
}
