import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Sparkles, Wifi, Scale, Video } from 'lucide-react';
import { COMBOS, INVITES_CATALOG_URL, LEGAL_HIGHLIGHTS, PORTFOLIO, waLink } from '../data/siteData';
import { WhatsAppIcon } from '../components/Icons3D';
import AnimatedCounter from '../components/AnimatedCounter';
import HeroNFC3D from '../components/HeroNFC3D';
import TechSimulator from '../components/TechSimulator';
import TiltCard from '../components/TiltCard';
import { PillarVisual } from '../components/PillarVisuals';

const INDUSTRIES = [
  'Estudios Jurídicos',
  'Restaurantes & Cevicherías',
  'Ferreterías & Distribuidoras',
  'Clínicas & Consultorios',
  'Tiendas Online',
  'Inmobiliarias',
  'Barberías & Spas',
  'Emprendedores & Marcas',
];

const PILLARS = [
  {
    id: 'web',
    badge: '11 Servicios · 20% – 30% OFF',
    title: 'Web, Sistemas y Apps',
    desc: 'Landing pages desde S/ 250, webs corporativas, tiendas con pasarela de pagos, facturación SUNAT, reservas online y sistemas a medida.',
    price: 'Desde S/ 190',
    icon: Layers,
    accent: 'from-cyan-500/20 to-blue-600/10 border-cyan-400/35',
    span: 'lg:col-span-7',
  },
  {
    id: 'nfc',
    badge: '5 Servicios · 25% – 30% OFF',
    title: 'NFC y Automatización 24/7',
    desc: 'Tarjetas corporativas con chip NFC (S/ 85), membresías VIP para restaurantes y asistentes automáticos de ventas en WhatsApp.',
    price: 'Desde S/ 85',
    icon: Wifi,
    accent: 'from-sky-500/20 to-indigo-600/10 border-sky-400/35',
    span: 'lg:col-span-5',
  },
  {
    id: 'legal',
    badge: '6 Servicios · Tarifa Express',
    title: 'División Legal y Trámites Online',
    desc: 'Asistente externo confidencial para abogados (escritos, CEJ, PDF) y trámites sin colas en SUNARP, Págalo.pe, RENIEC y reportes.',
    price: 'Desde S/ 15',
    icon: Scale,
    accent: 'from-amber-500/15 to-orange-600/10 border-amber-400/35',
    span: 'lg:col-span-5',
  },
  {
    id: 'marketing',
    badge: '5 Servicios · Hasta 30% OFF',
    title: 'Video Comercial, Marca y Eventos',
    desc: 'Comerciales verticales para TikTok/Reels, jingles originales, branding, anuncios segmentados y catálogo de invitaciones digitales.',
    price: 'Desde S/ 60',
    icon: Video,
    accent: 'from-emerald-500/15 to-cyan-600/10 border-emerald-400/35',
    span: 'lg:col-span-7',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Cotizas y separas con 50%',
    desc: 'Eliges tu servicio o combo en nuestro cotizador y separas tu proyecto de forma segura por Yape o Plin.',
  },
  {
    num: '02',
    title: 'Recibes vista previa en vivo',
    desc: 'Te compartimos el enlace real de avance para que pruebes el diseño en tu celular y pidas ajustes incluidos.',
  },
  {
    num: '03',
    title: 'Apruebas y lanzamos hoy',
    desc: 'Cuando queda 10/10 a tu gusto, cancelas el saldo restante y te entregamos todo publicado y listo para vender.',
  },
];

