"use client";

// Carrossel de depoimentos da home: a única parte com estado da página, por
// isso separada — o resto da home é server component.

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { m, AnimatePresence, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  ShieldCheck,
  MapPin,
  PhoneCall,
  Clock,
  Building2,
  Menu,
  X,
  Send,
  Globe,
  Shield,
  ChevronLeft,
  ChevronRight,
  Quote,
  MessageCircle,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FaixaMaisVendidos } from "@/components/loja/GaleriaCircular";
import { Reveal, Stagger, StaggerItem, CountUp } from "@/components/Motion";

export default function Depoimentos() {
  const testimonials = [
    {
      id: 1,
      name: "Mauro Silva",
      role: "Cliente · Dourados",
      text: "Excelente atendimento na TG Distribuidora de Dourados! Precisei de equipamentos de segurança eletrônica com urgência e encontrei tudo com pronta entrega e preço de atacado. A equipe foi muito atenciosa e me ajudou a escolher os produtos ideais para minha instalação. Ótima opção para quem procura distribuidora de segurança eletrônica em Dourados, com variedade, qualidade e agilidade. Com certeza voltarei a comprar e recomendo para outros instaladores e profissionais da área!",
    },
    {
      id: 2,
      name: "Francisco Freitas",
      role: "Avaliação Google",
      text: "Atendimento excelente, ambiente agradável, bom estacionamento, prestação de serviço rápida.",
    },
    {
      id: 3,
      name: "Igor Gomes",
      role: "Avaliação Google",
      text: "Ótimo atendimento. Tudo para segurança patrimonial.",
    },
    {
      id: 4,
      name: "William Lara",
      role: "Avaliação Google",
      text: "Ótimo atendimento, melhores preços de concertina, cerca elétrica e alarmes da região.",
    },
    {
      id: 5,
      name: "Carlos Eduardo Miranda Pereira",
      role: "Avaliação Google",
      text: "Excelente produtos de primeira linha. Hikvision, Garen e movimento.",
    },
    {
      id: 6,
      name: "Steno Bernobic",
      role: "Avaliação Google",
      text: "Bom atendimento, produto excelente, bons preços. Facilidades em pagamento.",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = React.useState(0);
  // Direção da troca: define de que lado o depoimento entra e sai.
  const [direction, setDirection] = React.useState(1);
  const [autoPlay, setAutoPlay] = React.useState(true);

  const goTo = React.useCallback(
    (index: number, dir: number) => {
      setDirection(dir);
      setCurrentTestimonial(
        (index + testimonials.length) % testimonials.length,
      );
    },
    [testimonials.length],
  );

  const nextTestimonial = () => goTo(currentTestimonial + 1, 1);
  const prevTestimonial = () => goTo(currentTestimonial - 1, -1);

  // Avanço automático, pausado com o cursor ou o foco do teclado no carrossel
  // e desligado para quem pede menos movimento (WCAG 2.2.2).
  const reduzir = useReducedMotion();
  React.useEffect(() => {
    if (!autoPlay || reduzir) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [autoPlay, reduzir, testimonials.length]);

  return (
    <section className="py-14 md:py-24 bg-surface-container-high overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="text-center mb-10 md:mb-16">
          <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
            Depoimentos
          </span>
          <h2 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-on-surface">
            Vozes de Quem Confia
          </h2>
        </Reveal>

        {/* O avanço automático pausa enquanto o cursor está sobre o bloco. */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setAutoPlay(false)}
          onMouseLeave={() => setAutoPlay(true)}
          onFocus={() => setAutoPlay(false)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setAutoPlay(true);
          }}
        >
          {/* No celular as setas sairiam por cima do texto: viram uma
              linha de controles abaixo, junto dos indicadores. */}
          <div className="hidden md:block absolute top-1/2 -left-16 -translate-y-1/2 z-20">
            <button
              onClick={prevTestimonial}
              aria-label="Depoimento anterior"
              className="p-3 rounded-full bg-white shadow-xl text-primary hover:bg-primary hover:text-white transition-all active:scale-90 border border-neutral-100"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="hidden md:block absolute top-1/2 -right-16 -translate-y-1/2 z-20">
            <button
              onClick={nextTestimonial}
              aria-label="Próximo depoimento"
              className="p-3 rounded-full bg-white shadow-xl text-primary hover:bg-primary hover:text-white transition-all active:scale-90 border border-neutral-100"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="bg-white rounded-2xl md:rounded-3xl p-6 sm:p-10 md:p-16 shadow-2xl shadow-neutral-200/50 border border-neutral-100 relative">
            <div className="absolute top-6 right-6 md:top-8 md:right-8 text-primary/10">
              <Quote className="w-20 h-20 md:w-32 md:h-32 rotate-180" />
            </div>

            <div className="relative z-10">
              {/* mode="wait": o depoimento anterior sai antes do próximo entrar,
                  e a direção acompanha o botão clicado. */}
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <m.div
                  key={currentTestimonial}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                <p className="text-base sm:text-lg md:text-2xl text-on-surface-variant font-body leading-relaxed mb-8 md:mb-10 italic">
                  &quot;{testimonials[currentTestimonial].text}&quot;
                </p>

                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full border-2 border-primary/20 bg-primary/10 text-primary font-headline font-bold text-xl uppercase shrink-0">
                    {testimonials[currentTestimonial].name
                      .split(" ")
                      .slice(0, 2)
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-lg text-on-surface leading-tight">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <p className="text-sm text-primary font-bold font-label uppercase tracking-widest">
                      {testimonials[currentTestimonial].role}
                    </p>
                  </div>
                </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8 md:mt-12">
            <button
              onClick={prevTestimonial}
              aria-label="Depoimento anterior"
              className="tap-target md:hidden p-2.5 rounded-full bg-white shadow-lg text-primary active:scale-90 border border-neutral-100 flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex justify-center gap-1">
              {testimonials.map((_, i) => (
                // O botão tem 40px de altura para o toque; o traço visível
                // é o <span> interno.
                <button
                  key={i}
                  aria-label={`Ver depoimento ${i + 1}`}
                  aria-current={i === currentTestimonial}
                  onClick={() => goTo(i, i > currentTestimonial ? 1 : -1)}
                  className="group h-10 px-1.5 flex items-center"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 group-hover:bg-primary/60 ${i === currentTestimonial ? "w-10 md:w-12 bg-primary" : "w-2 bg-neutral-300"}`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              aria-label="Próximo depoimento"
              className="tap-target md:hidden p-2.5 rounded-full bg-white shadow-lg text-primary active:scale-90 border border-neutral-100 flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
