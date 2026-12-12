import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, waLink } from '../data/siteData';
import { WhatsAppIcon } from './Icons3D';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-400/15 bg-navy-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 group">
          <img
            src="/logo-cyp.webp"
            alt="Logo CyP Soluciones Digitales"
            className="h-11 w-11 rounded-xl border border-cyan-400/40 object-cover shadow-cyanGlow transition group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-white">
              CyP <span className="text-cyan-400">Soluciones</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Tecnología &amp; Desarrollo
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/45'
                    : item.badge
                      ? 'border border-cyan-400/40 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-400/20'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink('Hola CyP Soluciones Digitales, quiero aprovechar el 20% OFF y cotizar un proyecto.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa hidden items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Cotizar 20% OFF</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-navy-900 text-cyan-300 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-cyan-400/15 bg-navy-950/98 px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-bold ${
                  pathname === item.to ? 'bg-cyan-400/15 text-cyan-300' : 'text-slate-200 hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={waLink('Hola CyP Soluciones Digitales, quiero cotizar mi proyecto con el 20% OFF.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa mt-3 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Escribir al WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
