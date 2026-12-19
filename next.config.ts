import type {NextConfig} from 'next';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

const {version} = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8'));

// Explicit image host allowlist. `hostname: '**'` turned /_next/image into an open proxy
// (anyone could make our server fetch and re-serve arbitrary URLs).
// Product photos come from the Syncro API: put the photo host (e.g. the R2 public domain)
// in NEXT_PUBLIC_IMAGE_HOSTS (comma-separated) or they won't load.
const hostOf = (url?: string) => {
  try {
    return url ? new URL(url).hostname : '';
  } catch {
    return '';
  }
};
const imageHosts = [
  'tgdistribuidora.com.br',
  'syncroos.com.br',
  'firstclassdev.com.br',
  'encrypted-tbn0.gstatic.com',
  'yt3.googleusercontent.com',
  'images.unsplash.com',
  // brand logos hotlinked from partner sites
  'jflalarmes.com.br',
  'falasegura.com.br',
  'distriseg.com.br',
  'claumon.com.br',
  'alphadigi.com.br',
  hostOf(process.env.NEXT_PUBLIC_SYNCRO_URL),
  ...(process.env.NEXT_PUBLIC_IMAGE_HOSTS ?? '').split(',').map((h) => h.trim()),
].filter(Boolean);

// CSP em Report-Only: o navegador só avisa no console, não bloqueia. Rode o site
// uns dias, confira o console e, sem violações, troque o nome do header para
// `Content-Security-Policy`. 'unsafe-inline' em script: o Next injeta scripts
// inline (hidratação, JSON-LD) sem nonce.
const csp = [
  "default-src 'self'",
  // Mapa embutido nas páginas de filial (/lojas/<cidade>).
  "frame-src https://www.google.com https://maps.google.com",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://unpkg.com",
  `img-src 'self' data: blob: https://*.tile.openstreetmap.org https://unpkg.com ${imageHosts.map((h) => `https://${h}`).join(' ')}`,
  "font-src 'self'",
  `connect-src 'self' ${process.env.NEXT_PUBLIC_SYNCRO_URL ?? ''}`.trim(),
  "form-action 'self' https://formsubmit.co",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join('; ');

const securityHeaders = [
  {key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains'},
  {key: 'X-Frame-Options', value: 'DENY'},
  {key: 'X-Content-Type-Options', value: 'nosniff'},
  {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
  {key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()'},
  {key: 'Content-Security-Policy-Report-Only', value: csp},
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{source: '/(.*)', headers: securityHeaders}];
  },
  env: {NEXT_PUBLIC_APP_VERSION: version},
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote images.
  images: {
    // Só no `next dev`: deixa testar a loja contra o Syncro rodando em
    // localhost. O Next 16 recusa otimizar imagem de IP local; em produção a
    // regra continua ligada.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== 'production',
    // 75 = padrão (miniaturas e cartões); 90 = foto grande do produto
    // (components/loja/ProdutoDetalhe.tsx). O Next 16 só aceita o que está aqui.
    qualities: [75, 90],
    // AVIF primeiro (bem menor que WebP); navegador sem AVIF recebe WebP.
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      ...imageHosts.map((hostname) => ({ protocol: 'https' as const, hostname, pathname: '/**' })),
      // Dev only: the Syncro running on localhost over http.
      ...(process.env.NODE_ENV !== 'production'
        ? [{ protocol: 'http' as const, hostname: 'localhost', pathname: '/**' }]
        : []),
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  turbopack: {},
};

export default nextConfig;