export default function Home() {
  return (
    <div>
      {/* 1. HERO 3D MOTION DESIGN */}
      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Agencia Digital Perú · 27 Servicios · Hasta 39% OFF</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[62px]">
                Transformamos ideas en{' '}
                <span className="text-gradient-cyan">soluciones digitales</span> de alto impacto.
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Todo lo que tu negocio, restaurante o estudio necesita en un solo lugar:{' '}
                <strong className="text-white">páginas web y sistemas a medida</strong>,{' '}
                <strong className="text-white">tarjetas y membresías NFC</strong>,{' '}
                <strong className="text-white">automatización de ventas 24/7</strong>, trámites online y producción comercial.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/precios"
                  className="btn-cyber inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold"
                >
                  <span>Ver Combos y Cotizador</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={waLink('Hola CyP Soluciones Digitales, quiero asesoría para cotizar mi proyecto.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Hablar por WhatsApp</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                  Pago seguro 50/50 (Yape / Plin)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  Entrega rápida 24–72 h · Envíos NFC a todo el Perú
                </span>
              </div>

              {/* Animated Key Metrics */}
              <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Landing · 20% OFF', old: 'S/ 310', val: 250 },
                  { label: 'Tarjeta NFC · 25%', old: 'S/ 115', val: 85 },
                  { label: 'Ventas 24/7 · 30%', old: 'S/ 560', val: 390 },
                  { label: 'Empresa Total · 35%', old: 'S/ 1370', val: 890 },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to="/precios"
                    className="glass-panel rounded-2xl p-3 text-center transition hover:border-cyan-400/60"
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-slate-500 line-through">{item.old}</span>
                    <span className="block font-display text-2xl font-bold text-white">
                      <AnimatedCounter value={item.val} prefix="S/ " />
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <HeroNFC3D />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INFINITE INDUSTRY MARQUEE */}
      <div className="border-y border-cyan-400/15 bg-navy-900/55 py-3.5 overflow-hidden">
        <div className="marquee-track flex items-center gap-8">
          {[...INDUSTRIES, ...INDUSTRIES].map((ind, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-slate-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              {ind}
            </span>
          ))}
        </div>
      </div>

      {/* 3. BENTO GRID: THE 4 PILLARS (ULTRA-ORGANIZED OVERVIEW) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
                Arquitectura en 4 Divisiones
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
                Encuentra exactamente lo que tu negocio necesita
              </h2>
            </div>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-xs font-bold text-cyan-300 transition hover:bg-cyan-400/20"
            >
              <span>Ver los 27 servicios completos</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <Link key={p.id} to={`/servicios?cat=${p.id}`} className={`group block ${p.span}`}>
                  <TiltCard className={`flex h-full flex-col justify-between bg-gradient-to-br p-5 sm:p-6 ${p.accent}`}>
                    <div>
                      <PillarVisual id={p.id} />
                      <div className="mt-4 flex items-center justify-between gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-950/80 border border-white/15 text-cyan-300">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="rounded-full bg-navy-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-200 border border-white/10">
                          {p.badge}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl group-hover:text-cyan-300 transition">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.desc}</p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="font-display text-lg font-bold text-white">{p.price}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 group-hover:translate-x-1 transition">
                        Explorar división <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </TiltCard>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3B. LIVE NFC DIGITAL CARDS SHOWCASE (6 REAL DEMOS) */}
      <section className="border-t border-cyan-400/10 bg-navy-900/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
                6 Modelos Reales en Vivo · Perfil S/ 60 · Chip NFC S/ 85
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Tarjetas Digitales &amp; Chip NFC en acción
              </h2>
            </div>
            <Link
              to="/portafolio?cat=nfc"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-xs font-bold text-cyan-300 transition hover:bg-cyan-400/20"
            >
              <span>Ver las 6 tarjetas NFC</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO.filter((x) => x.group === 'nfc').map((card) => (
              <TiltCard key={card.title} className="flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold text-cyan-300">
                      {card.category}
                    </span>
                    <Wifi className="h-4 w-4 rotate-90 text-cyan-400" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">{card.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{card.desc}</p>
                </div>
                <div className="mt-5 flex gap-2">
                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cyber flex-1 rounded-full py-2.5 text-center text-xs font-extrabold"
                  >
                    Probar en vivo ↗
                  </a>
                  <a
                    href={waLink(`Hola CyP Soluciones Digitales, me interesa una tarjeta como "${card.title}" (Perfil S/ 60 o con Chip NFC S/ 85).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wa flex-1 rounded-full py-2.5 text-center text-xs font-bold"
                  >
                    Cotizar NFC
                  </a>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3-TAB TECH SIMULATOR */}
      <TechSimulator />

      {/* 5. COMBOS ESTRELLA */}
      <section className="border-t border-cyan-400/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">Ahorra hasta 35% OFF</span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">Combos Estrella Todo-en-Uno</h2>
            </div>
            <Link to="/precios" className="text-xs font-bold text-cyan-300 hover:underline">
              Ir al cotizador inteligente →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMBOS.map((c) => (
              <TiltCard key={c.id} className={`flex flex-col justify-between p-6 ${c.featured ? 'border-cyan-400/60 shadow-cyanGlow' : ''}`}>
                <div>
                  <span className="inline-block rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold text-cyan-300">
                    {c.badge}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">{c.title}</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold text-cyan-300">
                      <AnimatedCounter value={c.promoPrice} prefix="S/ " />
                    </span>
                    <span className="text-xs text-slate-500 line-through">S/ {c.regularPrice}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{c.desc}</p>
                </div>
                <a
                  href={waLink(`Hola CyP Soluciones Digitales, quiero el ${c.title} a S/ ${c.promoPrice}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa mt-5 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>Pedir Combo</span>
                </a>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOW WE WORK (3 CLEAR STEPS FOR TRUST) */}
      <section className="border-t border-cyan-400/10 bg-navy-900/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">Proceso 100% Seguro</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              ¿Cómo trabajamos tu proyecto?
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((st) => (
              <div key={st.num} className="glass-panel rounded-3xl p-6">
                <span className="font-display text-4xl font-bold text-cyan-400/40">{st.num}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">{st.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DEDICATED SERIOUS LEGAL ASSISTANCE SECTION */}
      <section className="border-t border-amber-400/20 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="glass-panel rounded-[32px] border-amber-400/35 p-7 sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">
                  División Jurídica &amp; Trámites · 100% Confidencial
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                  ¿Sin tiempo para tus escritos, expedientes y trámites?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Soporte externo para abogados (<strong className="text-amber-300">S/ 290/mes</strong> o puntual desde <strong className="text-amber-300">S/ 35</strong>) y gestiones express en <strong className="text-white">SUNARP, Págalo.pe y RENIEC</strong> desde <strong className="text-amber-300">S/ 15</strong>.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={waLink('Hola CyP Soluciones Digitales, me interesa el servicio de Asistencia Legal Externa o trámites SUNARP/Págalo.pe.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wa inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Consultar División Legal</span>
                  </a>
                  <Link
                    to="/servicios?cat=legal"
                    className="inline-flex items-center justify-center rounded-full border border-amber-400/40 px-5 py-3.5 text-xs font-bold text-amber-200 hover:bg-amber-400/10"
                  >
                    Ver los 6 trámites →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
                {LEGAL_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-navy-950/75 p-5 transition hover:border-amber-400/45"
                  >
                    <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
                    <h3 className="mt-2 font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INVITATIONS BANNER */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="glass-panel rounded-[32px] p-8 sm:p-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center border-cyan-400/35">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">
                División Especializada de Eventos
              </span>
              <h3 className="mt-2 font-display text-3xl font-bold text-white">
                ¿Buscas Invitaciones Digitales para Bodas, XV Años o Baby Shower?
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Visita nuestro catálogo exclusivo de CyP Invitaciones con 19 diseños reales en vivo, Sistema de Regalos en Vivo (S/ 90), QR Yape/Plin y música personalizada.
              </p>
            </div>
            <a
              href={INVITES_CATALOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cyber shrink-0 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold"
            >
              <span>Ir a CyP Invitaciones</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
