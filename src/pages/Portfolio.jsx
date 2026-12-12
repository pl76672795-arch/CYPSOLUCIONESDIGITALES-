import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PORTFOLIO, waLink } from '../data/siteData';
import { WhatsAppIcon } from '../components/Icons3D';
import TiltCard from '../components/TiltCard';

export default function Portfolio() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">Proyectos Reales en Vivo</span>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">Nuestro Portafolio</h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Cada enlace abre un proyecto real funcionando en internet para que compruebes nuestra velocidad, diseño y acabados.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PORTFOLIO.map((proj, idx) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
            >
              <TiltCard className="flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                      {proj.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">{proj.highlight}</span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">{proj.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{proj.desc}</p>
                </div>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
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
          ))}
        </div>
      </div>
    </div>
  );
}
