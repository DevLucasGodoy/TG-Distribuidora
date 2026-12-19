import type { MetadataRoute } from 'next';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/seo';

// /manifest.webmanifest: nome e ícone quando o site é salvo na tela inicial.
// ponytail: só o logo de 200px; gere ícones 192/512 quadrados se quiser PWA instalável.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: 'TG',
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'browser',
    background_color: '#fbf9f8',
    theme_color: '#98001b',
    lang: 'pt-BR',
    icons: [{ src: '/logo.png', sizes: '200x200', type: 'image/png' }],
  };
}
