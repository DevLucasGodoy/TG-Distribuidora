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

const nextConfig: NextConfig = {
  reactStrictMode: true,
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
