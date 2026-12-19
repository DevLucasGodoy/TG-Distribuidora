# CLAUDE.md

Guidance for Claude Code when working in this repo.

## What this is

Institutional website for **TG Distribuidora**, an electronic-security distributor in
Mato Grosso do Sul, Brazil (authorized Hikvision reseller — Intelbras and Dahua were dropped in 2026, do not mention them; units in
Dourados, Campo Grande, Ponta Porã, Três Lagoas). Marketing site — no app backend.
UI copy is **pt-BR**.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript 5 (strict)
- Tailwind CSS 4 via `@tailwindcss/postcss` (no `tailwind.config` — theme tokens live in `app/globals.css`)
- Motion (`motion/react`) for animation; `transpilePackages: ['motion']` in `next.config.ts`
- Leaflet + React Leaflet for the contact-page map
- lucide-react icons; Inter + Manrope fonts via `next/font`
- Contact form posts to FormSubmit (`formsubmit.co`) — there is no API route

## Commands

```bash
npm run dev      # dev server (Turbopack)
npm run build    # production build — run this to verify changes compile + prerender
npm run lint     # eslint
```

Always run `npm run build` after non-trivial changes: pages are statically prerendered,
so client-only mistakes (see gotchas) fail the build, not just runtime.

## Conventions

- Import alias `@/*` → project root (e.g. `@/components/Navbar`, `@/lib/utils`).
- `cn()` from `@/lib/utils` for className merging (clsx + tailwind-merge).
- Pages are client components (`"use client"`) because they use Motion and hooks.
- Match the existing file's Tailwind token vocabulary (`bg-surface`, `text-on-surface`,
  `text-primary`, etc.) — these are custom theme tokens, not stock Tailwind colors.
  **Todo token precisa estar declarado no bloco `@theme` de `app/globals.css`.** Sem
  `tailwind.config`, uma classe cujo token não existe é descartada em silêncio: sem erro,
  sem aviso, o estilo simplesmente não aparece. Ao inventar `bg-algo-novo`, declare
  `--color-algo-novo` antes. Para conferir se uma classe está viva:
  `grep -r "\.bg-algo-novo" .next/static --include=*.css` depois de um build.
- Page data (brands, units, testimonials) is hardcoded as in-file arrays. Edit the array in
  the relevant page/component. **Exceção: o catálogo** — ver "Loja (/produtos)" abaixo.

## Loja (/produtos)

O catálogo vem da vitrine do **Syncro** (o sistema que lê o WinThor da TG), não de array
local. Desenho adaptado do Vercel Commerce (github.com/vercel/commerce, MIT): categorias na
coluna, grade, busca, página do produto com galeria, e **lista de orçamento** no lugar do
carrinho — a TG não vende pelo site; a lista vai para o WhatsApp do vendedor da vez na
filial que o visitante escolher.

- `lib/vitrine.ts` — única porta para o Syncro (tipos, fetch, formatação, slug da URL).
- `app/produtos/page.tsx` — catálogo, client, busca do navegador (`?q`, `?depto`, `?secao`).
- `app/produtos/[produto]/page.tsx` — server component (SEO + schema `Product`), cache de
  5 min. URL `/produtos/<código>-<slug>`; só o código importa.
- `components/loja/ListaOrcamento.tsx` — provider (montado no `app/layout.tsx`), painel
  lateral e botão da navbar. Guarda em `localStorage`; teto de 50 itens (o Syncro recusa mais).
- Preço, estoque e o que aparece são decididos no Syncro, sem deploy aqui. Preço `null` →
  "Consulte o preço". O preço a prazo é **acréscimo**: nunca riscar nem escrever "de/por".
  Estoque sai só em faixa (em estoque / últimas unidades / sem estoque), nunca número.
- Env: `NEXT_PUBLIC_SYNCRO_URL` + `NEXT_PUBLIC_SYNCRO_CHAVE` (ver `.env.example`). A chave é
  pública por desenho, presa ao domínio cadastrado no Syncro — `localhost` só funciona com
  uma chave cadastrada para `http://localhost:<porta>`. Sem as duas, a loja diz
  "catálogo indisponível" e o resto do site segue.
- O WhatsApp abre numa janela aberta **dentro do clique**, antes do `await`: depois dele o
  navegador do celular trata como pop-up e bloqueia.

