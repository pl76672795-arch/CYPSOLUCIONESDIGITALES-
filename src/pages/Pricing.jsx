import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { COMBOS, NFC_COMBOS, SERVICES, waLink } from '../data/siteData';
import AnimatedCounter from '../components/AnimatedCounter';
import TiltCard from '../components/TiltCard';
import { WhatsAppIcon } from '../components/Icons3D';

export default function Pricing() {
  const [selectedId, setSelectedId] = useState('landing');
  const [domain, setDomain] = useState('none');
  const [addNfc, setAddNfc] = useState(false);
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

  const nfcPromo = addNfc && selectedId !== 'tarjeta-nfc' ? 85 : 0;
  const nfcRegular = addNfc && selectedId !== 'tarjeta-nfc' ? 115 : 0;
  const videoPromo = addVideo && selectedId !== 'videos' ? 80 : 0;
  const videoRegular = addVideo && selectedId !== 'videos' ? 100 : 0;

  const totalPromo = basePromo + nfcPromo + videoPromo;
  const totalRegular = baseRegular + nfcRegular + videoRegular;
  const savings = Math.max(0, totalRegular - totalPromo);

  const domainLabel = !supportsDomain
    ? 'No aplica'
    : domain === 'none'
      ? 'Enlace gratis (sin dominio propio)'
      : domain === 'com'
        ? 'Con dominio .com incluido'
        : 'Con dominio .pe incluido';

  const waMsg = `Hola CyP Soluciones Digitales, quiero cotizar:\n• Servicio: ${srv.title}\n• Dominio: ${domainLabel}${
    nfcPromo ? '\n• Extra: Tarjeta Digital + Chip NFC (+S/ 85)' : ''
  }${videoPromo ? '\n• Extra: Video Promocional (+S/ 80)' : ''}\n• Total Promo: S/ ${totalPromo} (Ahorro S/ ${savings})`;

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Combos hasta 39% OFF · Cotizador en Vivo</span>
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            Combos Estrella y Cotizador Inteligente
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Elige uno de nuestros paquetes todo-en-uno o arma tu propia cotización a medida en segundos.
          </p>
        </motion.div>

        {/* 3 COMBOS NFC ESPECIALIZADOS */}
        <div className="mt-12">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">
                Tecnología de Contacto · Hasta 39% OFF
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Combos Tarjetas Digitales &amp; Chip NFC
              </h2>
            </div>
            <span className="text-xs text-slate-400">Solo perfil digital sin tarjeta física: S/ 60</span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {NFC_COMBOS.map((c) => (
              <TiltCard key={c.id} className={`flex flex-col justify-between p-6 ${c.featured ? 'border-cyan-400/65 shadow-cyanGlow' : ''}`}>
                <div>
                  <span className="inline-block rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold text-cyan-300">
                    {c.badge}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">{c.title}</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-cyan-300">
                      <AnimatedCounter value={c.promoPrice} prefix="S/ " />
                    </span>
                    <span className="text-xs text-slate-500 line-through">S/ {c.regularPrice}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{c.desc}</p>
                  <ul className="mt-4 space-y-2 text-xs text-slate-200">
                    {c.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={waLink(`Hola CyP Soluciones Digitales, quiero separar el ${c.title} a S/ ${c.promoPrice}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-bold"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Pedir {c.title}</span>
                </a>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* 4 COMBOS ESTRELLA */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {COMBOS.map((c) => (
            <TiltCard key={c.id} className={`flex flex-col justify-between p-6 ${c.featured ? 'border-cyan-400/65 shadow-cyanGlow' : ''}`}>
              <div>
                <span className="inline-block rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold text-cyan-300">
                  {c.badge}
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-white">{c.title}</h2>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold text-cyan-300">
                    <AnimatedCounter value={c.promoPrice} prefix="S/ " />
                  </span>
                  <span className="text-xs text-slate-500 line-through">S/ {c.regularPrice}</span>
                </div>
                <p className="mt-2 text-xs text-slate-400">{c.desc}</p>
                <ul className="mt-4 space-y-2 text-xs text-slate-200">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={waLink(`Hola CyP Soluciones Digitales, quiero separar el ${c.title} a S/ ${c.promoPrice}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-bold"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Elegir este Combo</span>
              </a>
            </TiltCard>
          ))}
        </div>

        {/* INTERACTIVE CALCULATOR */}
        <div className="glass-panel mt-14 rounded-[32px] p-6 sm:p-10 border-cyan-400/35 shadow-cyanGlow">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-cyan-300">
                  1. Elige tu servicio principal (27 opciones)
                </label>
                <select
                  value={selectedId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setSelectedId(id);
                    const found = SERVICES.find((x) => x.id === id);
                    if (!found?.comPrice) setDomain('none');
                  }}
                  className="mt-2.5 w-full rounded-2xl border border-cyan-400/35 bg-navy-950 px-4 py-3.5 text-sm font-semibold text-white focus:border-cyan-400 focus:outline-none"
                >
                  {SERVICES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title} — {item.pricePrefix || ''}S/ {item.promoPrice} ({item.discountTag})
                    </option>
                  ))}
                </select>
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

              <div className="space-y-3">
                {selectedId !== 'tarjeta-nfc' && (
                  <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-cyan-400/25 bg-navy-950/60 p-4">
                    <div>
                      <span className="block text-sm font-bold text-white">Sumar Tarjeta Digital + Chip NFC</span>
                      <span className="block text-xs text-slate-400">25% OFF · Perfil corporativo + tarjeta física (antes S/ 115)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-lg font-bold text-cyan-300">+S/ 85</span>
                      <input type="checkbox" checked={addNfc} onChange={(e) => setAddNfc(e.target.checked)} className="h-5 w-5 accent-cyan-400" />
                    </div>
                  </label>
                )}

                {selectedId !== 'videos' && (
                  <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-cyan-400/25 bg-navy-950/60 p-4">
                    <div>
                      <span className="block text-sm font-bold text-white">Sumar Video Promocional para Redes</span>
                      <span className="block text-xs text-slate-400">20% OFF · Comercial vertical TikTok/Reels (antes S/ 100)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-lg font-bold text-cyan-300">+S/ 80</span>
                      <input type="checkbox" checked={addVideo} onChange={(e) => setAddVideo(e.target.checked)} className="h-5 w-5 accent-cyan-400" />
                    </div>
                  </label>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-cyan-400/35 bg-navy-950/90 p-7">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-400">
                  Resumen de Cotización
                </span>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-display text-5xl font-bold text-white">
                    <AnimatedCounter value={totalPromo} prefix="S/ " duration={550} />
                  </span>
                  {savings > 0 && <span className="text-lg text-slate-500 line-through">S/ {totalRegular}</span>}
                </div>
                {savings > 0 && (
                  <p className="mt-2 inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                    ¡Ahorras S/ {savings} con esta tarifa promocional!
                  </p>
                )}

                <div className="my-6 h-px bg-cyan-400/20" />
                <ul className="space-y-2 text-xs text-slate-300">
                  <li>• Servicio: <strong className="text-white">{srv.title}</strong></li>
                  <li>• Dominio: <strong className="text-white">{domainLabel}</strong></li>
                  {nfcPromo > 0 && <li>• Extra: <strong className="text-white">Tarjeta Digital + Chip NFC (+S/ 85)</strong></li>}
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
                <span>Separar mi proyecto por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
