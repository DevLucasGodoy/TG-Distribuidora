// Botão de WhatsApp que deixa o visitante escolher a filial antes de abrir a
// conversa (sem isso, todo mundo caía na matriz). <details> nativo: funciona em
// server component, sem JS, e fecha de novo ao clicar no resumo.
import { MessageCircle } from "lucide-react";

import { UNITS, linkWhatsApp } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = {
  texto: string;
  /** Marca da página de origem, vai na mensagem: "home", "guia-x"… */
  origem: string;
  rotulo?: string;
  className?: string;
  /** Abre a lista para cima (botão perto do rodapé ou flutuante). */
  paraCima?: boolean;
};

export default function WhatsAppFiliais({ texto, origem, rotulo = "Falar no WhatsApp", className, paraCima }: Props) {
  return (
    <details className="relative group/wa">
      <summary
        className={cn(
          "list-none [&::-webkit-details-marker]:hidden cursor-pointer inline-flex items-center justify-center gap-2",
          className,
        )}
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        {rotulo || <span className="sr-only">Falar no WhatsApp</span>}
      </summary>
      <ul
        className={cn(
          "absolute z-50 left-0 min-w-56 p-2 rounded-xl bg-white border border-neutral-200 shadow-2xl text-left",
          paraCima ? "bottom-full mb-2" : "top-full mt-2",
        )}
      >
        <li className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">
          Escolha a unidade
        </li>
        {UNITS.map((u) => (
          <li key={u.slug}>
            <a
              href={linkWhatsApp(u.whatsapp, texto, origem)}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2.5 rounded-lg text-sm font-bold text-on-surface hover:bg-surface-container-low hover:text-primary"
            >
              {u.city}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
