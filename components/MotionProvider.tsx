"use client";

// LazyMotion + `m.*` no lugar de `motion.*`: carrega só o pacote de animação
// (domAnimation, ~15 KB) em vez do Motion inteiro (~34 KB). `strict` quebra o
// build de quem voltar a usar `motion.div`: use `m.div` de "motion/react".
// domAnimation não tem `layout`/`layoutId` nem `drag`; precisou? Troque por domMax.
import { LazyMotion, domAnimation } from "motion/react";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
