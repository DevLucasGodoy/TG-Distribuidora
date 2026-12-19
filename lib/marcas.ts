// Marcas parceiras: fonte única para /marcas (grade) e /marcas/[marca]
// (página de cada marca). Marca nova = item novo aqui.

// `fundo`: a cor do fundo do PRÓPRIO logo (lida nos cantos da imagem). O
// quadro do card usa a mesma cor, e o logo emenda sem aparecer o retângulo.
// `destaque`: sobe a marca para a faixa grande acima da grade.
export type Parceiro = {
  name: string;
  category: string;
  desc: string;
  img: string;
  fundo?: string;
  /** Logo com muita margem no próprio arquivo fica miúdo no quadro: amplia. */
  escala?: number;
  destaque?: boolean;
  /** Imagem é foto (não logo recortado): preenche o quadro, e o cartão ocupa a linha toda. */
  capa?: boolean;
};

export const PARCEIROS: Parceiro[] = [
  {
    name: "Hikvision",
    category: "CFTV",
    desc: "Câmeras IP, DVRs, NVRs, Kits CFTV e acessórios de vigilância em HD.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgh-qqwYJWRq-q444s84sDpykVzn2rDe7Sog&s",
  },
  {
    name: "JFL",
    category: "Alarmes",
    desc: "Centrais de alarme, sensores de presença, sensores sem fio, sirenes e controles.",
    img: "https://jflalarmes.com.br/wp-content/uploads/2024/01/cropped-Favicon.png",
    fundo: "#fdb913",
  },
  {
    name: "AGL",
    category: "Controle de Acesso",
    desc: "Interfones, vídeo porteiros, fechaduras elétricas e kits de porteiro eletrônico.",
    img: "https://yt3.googleusercontent.com/P0E4UMelWJfvAIR0nhdTF50Xw7fGUWVtpUJcabuyCJNV-VzSB-tvBwKVWdufBXmXfEEUpZ7Y=s900-c-k-c0x00ffffff-no-rj",
    escala: 1.25,
  },
  {
    name: "IPEC",
    category: "Alarmes",
    desc: "Centrais de alarme, sensores, controles remotos e carregadores.",
    img: "https://yt3.googleusercontent.com/HoS_6E-4ThHx08h9-80056tIqC_fC9nLGpMSvshFuldlcKzr2t0BzOmllCUtPMbIdrkK6llr=s900-c-k-c0x00ffffff-no-rj",
    escala: 1.6,
  },
  {
    name: "Garen",
    category: "Automatização",
    desc: "Motores para portão, centrais de comando, controles remotos, cremalheiras e fotocélulas.",
    img: "https://alphadigi.com.br/wp-content/uploads/2025/04/garem.jpg",
    fundo: "#ffffff",
    destaque: true,
  },
  {
    name: "Rossi",
    category: "Automatização",
    desc: "Motores de portão, automatizadores residenciais, kits completos e acessórios.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSieVtHvqRxCFt93va20P1pDkHntS_bTCpfIA&s",
    fundo: "#02407d",
    destaque: true,
  },
  {
    name: "MPT Cabos",
    category: "Cabos e Redes",
    desc: "Cabos coaxiais, cabos para CFTV e cabos de rede.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSncYz5grHLKqk1YmA1860ZY4pFj1gbkto7jA&s",
    escala: 1.6,
  },
  {
    name: "FC Fontes",
    category: "Fontes e Energia",
    desc: "Fontes chaveadas, fontes para CFTV e distribuidores de energia.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdOejqWYarPw7Pyx_lhuHILeYmgr7z1DJ73w&s",
    escala: 1.5,
  },
  {
    name: "Inove",
    category: "Acessórios",
    desc: "Hastes de aterramento, bases e suportes para sistemas de segurança.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfnSK6CmlvtYC2XF1imDSjZFpHmt0Oj9n9YA&s",
    fundo: "#2b2b2b",
  },
  {
    name: "Condutti",
    category: "Cabos e Redes",
    desc: "Distribuição de fios e cabos especiais para setores de segurança eletrônica.",
    img: "https://falasegura.com.br/content/images/2025/08/Condutti_logo-baixa-1024x724.jpg",
    fundo: "#4fba49",
    escala: 1.6,
  },
  {
    name: "Continente Motores",
    category: "Automatização",
    desc: "Automatizadores e soluções de segurança para aplicações industriais.",
    img: "https://distriseg.com.br/wp-content/uploads/2025/04/logo-continente-alarmes-sensores-eletrificadores-automacao-distriseg.png",
  },
  {
    name: "Trava Tec",
    category: "Controle de Acesso",
    desc: "Travas elétricas, fechos magnéticos e acessórios para portas.",
    img: "https://claumon.com.br/wp-content/uploads/2021/10/logo-travatec.jpg",
    escala: 1.8,
  },
  {
    name: "Confiseg",
    category: "Acessórios",
    desc: "Hastes industriais, hastes de cantoneira, hastes convencionais e hastes meia lua.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXJxonIW_nvQuRnxFfL23ONcIN1-obJ7sEDQ&s",
  },
  {
    name: "Líder",
    category: "Alarmes",
    desc: "Interfonia, porteiros, alarmes, sensores e cercas elétricas.",
    // Logo enviado pela TG em 04/12/2026 (o da busca do Google estava errado).
    img: "/marcas/lider-logo.webp",
    fundo: "#042468",
  },
  {
    name: "Movimento",
    category: "Automatização",
    desc: "Automatizadores para portão e peças, acessórios especializados.",
    img: "",
  },
  {
    name: "Cortseg",
    category: "Proteção Perimetral",
    desc: "Concertinas e soluções de proteção perimetral para segurança de perímetro.",
    img: "/marcas/cortseg.webp",
    fundo: "#d1d4d5",
    destaque: true,
    capa: true,
  },
  {
    name: "Vertys",
    category: "Fontes e Energia",
    desc: "Energia solar fotovoltaica: painéis, inversores e kits completos.",
    img: "/marcas/vertys.png",
    fundo: "#0f1e7b",
    escala: 2.2,
  },
  {
    name: "Nuvia",
    category: "Climatização",
    desc: "Ar-condicionado split inverter de 9.000 a 24.000 BTUs.",
    img: "/marcas/nuvia.webp",
    fundo: "#000000",
  },
];

