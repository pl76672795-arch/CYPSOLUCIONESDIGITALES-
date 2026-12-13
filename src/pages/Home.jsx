import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { COMBOS, INVITES_CATALOG_URL, LEGAL_HIGHLIGHTS, SERVICES, waLink } from '../data/siteData';
import { Icon3D, WhatsAppIcon } from '../components/Icons3D';
import AnimatedCounter from '../components/AnimatedCounter';
import HeroNFC3D from '../components/HeroNFC3D';
import TechSimulator from '../components/TechSimulator';
import TiltCard from '../components/TiltCard';

export default function Home() {
  const featuredServices = [
    SERVICES.find((s) => s.id === 'landing'),
    SERVICES.find((s) => s.id === 'multipagina'),
    SERVICES.find((s) => s.id === 'automatizacion-ventas'),
    SERVICES.find((s) => s.id === 'tarjeta-nfc'),
    SERVICES.find((s) => s.id === 'membresia-nfc'),
    SERVICES.find((s) => s.id === 'catalogo-tienda'),
  ].filter(Boolean);

  return (
    <div>
      {/* HERO 3D MOTION DESIGN */}
      <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-20">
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
                <span>27 Servicios · Descuentos de 20% a 35% OFF</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[62px]">
                Transformamos ideas en{' '}
                <span className="text-gradient-cyan">soluciones digitales</span> de alto impacto.
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Desarrollamos <strong className="text-white">páginas web y sistemas a medida</strong>,{' '}
                <strong className="text-white">automatizaciones de ventas 24/7</strong>,{' '}
                <strong className="text-white">tarjetas y membresías con chip NFC</strong>, trámites online (SUNARP, Págalo.pe, RENIEC), asistencia legal confidencial y producción comercial.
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

              {/* Animated Price Anchors */}
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Landing · 20% OFF', old: 'S/ 310', val: 250 },
                  { label: 'Tarjeta NFC · 25%', old: 'S/ 115', val: 85 },
                  { label: 'Ventas 24/7 · 30%', old: 'S/ 560', val: 390 },
                  { label: 'Multipágina · 20%', old: 'S/ 690', val: 550 },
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

      {/* INTERACTIVE 3-TAB TECH SIMULATOR */}
      <TechSimulator />

      {/* FEATURED SERVICES */}
      <section className="border-t border-cyan-400/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
                Ecosistema Tecnológico
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
                Soluciones estrella para escalar tu negocio
              </h2>
            </div>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-xs font-bold text-cyan-300 transition hover:bg-cyan-400/20"
            >
              <span>Explorar los 27 servicios</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((srv) => (
              <TiltCard key={srv.id} className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 border border-cyan-400/30">
                      <Icon3D name={srv.icon} />
                    </span>
                    <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                      {srv.discountTag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">{srv.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{srv.desc}</p>
                </div>

                <div className="mt-6 border-t border-cyan-400/15 pt-4 flex items-center justify-between">
                  <div>
                    <span className="block text-[11px] text-slate-500 line-through">Antes S/ {srv.regularPrice}</span>
                    <span className="font-display text-2xl font-bold text-cyan-300">
                      {srv.pricePrefix || ''}S/ {srv.promoPrice}
                    </span>
                  </div>
                  <Link
                    to="/precios"
                    className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-400 hover:text-navy-950 transition"
                  >
                    Cotizar →
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* COMBOS PREVIEW */}
      <section className="border-t border-cyan-400/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">Ahorra hasta 35% OFF</span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Combos Estrella Todo-en-Uno</h2>
            </div>
            <Link to="/precios" className="text-xs font-bold text-cyan-300 hover:underline">
              Ver todos los combos y cotizador →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* DEDICATED SERIOUS LEGAL ASSISTANCE SECTION */}
      <section className="border-t border-amber-400/20 bg-navy-900/50 py-16 sm:py-20">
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
                    to="/servicios"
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

      {/* INVITATIONS BANNER */}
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
