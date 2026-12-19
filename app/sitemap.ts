import { GUIAS, urlGuia } from '@/lib/guias';
import type { MetadataRoute } from 'next';
import { SITE_URL, UNITS, urlUnidade } from '@/lib/seo';
import { PARCEIROS, produtosDaMarca, urlMarca } from '@/lib/marcas';
import {
  MIN_PRODUTOS_CATEGORIA,
  buscarCategorias,
  buscarVitrine,
  hrefCategoria,
  hrefProduto,
  lojaConfigurada,
} from '@/lib/vitrine';

type Route = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
};

// Adicionou uma página nova em app/? Registre a rota aqui.
const ROUTES: Route[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/produtos', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/marcas', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contato', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/sobre', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/guias', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/lojas', priority: 0.8, changeFrequency: 'monthly' },
  ...GUIAS.map((g) => ({ path: urlGuia(g), priority: 0.6, changeFrequency: 'monthly' as const })),
  { path: '/first-class-dev', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/privacidade', priority: 0.2, changeFrequency: 'yearly' },
  // Páginas das filiais (app/lojas/[cidade]), geradas de UNITS.
  ...UNITS.map((u) => ({ path: urlUnidade(u), priority: 0.8, changeFrequency: 'monthly' as const })),
];

// Mesmo cache da página do produto: o Syncro é consultado no máximo a cada 5 min.
export const revalidate = 300;

// ponytail: teto de páginas da vitrine no sitemap; sobe se o catálogo passar disso.
const MAX_PAGINAS = 40;

/** Todas as páginas de produto da vitrine. Syncro fora do ar → lista vazia. */
async function urlsProdutos(): Promise<string[]> {
  if (!lojaConfigurada) return [];
  const urls: string[] = [];
  let cursor: number | undefined;
  try {
    for (let i = 0; i < MAX_PAGINAS; i++) {
      const r = await buscarVitrine({ cursor, limit: 100 });
      for (const item of r.itens) urls.push(`${SITE_URL}${hrefProduto(item)}`);
      if (r.proximoCursor == null) break;
      cursor = r.proximoCursor;
    }
  } catch {
    // Sem o Syncro, o sitemap sai só com as rotas fixas (e o que já tinha lido).
  }
  return urls;
}

// Sem lastModified: `new Date()` dizia que tudo mudou a cada pedido, e o
// Google passa a ignorar o campo. Ponha uma data real se um dia houver.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixas = ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path === '/' ? '' : route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  const produtos = (await urlsProdutos()).map((url) => ({
    url,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));
  // Marcas: fica de fora só a que o Syncro confirmou sem produto (noindex).
  const marcas = (
    await Promise.all(
      PARCEIROS.map(async (m) => ((await produtosDaMarca(m.name))?.itens.length === 0 ? null : m)),
    )
  )
    .filter((m) => m !== null)
    .map((m) => ({ url: `${SITE_URL}${urlMarca(m.name)}`, changeFrequency: 'weekly' as const, priority: 0.7 }));
  // Categorias com produto suficiente (as demais são noindex).
  const categorias = lojaConfigurada
    ? ((await buscarCategorias().catch(() => [])) ?? [])
        .filter((c) => c.quantidade >= MIN_PRODUTOS_CATEGORIA)
        .map((c) => ({ url: `${SITE_URL}${hrefCategoria(c)}`, changeFrequency: 'weekly' as const, priority: 0.8 }))
    : [];
  return [...fixas, ...categorias, ...marcas, ...produtos];
}
