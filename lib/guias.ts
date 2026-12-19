// Guias técnicos para instaladores: /guias e /guias/<slug>.
// Conteúdo técnico geral (normas e contas de dimensionamento), sem preço,
// prazo ou condição comercial da TG — isso muda e fica no Syncro/vendedor.
// Guia novo = item novo aqui; página, sitemap e schema saem sozinhos.

export type Secao = { titulo: string; paragrafos: string[]; lista?: string[] };

export type Guia = {
  slug: string;
  titulo: string;
  /** Meta description e chamada do card (até ~160 caracteres). */
  resumo: string;
  /** Data da última revisão do texto (AAAA-MM-DD), vai no schema Article. */
  revisado: string;
  secoes: Secao[];
  /** Termo para a busca do catálogo no fim do guia. */
  busca: string;
  /** Pedaço do nome do departamento no Syncro ("cftv", "alarme"): liga guia e categoria. */
  categoria: string;
  /** Marcas de lib/marcas.ts ligadas ao assunto. */
  marcas: string[];
};

export const GUIAS: Guia[] = [
  {
    slug: "dvr-ou-nvr",
    categoria: "cftv",
    titulo: "DVR ou NVR: qual gravador escolher para cada obra",
    resumo:
      "Diferença entre DVR e NVR, quando cada um compensa e o que conferir antes de fechar o orçamento de CFTV.",
    revisado: "2026-12-19",
    busca: "gravador",
    marcas: ["Hikvision"],
    secoes: [
      {
        titulo: "A diferença em uma frase",
        paragrafos: [
          "O DVR grava câmeras analógicas (HD sobre cabo coaxial ou par trançado com balun). O NVR grava câmeras IP, que mandam o vídeo já digital pela rede.",
          "Muitos DVRs atuais são híbridos: aceitam as analógicas e alguns canais IP extras. Vale conferir na ficha quantos canais IP o modelo libera.",
        ],
      },
      {
        titulo: "Quando o DVR compensa",
        paragrafos: [
          "Reforma de sistema antigo que já tem cabo coaxial passado: troca câmera e gravador e aproveita a infraestrutura.",
        ],
        lista: [
          "Obra com orçamento apertado e poucas câmeras.",
          "Cliente que só precisa de imagem boa para identificar movimento, sem análise inteligente.",
          "Percursos longos de cabo, onde a rede exigiria switch intermediário.",
        ],
      },
      {
        titulo: "Quando o NVR compensa",
        paragrafos: [
          "Obra nova, em que o cabo de rede vai ser passado de qualquer forma.",
        ],
        lista: [
          "Resolução acima de 4 MP, leitura de placa, contagem de pessoas e outros recursos de análise.",
          "Câmeras com PoE: um cabo leva dado e energia, sem fonte em cada ponto.",
          "Sistema que vai crescer: basta pendurar câmera nova num switch.",
        ],
      },
      {
        titulo: "O que conferir na ficha do gravador",
        paragrafos: [],
        lista: [
          "Número de canais e resolução máxima por canal (o gravador pode aceitar 8 MP em poucos canais só).",
          "Compressão H.265/H.265+: ocupa bem menos disco que H.264 na mesma imagem.",
          "Quantas baias de HD e o tamanho máximo de cada uma.",
          "Banda de entrada (Mbps) no NVR: a soma das câmeras tem que caber.",
          "Portas PoE embutidas, se a ideia é dispensar switch.",
        ],
      },
    ],
  },
  {
    slug: "kit-cftv-hd-por-camera",
    categoria: "cftv",
    titulo: "Kit CFTV: quanto de HD por câmera e por quantos dias",
    resumo:
      "Conta simples para dimensionar o HD do gravador pelo número de câmeras, taxa de bits e dias de gravação.",
    revisado: "2026-12-19",
    busca: "hd",
    marcas: ["Hikvision"],
    secoes: [
      {
        titulo: "A conta",
        paragrafos: [
          "Uma câmera gravando sem parar a 1 Mbps ocupa cerca de 10,8 GB por dia (1 Mbps × 86.400 s ÷ 8 ÷ 1.000).",
          "Espaço total (GB) = taxa por câmera (Mbps) × 10,8 × número de câmeras × dias de gravação.",
        ],
      },
      {
        titulo: "Exemplo",
        paragrafos: [
          "8 câmeras a 2 Mbps (valor comum em 2 MP com H.265), 30 dias: 2 × 10,8 × 8 × 30 = 5.184 GB. Um HD de 6 TB cobre com folga.",
          "A taxa real depende da cena e do ajuste: rua movimentada à noite gera mais bits que corredor parado. Confira a taxa configurada no gravador depois de instalar.",
        ],
      },
      {
        titulo: "Como gastar menos disco",
        paragrafos: [],
        lista: [
          "Ativar H.265+ ou equivalente do fabricante.",
          "Gravar por movimento nas câmeras de área pouco usada.",
          "Usar o fluxo extra (menor) para visualização no celular e deixar o principal só para gravação.",
          "Preferir HD próprio para vigilância (feito para gravar 24 horas), não HD de computador.",
        ],
      },
    ],
  },
  {
    slug: "camera-analogica-ou-ip",
    categoria: "cftv",
    titulo: "Câmera analógica HD ou IP: o custo total para o instalador",
    resumo:
      "Comparação de cabo, energia, mão de obra e recursos entre câmeras analógicas HD e câmeras IP.",
    revisado: "2026-12-19",
    busca: "camera",
    marcas: ["Hikvision", "MPT Cabos"],
    secoes: [
      {
        titulo: "Não compare só o preço da câmera",
        paragrafos: [
          "A câmera analógica costuma ser mais barata, mas o custo da obra inclui cabo, conectores, fonte, gravador e horas de instalação. Faça a conta do sistema inteiro.",
        ],
      },
      {
        titulo: "Analógica HD",
        paragrafos: [],
        lista: [
          "Cabo coaxial com alimentação junto, ou par trançado com balun.",
          "Precisa de fonte para as câmeras (central ou uma por ponto).",
          "Instalação conhecida e rápida de configurar: liga e aparece no DVR.",
          "Resolução e recursos de análise mais limitados.",
        ],
      },
      {
        titulo: "IP",
        paragrafos: [],
        lista: [
          "Cabo de rede (UTP Cat5e ou Cat6), até 100 m por lance sem repetidor.",
          "Com PoE, o mesmo cabo alimenta a câmera: some a fonte por ponto.",
          "Cada câmera tem endereço de rede: a configuração pede mais cuidado.",
          "Melhor resolução, áudio, análise de vídeo e expansão mais simples.",
        ],
      },
      {
        titulo: "Regra prática",
        paragrafos: [
          "Já tem coaxial passado e o cliente quer o básico: analógica. Obra nova, mais de 8 câmeras ou necessidade de identificar rosto e placa: IP com PoE.",
        ],
      },
    ],
  },
  {
    slug: "fonte-cabo-e-poe",
    categoria: "fonte",
    titulo: "Como dimensionar fonte, cabo e PoE no CFTV",
    resumo:
      "Quanto de fonte usar, como evitar queda de tensão no cabo e quando o switch PoE dá conta das câmeras.",
    revisado: "2026-12-19",
    busca: "fonte",
    marcas: ["FC Fontes", "MPT Cabos"],
    secoes: [
      {
        titulo: "Fonte 12 V",
        paragrafos: [
          "Some o consumo (A) de todas as câmeras na ficha técnica, contando o infravermelho ligado, que é o pior caso. Escolha uma fonte com 20% a 30% de folga sobre essa soma.",
          "Exemplo: 8 câmeras de 0,5 A = 4 A. Fonte de 5 A atende com folga.",
        ],
      },
      {
        titulo: "Queda de tensão no cabo",
        paragrafos: [
          "Em 12 V, cabo longo e fino derruba a tensão e a câmera reinicia à noite, quando o infravermelho liga. Se o lance for longo, use bitola maior na alimentação ou leve a fonte para perto das câmeras.",
        ],
      },
      {
        titulo: "PoE",
        paragrafos: [
          "O padrão 802.3af entrega até 15,4 W na porta; o 802.3at (PoE+) até 30 W. Câmera comum cabe no af; speed dome e câmera com aquecedor pedem at ou mais.",
          "Some o consumo das câmeras e confira o orçamento PoE total do switch ou do NVR, não só a potência por porta. Respeite os 100 m de cabo por lance.",
        ],
      },
      {
        titulo: "Proteção",
        paragrafos: [],
        lista: [
          "Nobreak no gravador e na fonte evita perder gravação em queda de energia.",
          "Protetor de surto em lances externos longos.",
          "Cabo próprio para área externa onde pega sol e chuva.",
        ],
      },
    ],
  },
  {
    slug: "alarme-com-fio-ou-sem-fio",
    categoria: "alarme",
    titulo: "Central de alarme: com fio, sem fio ou híbrida",
    resumo:
      "Vantagens de cada tipo de central e sensor de alarme, e o que pensar quando o cliente quer monitoramento.",
    revisado: "2026-12-19",
    busca: "alarme",
    marcas: ["JFL"],
    secoes: [
      {
        titulo: "Com fio",
        paragrafos: [],
        lista: [
          "Sensores sem bateria para trocar e sem interferência de rádio.",
          "Pede passagem de cabo: melhor em obra nova ou com tubulação pronta.",
          "Costuma sair mais barato por sensor.",
        ],
      },
      {
        titulo: "Sem fio",
        paragrafos: [],
        lista: [
          "Instalação rápida e limpa, sem quebrar parede.",
          "Sensores com bateria: combine a troca periódica com o cliente.",
          "Alcance cai com paredes e lajes: teste o sinal de cada ponto antes de fixar.",
        ],
      },
      {
        titulo: "Híbrida",
        paragrafos: [
          "A central aceita zonas com fio e sem fio. Dá para cabear o que é fácil e usar rádio onde passar cabo daria trabalho. É a escolha mais comum em reforma.",
        ],
      },
      {
        titulo: "Monitoramento e aviso no celular",
        paragrafos: [
          "Para enviar evento à empresa de monitoramento ou ao aplicativo, a central precisa de comunicador (Ethernet, Wi-Fi ou chip celular). Com chip, o alarme continua avisando mesmo se cortarem a internet do local.",
        ],
      },
    ],
  },
];

export const urlGuia = (g: Pick<Guia, "slug">) => `/guias/${g.slug}`;

const normal = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** O guia fala desta categoria? (nome do departamento contém o termo do guia) */
export const guiaDaCategoria = (g: Guia, nomeCategoria: string) => normal(nomeCategoria).includes(g.categoria);

/** Guias ligados a um produto/categoria/marca, pelo nome e pela marca. */
export function guiasRelacionados({ texto = "", marca }: { texto?: string; marca?: string | null }) {
  const t = normal(texto);
  return GUIAS.filter(
    (g) => (t && (t.includes(g.categoria) || t.includes(normal(g.busca)))) || (marca && g.marcas.some((m) => normal(m) === normal(marca))),
  );
}
