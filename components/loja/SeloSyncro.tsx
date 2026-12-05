import { ArrowUpRight } from "lucide-react";
import { Poppins } from "next/font/google";

// Fonte da logo do Syncro OS (Poppins Bold), só no nome da marca.
const poppins = Poppins({ weight: "700", subsets: ["latin"], display: "swap" });

/**
 * Assinatura do Syncro OS na loja. O catálogo inteiro (produto, foto, oferta,
 * mais vendidos, estoque por filial e o vendedor da vez) sai do Syncro OS, o
 * sistema de gestão da TG — e isso é argumento de venda dos dois lados: o
 * cliente sabe que o estoque é real, e quem visita sabe quem fez.
 *
 * Verde da marca do Syncro (#00bf63) só aqui: o resto da loja é da TG.
 */
const VERDE = "#00bf63";
const SITE_SYNCRO = "https://syncroos.com.br/?utm_source=tgdistribuidora&utm_medium=loja";

// Sem ícone (05/12/2026, decisão do usuário): a marca do Syncro é um mapa em
// rede de traço fino e não fica legível em 14-36 px. O nome na fonte da logo
// basta como assinatura.

function NomeSyncro({ className = "" }: { className?: string }) {
  return (
    <span className={`${poppins.className} tracking-tight whitespace-nowrap ${className}`}>
      <span className="text-neutral-900">Syncro</span> <span style={{ color: VERDE }}>OS</span>
    </span>
  );
}

/**
 * Faixa do topo do catálogo: quem faz a loja e o que isso garante ao cliente.
 * Uma linha só, do tamanho da busca: o cartão com três garantias empurrava a
 * busca para baixo e roubava o topo da página (05/11/2026).
 */
export function CartaoSyncro() {
  return (
    <a
      href={SITE_SYNCRO}
      target="_blank"
      rel="noopener"
      aria-label="Catálogo ao vivo do Syncro OS — conheça o Syncro OS"
      className="group flex items-center gap-3 rounded-2xl bg-white border border-neutral-100 shadow-sm px-3.5 py-2.5 hover:border-neutral-200 transition-colors"
    >
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-sm text-on-surface">
          <span className="relative flex w-1.5 h-1.5 shrink-0">
            <span className="absolute inset-0 rounded-full animate-ping" style={{ background: VERDE, opacity: 0.6 }} />
            <span className="relative w-1.5 h-1.5 rounded-full" style={{ background: VERDE }} />
          </span>
          <span className="truncate">
            Catálogo ao vivo do <NomeSyncro />
          </span>
        </span>
        <span className="block truncate text-xs text-on-surface-variant">
          Estoque, preço e ofertas direto do sistema da TG
        </span>
      </span>
      <ArrowUpRight className="w-4 h-4 shrink-0 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
    </a>
  );
}

/** Selo curto ao lado do título da grade. */
export function SeloViaSyncro() {
  return (
    <a
      href={SITE_SYNCRO}
      target="_blank"
      rel="noopener"
      title="Catálogo, estoque e ofertas fornecidos pelo Syncro OS"
      className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-neutral-500 hover:border-neutral-300 transition-colors"
    >
      Dados ao vivo do <NomeSyncro className="text-[11px]" />
    </a>
  );
}
