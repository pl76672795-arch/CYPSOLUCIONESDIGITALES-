import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ExternalLink, Search } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES, waLink } from '../data/siteData';
import { Icon3D, WhatsAppIcon } from '../components/Icons3D';
import TiltCard from '../components/TiltCard';

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'all';
  const [cat, setCat] = useState(initialCat);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('cat');
    if (paramCat) setCat(paramCat);
  }, [searchParams]);

  const filtered = SERVICES.filter((s) => {
    const matchCat = cat === 'all' || s.category === cat;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.desc.toLowerCase().includes(q) ||
      s.tag.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  function selectCat(id) {
    setCat(id);
    if (id === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ cat: id });
    }
  }

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
            Catálogo Completo · 27 Servicios Especializados
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
            Web, Sistemas, NFC, Trámites Online y Marketing
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Busca por palabra clave o filtra por división para encontrar en segundos la solución exacta que necesitas.
          </p>
        </motion.div>

        {/* Search + Category Filter Panel */}
        <div className="glass-panel mt-8 rounded-3xl p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-3 h-4 w-4 text-cyan-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar: NFC, SUNARP, landing, tienda, restaurante..."
                className="w-full rounded-full border border-cyan-400/30 bg-navy-950/85 py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <p className="text-xs font-bold text-slate-400">
              Mostrando <span className="text-cyan-300">{filtered.length}</span> de {SERVICES.length} servicios
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => selectCat(c.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  cat === c.id
                    ? 'btn-cyber'
                    : 'border border-cyan-400/25 bg-navy-950/70 text-slate-300 hover:border-cyan-400/60 hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((srv) => (
            <TiltCard key={srv.id} className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 p-2.5 border border-cyan-400/30">
                    <Icon3D name={srv.icon} className="h-7 w-7" />
                  </span>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-cyan-400/15 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300">
                      {srv.discountTag}
                    </span>
                    <div className="mt-1">
                      {srv.regularPrice > srv.promoPrice && (
                        <span className="mr-1.5 text-[11px] text-slate-500 line-through">S/ {srv.regularPrice}</span>
                      )}
                      <span className="font-display text-2xl font-bold text-white">
                        {srv.pricePrefix || ''}S/ {srv.promoPrice}
                      </span>
                    </div>
                    {srv.priceSuffix && <span className="block text-[10px] text-slate-400">{srv.priceSuffix}</span>}
                  </div>
                </div>

                <h2 className="mt-4 font-display text-xl font-bold text-white">{srv.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{srv.desc}</p>

                {srv.comPrice && (
                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                    <span className="rounded-full bg-white/5 border border-cyan-400/25 px-2.5 py-0.5 text-slate-200">
                      .com: <strong className="text-cyan-300">S/ {srv.comPrice}</strong>
                    </span>
                    <span className="rounded-full bg-white/5 border border-cyan-400/25 px-2.5 py-0.5 text-slate-200">
                      .pe: <strong className="text-cyan-300">S/ {srv.pePrice}</strong>
                    </span>
                  </div>
                )}

                <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
                  {srv.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <a
                  href={waLink(`Hola CyP Soluciones Digitales, me interesa "${srv.title}" (${srv.pricePrefix || ''}S/ ${srv.promoPrice}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>Cotizar</span>
                </a>
                {srv.externalUrl && (
                  <a
                    href={srv.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-cyan-400/40 py-2.5 text-xs font-bold text-cyan-300 hover:bg-cyan-400/15"
                  >
                    <span>Catálogo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {srv.internalDemoLink && (
                  <Link
                    to={srv.internalDemoLink}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-cyan-400/40 py-2.5 text-xs font-bold text-cyan-300 hover:bg-cyan-400/15"
                  >
                    <span>{srv.internalDemoLabel || 'Ver demos'}</span>
                  </Link>
                )}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </div>
  );
}
