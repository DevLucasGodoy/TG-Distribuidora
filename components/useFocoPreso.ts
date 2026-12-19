"use client";

import React from "react";

const FOCAVEIS =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Foco de painel/modal (WCAG 2.4.3): ao abrir, leva o foco para dentro e o
 * prende ali (Tab/Shift+Tab dão a volta); Esc chama `fechar`; ao fechar, o
 * foco volta para quem abriu (o botão da navbar, a foto...).
 */
export function useFocoPreso(
  ref: React.RefObject<HTMLElement | null>,
  aberto: boolean,
  fechar: () => void,
) {
  const fecharRef = React.useRef(fechar);
  React.useEffect(() => {
    fecharRef.current = fechar;
  }, [fechar]);

  React.useEffect(() => {
    if (!aberto) return;
    const quemAbriu = document.activeElement as HTMLElement | null;
    const caixa = ref.current;
    const lista = () => Array.from(caixa?.querySelectorAll<HTMLElement>(FOCAVEIS) ?? []);
    // Espera um quadro: o painel pode estar entrando com animação.
    const t = requestAnimationFrame(() => (lista()[0] ?? caixa)?.focus());

    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        fecharRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const f = lista();
      if (!f.length) return;
      const primeiro = f[0];
      const ultimo = f[f.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    };
    document.addEventListener("keydown", tecla);
    return () => {
      cancelAnimationFrame(t);
      document.removeEventListener("keydown", tecla);
      quemAbriu?.focus?.();
    };
  }, [aberto, ref]);
}
