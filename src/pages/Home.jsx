import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { INVITES_CATALOG_URL, LEGAL_HIGHLIGHTS, SERVICES, waLink } from '../data/siteData';
import { Icon3D, WhatsAppIcon } from '../components/Icons3D';
import TiltCard from '../components/TiltCard';

export default function Home() {
  return (
    <div>
      {/* HERO MOTION DESIGN */}
      <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Promo Activa · 20% OFF en todos los planes</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[64px]">
                Transformamos ideas en{' '}
                <span className="text-gradient-cyan">soluciones digitales</span> que venden.
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Creamos <strong className="text-white">páginas web de alto impacto</strong>,{' '}
                <strong className="text-white">catálogos con cotizador para tiendas y ferreterías</strong>,{' '}
                <strong className="text-white">sistemas web y apps a medida</strong>, comerciales animados e invitaciones digitales interactivas.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/precios"
                  className="btn-cyber inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold"
                >
                  <span>Calcular mi Proyecto (20% OFF)</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={waLink('Hola CyP Soluciones Digitales, quiero cotizar mi página web o sistema con el 20% OFF.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Hablar por WhatsApp</span>
                </a>
              </div>

              {/* Price Anchors */}
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Landing Page', old: 'S/ 310', price: 'S/ 250' },
                  { label: 'Multipágina', old: 'S/ 690', price: 'S/ 550' },
                  { label: 'Catálogo Tienda', old: 'S/ 490', price: 'S/ 390' },
                  { label: 'Videos Reels', old: 'S/ 100', price: 'S/ 80' },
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
                    <span className="block font-display text-2xl font-bold text-white">{item.price}</span>
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Right 3D Floating Logo Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <TiltCard className="relative mx-auto max-w-md p-6 shadow-cyanGlow">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative overflow-hidden rounded-2xl border border-cyan-400/30"
                >
                  <img
                    src="/logo-cyp.webp"
                    alt="CyP Soluciones Digitales"
                    className="aspect-square w-full object-cover"
                  />
                </motion.div>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-navy-950/70 p-2.5 border border-cyan-400/15">
                    <Zap className="mx-auto h-4 w-4 text-cyan-400" />
                    <span className="mt-1 block text-[10px] font-bold text-white">Entrega Rápida</span>
                  </div>
                  <div className="rounded-xl bg-navy-950/70 p-2.5 border border-cyan-400/15">
                    <ShieldCheck className="mx-auto h-4 w-4 text-cyan-400" />
                    <span className="mt-1 block text-[10px] font-bold text-white">Pago 50/50</span>
                  </div>
                  <div className="rounded-xl bg-navy-950/70 p-2.5 border border-cyan-400/15">
                    <CheckCircle2 className="mx-auto h-4 w-4 text-cyan-400" />
                    <span className="mt-1 block text-[10px] font-bold text-white">100% A Medida</span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="border-t border-cyan-400/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
                Ecosistema Tecnológico
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
                Soluciones diseñadas para hacer crecer tu negocio
              </h2>
            </div>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-xs font-bold text-cyan-300 transition hover:bg-cyan-400/20"
            >
              <span>Ver todos los servicios</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltCard className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 border border-cyan-400/30">
                        <Icon3D name={srv.icon} />
                      </span>
                      <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                        {srv.tag}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-white">{srv.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{srv.desc}</p>
                  </div>

                  <div className="mt-6 border-t border-cyan-400/15 pt-4 flex items-center justify-between">
                    <div>
                      <span className="block text-[11px] text-slate-500 line-through">Antes S/ {srv.regularPrice}</span>
                      <span className="font-display text-2xl font-bold text-cyan-300">
                        {srv.id === 'sistemas-apps' ? `Desde S/ ${srv.promoPrice}` : `S/ ${srv.promoPrice}`}
                      </span>
                    </div>
                    {srv.externalUrl ? (
                      <a
                        href={srv.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-cyan-400/40 px-4 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-400/20"
                      >
                        Ver Catálogo ↗
                      </a>
                    ) : (
                      <Link
                        to="/precios"
                        className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-400 hover:text-navy-950 transition"
                      >
                        Cotizar →
                      </Link>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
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
                  División Jurídica · 100% Confidencial
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                  ¿Sin tiempo para tus escritos y expedientes?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Te ayudamos como tu <strong className="text-white">asistente digital externo</strong> para que solo revises, firmes y litigues. Disponible por servicio puntual (desde <strong className="text-amber-300">S/ 35</strong>) o plan mensual (<strong className="text-amber-300">S/ 290/mes</strong>, antes S/ 360).
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={waLink('Hola CyP Soluciones Digitales, me interesa el servicio de Asistente Digital Externo para abogados (escritos, CEJ, anexos PDF y SUNARP).')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wa inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Consultar Asistencia Legal</span>
                  </a>
                  <Link
                    to="/servicios"
                    className="inline-flex items-center justify-center rounded-full border border-amber-400/40 px-5 py-3.5 text-xs font-bold text-amber-200 hover:bg-amber-400/10"
                  >
                    Ver todos los trámites →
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
                ¿Buscas Invitaciones Digitales para Bodas, XV Años o Cumpleaños?
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Visita nuestro catálogo exclusivo de CyP Invitaciones con 17 diseños reales en vivo, QR de Yape/Plin, álbum de WhatsApp y música personalizada.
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
