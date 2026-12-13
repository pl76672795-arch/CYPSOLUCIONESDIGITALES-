import React from 'react';
import { Link } from 'react-router-dom';
import { INVITES_CATALOG_URL, NAV_LINKS, waLink } from '../data/siteData';
import { WhatsAppIcon } from './Icons3D';

export default function Footer() {
  return (
    <>
      <footer className="border-t border-cyan-400/15 bg-navy-950/95 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <img src="/logo-cyp.webp" alt="CyP Soluciones Digitales" className="h-14 w-14 rounded-2xl border border-cyan-400/40 object-cover" />
                <div>
                  <p className="font-display text-2xl font-bold text-white">CyP Soluciones Digitales</p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-400">
                    Transformamos ideas en soluciones digitales
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                27 soluciones tecnológicas: páginas web, sistemas a medida, tarjetas y membresías NFC, automatización de ventas 24/7, trámites online (SUNARP, Págalo.pe, RENIEC), asistencia legal y producción comercial.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">Navegación</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="transition hover:text-cyan-300">{l.label}</Link>
                  </li>
                ))}
                <li>
                  <a href={INVITES_CATALOG_URL} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">
                    Catálogo Invitaciones ↗
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">Atención Inmediata</h3>
              <p className="mt-4 text-sm text-slate-400">
                Aprovecha descuentos de 20% a 35% OFF en nuestros Combos Estrella. Separa con el 50% por Yape o Plin y recibe avances reales en vivo.
              </p>
              <a
                href={waLink('Hola CyP Soluciones Digitales, quiero cotizar un proyecto web, NFC o sistema.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp Oficial</span>
              </a>
            </div>
          </div>

          <div className="my-8 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
          <div className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 CyP Soluciones Digitales · Lima, Perú.</p>
            <p>Pagos seguros vía Yape y Plin · Atención 100% online</p>
          </div>
        </div>
      </footer>

      <a
        href={waLink('Hola CyP Soluciones Digitales, vengo de su web y quiero cotizar mi proyecto.')}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-pulse fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-waGreen px-4 py-3 text-xs font-extrabold text-white shadow-waGlow transition hover:scale-105 hover:bg-waHover sm:px-5 sm:py-3.5 sm:text-sm"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>Cotizar ahora</span>
      </a>
    </>
  );
}
