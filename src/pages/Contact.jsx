import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQS, waLink } from '../data/siteData';
import { WhatsAppIcon } from '../components/Icons3D';

export default function Contact() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">Soporte &amp; Contacto Directo</span>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">Preguntas Frecuentes</h1>
          <p className="mt-3 text-sm text-slate-300">
            Resolvemos tus dudas al instante para que inicies tu proyecto con total seguridad.
          </p>
        </motion.div>

        <div className="mt-10 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={f.q} className="glass-panel overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="font-display text-base font-bold text-white sm:text-lg">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-cyan-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-cyan-400/15 px-6 pb-5 pt-3 text-sm leading-relaxed text-slate-300">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="glass-panel mt-12 rounded-[32px] p-8 text-center border-cyan-400/40 shadow-cyanGlow">
          <h2 className="font-display text-3xl font-bold text-white">¿Listo para transformar tu idea?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Escríbenos ahora por WhatsApp, cuéntanos qué negocio tienes y te asesoramos sin compromiso.
          </p>
          <a
            href={waLink('Hola CyP Soluciones Digitales, quiero asesoría para iniciar mi proyecto digital.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa mt-6 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Escribir al WhatsApp Oficial</span>
          </a>
        </div>
      </div>
    </div>
  );
}
