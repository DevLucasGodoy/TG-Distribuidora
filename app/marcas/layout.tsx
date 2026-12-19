import type { Metadata } from 'next';
import { BRANDS, SITE_URL } from '@/lib/seo';

const description = `Revenda autorizada de ${BRANDS.slice(0, 6).join(
  ', '
)} e outras marcas. A TG Distribuidora representa os principais fabricantes de segurança eletrônica no Mato Grosso do Sul.`;

export const metadata: Metadata = {
  title: 'Marcas Representadas',
  description,
  alternates: { canonical: '/marcas' },
  openGraph: {
    title: 'Marcas Representadas | TG Distribuidora',
    description,
    url: `${SITE_URL}/marcas`,
    type: 'website',
    images: ['/og-image.jpg'],
  },
};

// O JSON-LD de /marcas fica em page.tsx: aqui ele vazaria para /marcas/[marca].
export default function MarcasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
