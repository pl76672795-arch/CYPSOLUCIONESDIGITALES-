import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wifi, ShieldCheck, Zap, CheckCircle2 } from 'lucide-react';
import TiltCard from './TiltCard';

export default function HeroNFC3D() {
  const [tapped, setTapped] = useState(false);

  return (
    <div className="relative mx-auto max-w-md">
      {/* Holographic rotating ring behind card */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-4 rounded-full border border-dashed border-cyan-400/20"
      />

      <TiltCard className="relative overflow-hidden p-6 shadow-cyanGlow">
        {/* Metallic NFC Card */}
        <motion.button
          type="button"
          onClick={() => setTapped(!tapped)}
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="group relative block w-full overflow-hidden rounded-2xl border border-cyan-300/40 bg-gradient-to-br from-[#0A1E38] via-[#061326] to-[#0E2A4A] p-5 text-left shadow-2xl"
        >
          {/* Animated sheen sweep */}
          <motion.div
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 3.8, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent"
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo-cyp.webp"
                alt="CyP Soluciones Digitales"
                className="h-10 w-10 rounded-xl border border-cyan-400/40 object-cover"
              />
              <div>
                <span className="block font-display text-sm font-bold text-white">CyP Soluciones</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Smart NFC · 2026
                </span>
              </div>
            </div>
            <Wifi className="h-5 w-5 rotate-90 text-cyan-300" />
          </div>

          <div className="mt-6 flex items-end justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300 border border-cyan-400/30">
                {tapped ? '✓ Perfil NFC Activado' : 'Toca la tarjeta NFC'}
              </span>
              <p className="mt-2 font-display text-lg font-bold text-white">
                {tapped ? 'Web · Catálogo · WhatsApp' : 'Tarjeta Corporativa 3D'}
              </p>
              <p className="text-[11px] text-slate-400">
                {tapped ? 'Guardado en 1 toque sin apps' : 'Chip NFC + Código QR + Perfil Web'}
              </p>
            </div>
            {/* Metallic EMV-style chip */}
            <div className="h-9 w-12 rounded-lg border border-amber-300/60 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 opacity-90 shadow-inner" />
          </div>
        </motion.button>

        {/* Bottom 3 pillars */}
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-navy-950/75 p-2.5 border border-cyan-400/15">
            <Zap className="mx-auto h-4 w-4 text-cyan-400" />
            <span className="mt-1 block text-[10px] font-bold text-white">27 Servicios</span>
          </div>
          <div className="rounded-xl bg-navy-950/75 p-2.5 border border-cyan-400/15">
            <ShieldCheck className="mx-auto h-4 w-4 text-cyan-400" />
            <span className="mt-1 block text-[10px] font-bold text-white">Pago 50/50</span>
          </div>
          <div className="rounded-xl bg-navy-950/75 p-2.5 border border-cyan-400/15">
            <CheckCircle2 className="mx-auto h-4 w-4 text-cyan-400" />
            <span className="mt-1 block text-[10px] font-bold text-white">Full Código</span>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}
