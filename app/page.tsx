import SeloConfianca from "@/components/SeloConfianca";
import WhatsAppFiliais from "@/components/WhatsAppFiliais";
import React from "react";
import Image from "next/image";
import Link from "next/link";
// m de "motion/react-m": versão que pode ser usada em server component.
import * as m from "motion/react-m";
import Depoimentos from "@/components/Depoimentos";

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
import { HORARIO_TEXTO, UNITS, formatPhone, linkWhatsApp, mapsUnidade } from "@/lib/seo";

export default function HomePage() {
  // Unidades vêm de lib/seo.ts (fonte única de endereço e telefone).
  const locations = UNITS.map((u) => ({
    name: u.city,
    type: u.tipo.toUpperCase(),
    address: u.street,
    mapsUrl: mapsUnidade(u),
    phone: formatPhone(u.phone),
    phone2: u.phone2 ? formatPhone(u.phone2) : "",
    whatsapp: formatPhone(u.whatsapp),
    waUrl: linkWhatsApp(u.whatsapp, `Olá! Vim pelo site e quero falar com a unidade de ${u.city}.`, "home-unidades"),
    hours: HORARIO_TEXTO,
    img: u.img,
  }));


  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <Navbar />

      <main id="conteudo" className="pt-16">
        {/* Hero Section — empilhado até o lg; lado a lado só no desktop */}
        <section className="relative lg:min-h-[800px] flex items-center overflow-hidden bg-surface py-8 md:py-12 lg:py-0">
          {/* Halos decorativos que respiram atrás do conteúdo */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-secondary/5 rounded-full blur-3xl animate-float pointer-events-none"
            style={{ animationDelay: "-3s" }}
          />

          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            <Stagger
              className="lg:col-span-6 z-10 text-center lg:text-left"
              step={0.12}
            >
              <StaggerItem>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container mb-6">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest font-label">
                    Distribuidora em Mato Grosso do Sul
                  </span>
                </div>
              </StaggerItem>
              <StaggerItem>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-headline font-extrabold tracking-tighter text-on-surface mb-6 leading-[0.95]">
                  Tudo em <br />
                  <span className="text-primary">Segurança Eletrônica</span>{" "}
                  para quem instala.
                </h1>
              </StaggerItem>
              <StaggerItem>
                <p className="text-base sm:text-lg md:text-xl text-on-surface-variant max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed font-body">
                  CFTV, alarmes, controle de acesso, portões automáticos, cabos e
                  energia solar. Revenda autorizada Hikvision,
                  com pronta entrega em quatro unidades no estado.
                </p>
                <SeloConfianca className="justify-center lg:justify-start -mt-4 mb-10" />
              </StaggerItem>
              <StaggerItem className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start">
                <Link
                  href="/produtos"
                  className="px-8 py-4 bg-primary text-white rounded-lg font-bold text-lg shadow-xl shadow-primary/20 hover:opacity-90 transition-all flex items-center justify-center gap-2"
                >
                  Montar orçamento
                  <ArrowRight className="w-5 h-5" />
                </Link>
                {/* Instalador prefere WhatsApp a formulário; escolhe a filial antes. */}
                <WhatsAppFiliais
                  texto="Olá! Vim pelo site da TG e quero um orçamento."
                  origem="home"
                  className="hover-lift w-full px-8 py-4 border border-outline-variant text-primary rounded-lg font-bold text-lg hover:bg-surface-container-low hover:border-primary transition-colors"
                />
              </StaggerItem>
            </Stagger>

            <m.div
              // Sem fade: a foto é o LCP e opacity 0 segurava a pintura até a hidratação.
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative h-[300px] sm:h-[380px] md:h-[440px] lg:h-[600px] w-full max-w-3xl mx-auto lg:max-w-none"
            >
              {/* Empilhado: foto na largura toda, cartão sobreposto no pé.
                  Desktop: foto recuada à direita, cartão saindo pela esquerda. */}
              <div className="absolute top-0 inset-x-0 h-[82%] lg:top-10 lg:left-auto lg:right-0 lg:w-[80%] lg:h-[80%] rounded-2xl overflow-hidden shadow-2xl z-0">
                <Image
                  alt="Equipe da TG Distribuidora"
                  className="w-full h-full object-cover"
                  src="/sobre/equipe.webp"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                  style={{ objectPosition: "center 62%" }}
                  priority
                />
              </div>
              <m.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-0 left-3 sm:left-6 lg:left-0 w-[88%] sm:w-[60%] lg:w-[70%] p-4 sm:p-6 bg-white/95 md:bg-white/80 md:backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl z-20 animate-float text-left"
              >
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <MapPin className="w-5 h-5" />
                  <span className="font-bold tracking-tighter font-headline uppercase text-sm">
                    4 unidades no MS
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-black font-headline text-on-surface mb-2 leading-none">
                  Orçamento pelo WhatsApp
                </h3>
                <p className="text-xs md:text-sm text-on-surface-variant font-body">
                  Monte a lista no catálogo e um vendedor da unidade mais perto
                  responde com preço e prazo.
                </p>
              </m.div>
            </m.div>
          </div>
        </section>

        <FaixaMaisVendidos />

        {/* Locations Section */}
        <section className="py-14 md:py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-16 gap-6">
              <div>
                <h2 className="text-4xl font-headline font-black tracking-tighter mb-4">
                  Presença Estratégica
                </h2>
                <p className="text-on-surface-variant max-w-md">
                  Nossa rede logística abrange todo o MS para garantir
                  atendimento rápido e suporte técnico em quatro hubs
                  principais.
                </p>
              </div>
              <div className="h-[2px] flex-grow bg-neutral-200 mx-8 hidden md:block mb-4"></div>
              <m.div
                whileHover={{ rotate: 12, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                aria-hidden="true"
                className="hidden md:flex p-4 bg-white rounded-full items-center justify-center shadow-sm"
              >
                <MapPin className="text-primary w-6 h-6" />
              </m.div>
            </Reveal>

            <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {locations.map((loc, i) => (
                <StaggerItem
                  key={i}
                  lift={8}
                  className="group relative bg-white p-6 rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl hover:shadow-neutral-200/60 transition-shadow duration-500"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                  <div className="mb-6">
                    <h3 className="text-xl font-black font-headline mb-1">
                      Unidade {loc.name}
                    </h3>
                    <p className="text-primary font-bold text-[10px] tracking-widest font-label uppercase">
                      {loc.type}
                    </p>
                  </div>
                  <div className="space-y-3 mb-6">
                    {loc.address && (
                      <a
                        href={loc.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 text-on-surface-variant hover:text-primary transition-colors group/maps"
                      >
                        <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                        <span className="text-xs leading-relaxed underline-offset-2 group-hover/maps:underline">
                          {loc.address}
                        </span>
                      </a>
                    )}
                    <div className="flex items-center gap-3 text-on-surface-variant">
                      <PhoneCall className="w-4 h-4" />
                      <span className="text-xs">
                        {loc.phone}
                        {loc.phone2 ? ` / ${loc.phone2}` : ""}
                      </span>
                    </div>
                    {loc.whatsapp && (
                      <a
                        href={loc.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-secondary font-bold hover:text-primary"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-xs">{loc.whatsapp}</span>
                      </a>
                    )}
                    <div className="flex items-center gap-3 text-on-surface-variant">
                      <Clock className="w-4 h-4" />
                      <span className="text-xs">{loc.hours}</span>
                    </div>
                  </div>
                  <div className="w-full h-24 bg-neutral-50 rounded-lg overflow-hidden relative grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    {loc.img ? (
                      <Image
                        src={loc.img}
                        alt={loc.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <Building2 className="w-10 h-10 text-neutral-300" />
                    )}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* Stats Counter Section */}
        <section className="py-12 md:py-16 bg-primary text-white relative overflow-hidden">
          {/* Halo lento atrás dos números */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-3xl animate-float pointer-events-none"
          />
          <Stagger className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
            {[
              { val: "15+", label: "Anos de Experiência" },
              { val: "500+", label: "Parceiros Ativos" },
              { val: "3k+", label: "Produtos em Estoque" },
              { val: "24/7", label: "Suporte Técnico" },
            ].map((stat, i) => (
              <StaggerItem key={i}>
                <CountUp
                  value={stat.val}
                  className="block text-4xl font-black font-headline mb-1 tabular-nums"
                />
                <div className="text-xs uppercase tracking-widest font-label opacity-70">
                  {stat.label}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <Depoimentos />
      </main>

      <Footer />
    </div>
  );
}
