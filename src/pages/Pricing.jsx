import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SERVICES, waLink } from '../data/siteData';
import { WhatsAppIcon } from '../components/Icons3D';

export default function Pricing() {
  const [selectedId, setSelectedId] = useState('landing');
  const [domain, setDomain] = useState('none'); // 'none' | 'com' | 'pe'
  const [addVideo, setAddVideo] = useState(false);

  const srv = SERVICES.find((s) => s.id === selectedId) || SERVICES[0];
  const supportsDomain = Boolean(srv.comPrice);

  let basePromo = srv.promoPrice;
  let baseRegular = srv.regularPrice;

  if (supportsDomain && domain === 'com') {
    basePromo = srv.comPrice;
    baseRegular = Math.round(srv.comPrice / 0.8);
  } else if (supportsDomain && domain === 'pe') {
    basePromo = srv.pePrice;
    baseRegular = Math.round(srv.pePrice / 0.8);
  }

  const videoPromo = addVideo && selectedId !== 'videos' ? 80 : 0;
  const videoRegular = addVideo && selectedId !== 'videos' ? 100 : 0;

  const totalPromo = basePromo + videoPromo;
  const totalRegular = baseRegular + videoRegular;
  const savings = Math.max(0, totalRegular - totalPromo);

  const domainLabel = !supportsDomain
    ? 'No aplica'
    : domain === 'none'
      ? 'Enlace gratis (sin dominio propio)'
      : domain === 'com'
        ? 'Con dominio .com incluido'
        : 'Con dominio .pe incluido';

  const waMsg = `Hola CyP Soluciones Digitales, quiero aprovechar el 20% OFF:\n• Servicio: ${srv.title}\n• Dominio: ${domainLabel}${
    videoPromo ? '\n• Extra: Video Promocional (+S/ 80)' : ''
  }\n• Total Promo: S/ ${totalPromo} (Ahorro S/ ${savings})`;

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Oferta por Tiempo Limitado · 20% OFF</span>
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            Precios Claros y Cotizador Inteligente
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Elige tu plan, selecciona si lo quieres sin dominio, con <strong>.com</strong> o con <strong>.pe</strong>, y mira tu ahorro real al instante.
          </p>
        </motion.div>

        {/* INTERACTIVE CALCULATOR */}
        <div className="glass-panel mt-12 rounded-[32px] p-6 sm:p-10 border-cyan-400/35 shadow-cyanGlow">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-cyan-300">
                  1. Elige tu servicio principal
                </label>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {SERVICES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        if (!item.comPrice) setDomain('none');
                      }}
                      className={`rounded-2xl border p-4 text-left transition ${
                        selectedId === item.id
                          ? 'border-cyan-400 bg-cyan-400/15 text-white'
                          : 'border-white/10 bg-navy-950/60 text-slate-300 hover:border-cyan-400/40'
                      }`}
                    >
                      <span className="block font-display text-base font-bold">{item.title}</span>
                      <span className="mt-1 block text-xs text-cyan-300">
                        Desde S/ {item.promoPrice}{' '}
                        <span className="text-slate-500 line-through">S/ {item.regularPrice}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {supportsDomain && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cyan-300">
                    2. Elige tu tipo de dominio
                  </label>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                    {[
                      { id: 'none', title: 'Sin dominio', price: `S/ ${srv.promoPrice}` },
                      { id: 'com', title: 'Dominio .com', price: `S/ ${srv.comPrice}` },
                      { id: 'pe', title: 'Dominio .pe', price: `S/ ${srv.pePrice}` },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDomain(opt.id)}
                        className={`rounded-2xl border p-3.5 text-center transition ${
                          domain === opt.id
                            ? 'border-cyan-400 bg-cyan-400/20 text-white'
                            : 'border-white/10 bg-navy-950/60 text-slate-300 hover:border-cyan-400/40'
                        }`}
                      >
                        <span className="block text-xs font-bold">{opt.title}</span>
                        <span className="mt-1 block font-display text-lg font-bold text-cyan-300">{opt.price}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedId !== 'videos' && (
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-cyan-400/25 bg-navy-950/60 p-4">
                  <div>
                    <span className="block text-sm font-bold text-white">Agregar Video Promocional para Redes</span>
                    <span className="block text-xs text-slate-400">Comercial vertical para TikTok / Reels (antes S/ 100)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg font-bold text-cyan-300">+S/ 80</span>
                    <input
                      type="checkbox"
                      checked={addVideo}
                      onChange={(e) => setAddVideo(e.target.checked)}
                      className="h-5 w-5 accent-cyan-400"
                    />
                  </div>
                </label>
              )}
            </div>

            {/* SUMMARY PANEL */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-cyan-400/35 bg-navy-950/90 p-7">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-400">
                  Resumen de Cotización
                </span>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-display text-5xl font-bold text-white">S/ {totalPromo}</span>
                  <span className="text-lg text-slate-500 line-through">S/ {totalRegular}</span>
                </div>
                <p className="mt-2 inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                  ¡Ahorras S/ {savings} con la promo 20% OFF!
                </p>

                <div className="my-6 h-px bg-cyan-400/20" />
                <ul className="space-y-2 text-xs text-slate-300">
                  <li>• Plan: <strong className="text-white">{srv.title}</strong></li>
                  <li>• Dominio: <strong className="text-white">{domainLabel}</strong></li>
                  {videoPromo > 0 && <li>• Extra: <strong className="text-white">Video Promocional (+S/ 80)</strong></li>}
                  <li>• Pago seguro: <strong className="text-cyan-300">50% adelanto / 50% contra entrega</strong></li>
                </ul>
              </div>

              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa mt-8 flex w-full items-center justify-center gap-2 rounded-full py-4 text-sm font-bold"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Separar mi 20% OFF por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
