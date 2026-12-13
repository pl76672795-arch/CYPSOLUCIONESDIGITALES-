import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Globe, Wifi } from 'lucide-react';
import { PORTFOLIO, PORTFOLIO_CATEGORIES, waLink } from '../data/siteData';
import { WhatsAppIcon } from '../components/Icons3D';
import TiltCard from '../components/TiltCard';

const THEMES = [
  'from-cyan-950 via-[#081A30] to-blue-950/60 border-cyan-400/40 text-cyan-200',
  'from-sky-950 via-[#0A2034] to-indigo-950/50 border-sky-300/35 text-sky-200',
  'from-slate-900 via-[#0B172A] to-amber-900/35 border-amber-400/35 text-amber-300',
  'from-emerald-950 via-[#071B14] to-amber-950/50 border-amber-300/35 text-amber-200',
];

export default function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cat, setCat] = useState(searchParams.get('cat') || 'all');

  useEffect(() => {
    const pCat = searchParams.get('cat');
    if (pCat) setCat(pCat);
  }, [searchParams]);

  const filtered = cat === 'all' ? PORTFOLIO : PORTFOLIO.filter((p) => p.group === cat);

  function handleCat(id) {
    setCat(id);
    if (id === 'all') setSearchParams({});
    else setSearchParams({ cat: id });
  }

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
            10 Proyectos Reales en Vivo · Webs &amp; Tarjetas NFC
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">Nuestro Portafolio</h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Explora nuestras <strong className="text-white">6 Tarjetas Digitales NFC reales</strong>, tiendas online y webs corporativas funcionando en vivo.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {PORTFOLIO_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleCat(c.id)}
              className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                cat === c.id
                  ? 'btn-cyber'
                  : 'border border-cyan-400/25 bg-navy-900/70 text-slate-300 hover:border-cyan-400/60 hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {filtered.map((proj, idx) => {
            const theme = THEMES[idx % THEMES.length];
            const cleanUrl = proj.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
            const isNfc = proj.group === 'nfc';
            return (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
              >
                <TiltCard className="flex h-full flex-col justify-between overflow-hidden p-5 sm:p-6">
                  <div>
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group block overflow-hidden rounded-2xl border bg-gradient-to-br p-4 transition hover:brightness-110 ${theme}`}
                    >
                      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                        <div className="flex gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/35 px-3 py-0.5 font-mono text-[10px] text-slate-200">
                          <Globe className="h-3 w-3 opacity-75" />
                          {cleanUrl}
                        </span>
                      </div>

                      <div className="flex flex-col items-center justify-center py-7 text-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                          {isNfc && <Wifi className="h-3 w-3 rotate-90" />}
                          {proj.highlight}
                        </span>
                        <p className="mt-2.5 font-display text-2xl font-bold text-white group-hover:scale-[1.02] transition">
                          {proj.title}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1 text-[11px] font-bold text-white">
                          Probar en vivo <ExternalLink className="h-3 w-3" />
                        </span>
                      </div>
                    </a>

                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                        {proj.category}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">{proj.highlight}</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{proj.desc}</p>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cyber inline-flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-xs font-extrabold"
                    >
                      <span>Probar en Vivo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={waLink(
                        isNfc
                          ? `Hola CyP Soluciones Digitales, me gustó la tarjeta digital "${proj.title}". Quiero cotizarla (Solo Perfil S/ 60 o Combo con Chip NFC S/ 85).`
                          : `Hola CyP Soluciones Digitales, vi el proyecto "${proj.title}" y quiero algo similar para mi negocio.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-wa inline-flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-xs font-bold"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>{isNfc ? 'Pedir esta NFC' : 'Quiero uno así'}</span>
                    </a>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom NFC Combos Banner */}
        <div className="glass-panel mt-14 rounded-[32px] border-cyan-400/40 p-7 sm:p-9 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">
              Combos Especiales NFC · Hasta 39% OFF
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              ¿Quieres tu Tarjeta con Chip NFC o un pack para tu equipo?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Llévate 1 Tarjeta NFC + Perfil Web por <strong className="text-cyan-300">S/ 85</strong>, con Google Maps + WhatsApp por <strong className="text-cyan-300">S/ 190</strong> o Pack x3 Tarjetas NFC para oficina por <strong className="text-cyan-300">S/ 210</strong>.
            </p>
          </div>
          <Link to="/precios" className="btn-cyber shrink-0 rounded-full px-7 py-3.5 text-xs font-extrabold">
            Ver Combos NFC →
          </Link>
        </div>
      </div>
    </div>
  );
}