## Gotchas (learned the hard way)

- **`useSearchParams()` needs a `<Suspense>` boundary.** Next 16 fails the static build
  otherwise. Pattern: extract the part that reads search params into a child component and
  wrap it in `<Suspense>`. See `app/produtos/page.tsx` and `app/contato/page.tsx`.
- **Leaflet must be client-only.** `InteractiveMap` is imported with
  `dynamic(() => import(...), { ssr: false })`. Don't import Leaflet at module top level in
  a server-rendered path.
- **SWC native binding errors** (`getBindingsSync is not a function`) or a stale
  `.next` after a Next upgrade → clean reinstall: remove `node_modules` and `.next`,
  then `npm install`. `npm audit fix --force` will try to downgrade Next — do **not** run it.
- **`next-env.d.ts` churns.** Its import path flips between `.next/types` (after build) and
  `.next/dev/types` (after dev). Harmless; don't fight it.
- **Images:** `next.config.ts` uses an explicit host allowlist (`imageHosts`) — `hostname: '**'`
  made `/_next/image` an open proxy. New hotlinked image host? Add it to `imageHosts`.
  Product photos from the Syncro need their host in `NEXT_PUBLIC_IMAGE_HOSTS` (comma-separated).

## SEO / AEO

- `lib/seo.ts` — **fonte única** de URL, descrição, unidades (endereço, telefone,
  coordenadas), marcas e dos builders de JSON-LD. Mudou endereço/telefone/horário?
  Muda aqui e o dado estruturado acompanha.
- `app/robots.ts` → /robots.txt · `app/sitemap.ts` → /sitemap.xml (metadata routes do
  Next). **Não** crie `public/robots.txt` / `public/sitemap.xml` — o arquivo estático
  venceria a rota. Página nova? Registre em `ROUTES` no `app/sitemap.ts`.
- Nunca use `Disallow: /_next/` no robots: as páginas são client components e o
  Googlebot precisa do JS para enxergar o conteúdo.
- **Metadata por rota:** as páginas são `"use client"` e por isso não podem exportar
  `metadata`. O padrão aqui é um `layout.tsx` server component na pasta da rota
  (`app/produtos/layout.tsx` etc.) exportando `metadata` + o `<script
  type="application/ld+json">`. Copie um existente ao criar página nova.
- O layout raiz define `title.template = '%s | TG Distribuidora'`; páginas com
  identidade própria usam `title: { absolute: '...' }` (ver `app/first-class-dev`).
- JSON-LD fica no `<body>`, não em um `<head>` manual (App Router não suporta).
- **FAQ:** a lista `FAQ` em `lib/seo.ts` alimenta ao mesmo tempo o acordeão visível
  (`components/FaqSection.tsx`, em `/contato`) e o schema `FAQPage`. Nunca acrescente
  pergunta ao schema sem que ela apareça na tela — o Google penaliza. `FaqSection` usa
  import estático (não `dynamic`/`ssr: false`) e mantém as respostas montadas com altura
  colapsada, para o texto sair no HTML pré-renderizado.

## Responsivo / escala mobile

- **A raiz encolhe no celular** (`app/globals.css`, `@layer base`): 14px até 479px,
  15px até 767px, 16px do md pra cima. Como as utilidades do Tailwind são em rem,
  texto **e** espaçamento diminuem juntos — é o botão de "zoom" do site. Quer a
  página inteira mais compacta no telefone? Mexa aí, não classe por classe.
- Por isso `input`, `select` e `textarea` levam `font-size: 16px` fixo no mobile:
  abaixo disso o Safari do iPhone dá zoom ao focar o campo.
- Padding de container é `px-5 sm:px-6 lg:px-8` (não `px-8` seco) e as seções usam
  `py-14 md:py-24` / `py-16 md:py-32`. Siga esse par ao criar seção nova.
- `body { overflow-x: clip }` segura os halos decorativos que passam da borda —
  `clip` e não `hidden`, senão o `position: sticky` da barra de filtros quebra.
- `.tap-target` força 44×44px em controle de ícone no mobile (hambúrguer, setas do
  carrossel, sociais, voltar-ao-topo). Não use em pílula de filtro nem em bullet de
  paginação — nesses, aumente a área com padding no botão e deixe o traço num `span`.

