import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/seo';

const description =
  'Catálogo TG Distribuidora: CFTV, alarmes, controle de acesso, automatização, cabos e energia. Estoque das filiais de Mato Grosso do Sul e orçamento pelo WhatsApp.';

export const metadata: Metadata = {
  title: 'Produtos de Segurança Eletrônica',
  description,
  alternates: { canonical: '/produtos' },
  openGraph: {
    title: 'Produtos de Segurança Eletrônica | TG Distribuidora',
    description,
    url: `${SITE_URL}/produtos`,
    type: 'website',
    images: ['/og-image.jpg'],
  },
};

// A trilha (BreadcrumbList) fica em page.tsx: aqui ela vazaria para a página
// de cada produto, que tem a sua própria.
export default function ProdutosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
