import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ExternalLink } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES, waLink } from '../data/siteData';
import { Icon3D, WhatsAppIcon } from '../components/Icons3D';
import TiltCard from '../components/TiltCard';

export default function Services() {
  const [cat, setCat] = useState('all');
  const filtered = cat === 'all' ? SERVICES : SERVICES.filter((s) => s.category === cat);

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
            Catálogo Completo · 12 Servicios con 20% OFF
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
            Soluciones Digitales, Asistencia Legal y Marketing en un solo lugar
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Filtra por área y elige el servicio que tu empresa, estudio jurídico o emprendimiento necesita hoy.
          </p>
        </motion.div>

        {/* Category Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {SERVICE_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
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
          {filtered.map((srv, idx) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
            >
              <TiltCard className="flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-cyan-400/10 p-3 border border-cyan-400/30">
                      <Icon3D name={srv.icon} className="h-8 w-8" />
                    </span>
                    <div className="text-right">
                      <span className="block text-xs text-slate-500 line-through">Normal S/ {srv.regularPrice}</span>
                      <span className="font-display text-3xl font-bold text-cyan-300">
                        {srv.id === 'sistemas-apps' ? `Desde S/ ${srv.promoPrice}` : `S/ ${srv.promoPrice}`}
                      </span>
                      {srv.priceSuffix && <span className="block text-[11px] text-slate-400">{srv.priceSuffix}</span>}
                    </div>
                  </div>

                  <span className="mt-4 inline-block rounded-full bg-white/5 border border-cyan-400/25 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    {srv.tag}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">{srv.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{srv.desc}</p>

                  {srv.comPrice && (
                    <div className="mt-4 flex flex-wrap gap-2 text-xs">
                      <span className="rounded-full bg-white/5 border border-cyan-400/25 px-3 py-1 text-slate-200">
                        Sin dominio: <strong className="text-cyan-300">S/ {srv.promoPrice}</strong>
                      </span>
                      <span className="rounded-full bg-white/5 border border-cyan-400/25 px-3 py-1 text-slate-200">
                        Con .com: <strong className="text-cyan-300">S/ {srv.comPrice}</strong>
                      </span>
                      <span className="rounded-full bg-white/5 border border-cyan-400/25 px-3 py-1 text-slate-200">
                        Con .pe: <strong className="text-cyan-300">S/ {srv.pePrice}</strong>
                      </span>
                    </div>
                  )}

                  <ul className="mt-5 space-y-2 text-xs text-slate-300 sm:text-sm">
                    {srv.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={waLink(`Hola CyP Soluciones Digitales, me interesa el servicio "${srv.title}" con la promo 20% OFF.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wa flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-xs font-bold"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Pedir este servicio</span>
                  </a>
                  {srv.externalUrl && (
                    <a
                      href={srv.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-cyan-400/40 py-3 text-xs font-bold text-cyan-300 hover:bg-cyan-400/15"
                    >
                      <span>Ver Catálogo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
