# Changelog

## [2.6.1] — 2026-12-19

### Ajustes

- Páginas das lojas: botão "Como chegar" e mapa da unidade.
- Selo "Revenda autorizada · Nota fiscal · Garantia de fábrica" na home e no catálogo.
- Dados para o Google: produto disponível para retirada nas filiais.
- Código sem avisos do verificador (lint).

## [2.6.0] — 2026-12-19

### Novidades

- Página /lojas com as quatro unidades; "Lojas" e "Guias" no menu.
- Botões de WhatsApp (home, guias, busca sem resultado, rodapé) pedem a unidade antes de abrir a conversa. Novo botão flutuante de WhatsApp.
- A mensagem do WhatsApp diz de que página o cliente veio (ex.: [home], [guia-dvr-ou-nvr]).

### Ajustes

- Página do produto: trilha leva à página da categoria, marca com link e guias relacionados.
- Guias levam à página da categoria; categorias e marcas listam os guias do assunto.
- Dados para o Google: empresa ligada às filiais, marcas com identificador único, atendimento em MS.
- Horário e telefones vêm de uma única fonte em todo o site.
- Textos de Sobre, Contato e Marcas reescritos em linguagem direta.

## [2.5.0] — 2026-12-19

### Novidades

- Seção Guias para Instaladores (/guias) com 5 guias: DVR ou NVR, HD por câmera, câmera analógica ou IP, fonte/cabo/PoE e alarme com fio ou sem fio. Cada guia leva ao catálogo, às marcas e ao WhatsApp. Link no rodapé.

## [2.4.0] — 2026-12-19

### Novidades

- Página própria para cada categoria do catálogo (ex.: /produtos/categoria/12-cftv), com produtos, subcategorias e links para as unidades. Categorias pequenas ficam fora do Google.
- Páginas de filial listam as categorias disponíveis.

### Ajustes

- Página de marca mostra só produtos daquela marca; sem produto, oferece WhatsApp por filial e sai do Google.
- Lista de orçamento lembra a filial escolhida e explica o que falta quando a filial não foi escolhida.
- Busca sem resultado oferece WhatsApp com o termo procurado.
- Home: botões "Montar orçamento" e "Falar no WhatsApp". WhatsApp das unidades clicável na home e no contato.
- Endereços e telefones da home e do contato vêm da mesma fonte do restante do site.

## [2.3.2] — 2026-12-19

### Ajustes

- Rodapé: link "É instalador ou revenda? Seja parceiro TG", que abre o contato com o assunto Nova Parceria já escolhido.
- Títulos de Contato e Marcas dizem o que a página oferece (contato e unidades em MS; marcas de segurança eletrônica no atacado).
- Botões visíveis no modo Alto Contraste do Windows.
- Dados para o Google: unidades marcadas como atacado, cada uma atendendo a sua cidade.

## [2.3.1] — 2026-12-19

### Ajustes

- Site mais rápido no celular: menos JavaScript de animação e páginas Início e Sobre montadas no servidor. A foto principal da home aparece em cerca de 1,7 s (antes 3,1 s) e a loja responde mais rápido ao toque.
- Filtro de categorias em Marcas sem a animação de deslize.

## [2.3.0] — 2026-12-19

### Novidades

- Página própria para cada marca parceira (Hikvision, JFL, Garen, Rossi e as demais), com os produtos da marca no catálogo e links para as unidades.

### Correções

- Dados para o Google sem trilha duplicada nas páginas de produto.

## [2.2.1] — 2026-12-19

### Ajustes

- Home: botão "Entrar em Contato" virou link de verdade (abre em nova aba, o Google segue).
- Home: depoimentos param de passar sozinhos quando o teclado está neles ou quando o sistema pede menos movimento.
- Home: cartão sobre a foto principal mais leve no celular.

## [2.2.0] — 2026-12-19

### Novidades

- Política de Privacidade (LGPD), com link no rodapé e aviso no formulário de contato.
- Arquivo /llms.txt para assistentes de IA (ChatGPT, Perplexity, Gemini) citarem a TG com dados corretos.
- Página de erro 404 própria, com busca e atalhos para a loja e o contato.

### Ajustes

- Formulário de contato: campos ligados aos rótulos, preenchimento automático, foco visível no teclado, proteção contra spam e aviso de sucesso lido pelo leitor de tela.
- Fotos otimizadas em AVIF quando o navegador aceita.
- Cor da barra do navegador no celular e ícone ao salvar o site na tela inicial.
- Dados para o Google: busca do site, produto mais completo (condição, vendedor, últimas unidades) e sitemap mais limpo.

## [2.1.0] — 2026-12-19

### Novidades

- Página própria para cada unidade: Dourados, Campo Grande, Ponta Porã e Três Lagoas, com endereço, telefone, WhatsApp, horário e foto da loja.
- Os nomes das cidades no rodapé levam para a página da unidade.

## [2.0.5] — 2026-12-19

### Ajustes

- Loja: fotos dos primeiros produtos aparecem sem esperar o carregamento da página.
- Loja: ofertas, novidades e categorias já chegam junto com a página.
- Galeria de destaques mais leve no celular.
- Navegação por teclado: lista de orçamento, foto ampliada e menu do celular prendem o foco e fecham com Esc; novo atalho "Pular para o conteúdo".

## [2.0.4] — 2026-12-19

### Correções

- Atualizado o Next.js e dependências com falhas de segurança conhecidas.
- Site passa a enviar cabeçalhos de segurança (HTTPS obrigatório, proteção contra clickjacking e afins).

## [2.0.3] — 2026-12-19

### Ajustes

- Catálogo: título e mais vendidos já chegam na página, visíveis ao Google antes do JavaScript.
- Sitemap passa a listar todas as páginas de produto.
- Imagem de compartilhamento (WhatsApp, redes) em todas as páginas.
- Página de contato entrega menu e rodapé no HTML.
- Foto principal da home aparece mais rápido.

## [2.0.2] — 2026-12-19

### Ajustes

- Textos do site não citam mais Intelbras e Dahua.
- Novo número de WhatsApp no rodapé e na unidade de Dourados: (67) 99238-1330.

## [2.0.1] — 2026-12-02

### Ajustes

- Versão do app exibida no rodapé.
