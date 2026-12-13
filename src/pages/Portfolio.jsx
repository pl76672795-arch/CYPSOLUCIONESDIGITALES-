import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Globe } from 'lucide-react';
import { PORTFOLIO, waLink } from '../data/siteData';
import { WhatsAppIcon } from '../components/Icons3D';
import TiltCard from '../components/TiltCard';

const THEMES = [
  'from-emerald-950 via-[#071B14] to-amber-950/50 border-amber-300/35 text-amber-200',
  'from-sky-950 via-[#0A2034] to-amber-950/40 border-sky-300/35 text-sky-200',
  'from-slate-900 via-[#0B172A] to-amber-900/35 border-amber-400/35 text-amber-300',
  'from-indigo-950 via-[#0B122A] to-cyan-950/60 border-cyan-400/40 text-cyan-300',
];

export default function Portfolio() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">Proyectos Reales en Vivo</span>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">Nuestro Portafolio</h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Cada tarjeta abre un proyecto real publicado en internet para que compruebes nuestra velocidad, diseño y acabados.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {PORTFOLIO.map((proj, idx) => {
            const theme = THEMES[idx % THEMES.length];
            const cleanUrl = proj.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
            return (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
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
                        <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                          {proj.highlight}
                        </span>
                        <p className="mt-2.5 font-display text-2xl font-bold text-white group-hover:scale-[1.02] transition">
                          {proj.title}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1 text-[11px] font-bold text-white">
                          Abrir demo en vivo <ExternalLink className="h-3 w-3" />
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
                      <span>Ver Proyecto en Vivo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={waLink(`Hola CyP Soluciones Digitales, vi el proyecto "${proj.title}" y quiero algo similar para mi negocio.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-wa inline-flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-xs font-bold"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Quiero uno así</span>
                    </a>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