/** "Continente Motores" → "continente-motores", "Líder" → "lider". */
export const slugMarca = (nome: string) =>
  nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const urlMarca = (nome: string) => `/marcas/${slugMarca(nome)}`;

const normal = (s: string) => slugMarca(s);

/**
 * Produtos da marca no Syncro: busca pelo nome e fica só com o que tem o
 * campo `marca` igual (a busca é texto livre e traz item que só cita o nome).
 * `null` = Syncro fora do ar ou não configurado: quem chama NÃO deve tratar
 * como "marca sem produto" (senão um apagão do Syncro tira as marcas do Google).
 */
export async function produtosDaMarca(nome: string) {
  const { buscarVitrine, lojaConfigurada } = await import("@/lib/vitrine");
  if (!lojaConfigurada) return null;
  try {
    const r = await buscarVitrine({ q: nome, limit: 48 });
    const itens = r.itens.filter((i) => i.marca && normal(i.marca) === normal(nome)).slice(0, 24);
    return { itens, formatoPreco: r.formatoPreco };
  } catch {
    return null;
  }
}

/** Parceiro cadastrado com este nome de marca (o Syncro escreve como quiser). */
export const parceiroDe = (nome?: string | null) =>
  nome ? PARCEIROS.find((p) => slugMarca(p.name) === slugMarca(nome)) : undefined;

/** Schema Brand com @id estável: o mesmo nó em /marcas, /marcas/<x> e no produto. */
export const brandSchema = (nome: string, siteUrl: string) => ({
  "@type": "Brand",
  "@id": `${siteUrl}${urlMarca(nome)}#marca`,
  name: nome,
});
