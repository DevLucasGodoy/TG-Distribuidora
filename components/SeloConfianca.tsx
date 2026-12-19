// Faixa curta de confiança (home e catálogo). Só o que o site já afirma em
// outros lugares: revenda autorizada (lib/seo), nota fiscal e garantia de
// fábrica (página do produto).
import { BadgeCheck, FileText, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

const SELOS = [
  { Icone: BadgeCheck, texto: "Revenda autorizada" },
  { Icone: FileText, texto: "Nota fiscal" },
  { Icone: ShieldCheck, texto: "Garantia de fábrica" },
];

export default function SeloConfianca({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-on-surface-variant", className)}>
      {SELOS.map(({ Icone, texto }) => (
        <li key={texto} className="inline-flex items-center gap-1.5">
          <Icone className="w-4 h-4 text-primary" aria-hidden="true" />
          {texto}
        </li>
      ))}
    </ul>
  );
}