## Animação

- **LazyMotion**: `components/MotionProvider.tsx` (no layout raiz) carrega só `domAnimation`, em modo `strict`. Use `m.div` (de `motion/react`, ou `motion/react-m` em server component), **nunca `motion.div`** — quebra em runtime. `layout`/`layoutId`/`drag` não estão no pacote.
- `components/Motion.tsx` — primitivas compartilhadas: `Reveal` (entra ao aparecer na
  viewport), `Stagger` + `StaggerItem` (entrada escalonada, `lift` faz o hover),
  `CountUp` (números que contam, aceita "15+", "3k+", "24/7"), `Parallax` e
  `ScrollProgress` (barra de leitura, montada dentro do `Navbar`). **Use estas peças
  em vez de repetir `initial/animate` solto** — todas honram `prefers-reduced-motion`.
- Efeito decorativo puro é CSS em `app/globals.css`: `.animate-float`,
  `.animate-gradient-pan`, `.animate-shimmer` (precisa de `overflow-hidden` no pai),
  `.animate-pulse-ring`, `.animate-marquee` (conteúdo duplicado 2×), `.hover-lift`,
  `.link-underline`. O bloco `@media (prefers-reduced-motion: reduce)` no fim do
  arquivo desliga todas — acrescentou animação nova ali? Registre no bloco também.
- `CountUp` serve o número **zerado** no HTML e corrige no efeito, de propósito: é o
  mesmo markup com ou sem `prefers-reduced-motion`, então não diverge na hidratação.

## Files worth knowing

- `app/layout.tsx` — metadata, OpenGraph, fonts. `NEXT_PUBLIC_SITE_URL` overrides the base URL.
- `components/Footer.tsx` — rodapé: faixa de CTA (WhatsApp/telefone), navegação, contato,
  cards de unidade e botão "voltar ao topo". As unidades vêm de `UNITS` em `lib/seo.ts`
  (não duplique endereço/telefone aqui); telefone E.164 é formatado por `formatPhone`.
- `app/page.tsx` — home; testimonials carousel array lives here.
- `app/lojas/[cidade]/page.tsx` — página de cada filial (SEO local), gerada de `UNITS` em `lib/seo.ts` (`slug`, `img`, `resumo`). Filial nova = item novo em `UNITS`; página, sitemap e schema saem sozinhos.
- `app/llms.txt/route.ts` → /llms.txt, `app/privacidade/page.tsx`, `app/not-found.tsx`. A política descreve só o que o site faz (FormSubmit, lista no localStorage, sem cookies de rastreamento): mudou isso, atualize a política.
- `lib/guias.ts` — `GUIAS` alimenta `/guias` e `/guias/[slug]` (schema Article, sitemap, llms.txt). Guia novo = item novo no array. Só conteúdo técnico geral: nada de preço, prazo ou condição comercial.
- `lib/marcas.ts` — `PARCEIROS` (logo, categoria, descrição) alimenta `/marcas` e `/marcas/[marca]`. **JSON-LD de seção vai no `page.tsx`, não no `layout.tsx`**: o layout embrulha as rotas filhas e o schema vazaria (trilha duplicada em produto e marca).
- `old/` — legacy PHP/CodeIgniter site, reference only. Do not edit.

## Notes

- Env vars (ambas opcionais, ambas em `.env.example`): `NEXT_PUBLIC_SITE_URL` (URL canônica,
  usada por metadata/robots/sitemap) e `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (código do
  Google Search Console). As vars antigas de AI Studio (`GEMINI_API_KEY`, `APP_URL`) foram
  removidas — o app nunca as usou.
- Deploy target is `output: 'standalone'`.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
- `components/WhatsAppFiliais.tsx` — botão de WhatsApp que abre a escolha da filial (`<details>` nativo, funciona em server component). Use em vez de link fixo para a matriz. Todo link wa.me sai de `linkWhatsApp(e164, texto, origem)` em `lib/seo.ts`; a `origem` ("home", "guia-x", "busca") vai na mensagem entre colchetes e é o rastreio de onde o cliente veio — não remova.
- `app/lojas/page.tsx` — índice das unidades; trilha das filiais é Lojas › cidade.
