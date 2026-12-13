import React, { useState } from 'react';
import { motion } from 'framer-motion';

function SmartVisualWrapper({ imgSrc, alt, children }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#030914] sm:h-52">
      {imgSrc && imgOk ? (
        <img
          src={imgSrc}
          alt={alt}
          onError={() => setImgOk(false)}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      ) : (
        children
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040B16]/75 via-transparent to-transparent" />
    </div>
  );
}

export function PillarVisual({ id }) {
  if (id === 'web') {
    return (
      <SmartVisualWrapper imgSrc="/visuals/pillar_web.jpg" alt="Desarrollo Web y Sistemas">
        <div className="relative flex h-full w-full items-center justify-center p-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,210,255,0.22),transparent_60%)]" />
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-[82%] rounded-xl border border-cyan-400/35 bg-navy-900/90 p-3 shadow-[0_18px_40px_rgba(0,210,255,0.18)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="rounded-full bg-cyan-400/15 px-2.5 py-0.5 font-mono text-[9px] text-cyan-300">
                tunegocio.com · 99/100
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              <div className="col-span-2 space-y-1.5">
                <div className="h-2.5 w-3/4 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500" />
                <div className="h-2 w-full rounded-full bg-white/15" />
                <div className="h-2 w-2/3 rounded-full bg-white/10" />
                <div className="mt-2 flex gap-1.5 pt-1">
                  <span className="h-4 w-14 rounded-full bg-cyan-400/80" />
                  <span className="h-4 w-12 rounded-full bg-emerald-400/70" />
                </div>
              </div>
              <div className="flex flex-col justify-end gap-1 rounded-lg bg-navy-950/80 p-2 border border-cyan-400/20">
                <div className="flex items-end gap-1 h-12">
                  {[45, 70, 55, 95].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{ height: [`${h * 0.6}%`, `${h}%`, `${h * 0.75}%`] }}
                      transition={{ duration: 2.6, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-cyan-300"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-3 right-4 w-16 rounded-xl border border-cyan-300/50 bg-navy-950/95 p-1.5 shadow-xl"
          >
            <div className="mx-auto mb-1.5 h-1 w-5 rounded-full bg-white/25" />
            <div className="h-8 rounded-md bg-gradient-to-br from-cyan-400/35 to-blue-600/35 border border-cyan-400/30" />
            <div className="mt-1.5 h-2.5 w-full rounded-full bg-emerald-400/80" />
          </motion.div>
        </div>
      </SmartVisualWrapper>
    );
  }

  if (id === 'nfc') {
    return (
      <SmartVisualWrapper imgSrc="/visuals/pillar_nfc.jpg" alt="Tecnología NFC y Automatización">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,210,255,0.22),transparent_65%)]" />
          {[1, 2, 3].map((ring) => (
            <motion.span
              key={ring}
              animate={{ scale: [0.7, 1.45], opacity: [0.6, 0] }}
              transition={{ duration: 2.6, delay: ring * 0.75, repeat: Infinity, ease: 'easeOut' }}
              className="absolute h-28 w-28 rounded-full border border-cyan-400/60"
            />
          ))}
          <motion.div
            animate={{ rotateZ: [-3, 3, -3], y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 w-52 rounded-2xl border border-cyan-300/50 bg-gradient-to-br from-[#0B2240] via-[#061326] to-[#0D2C52] p-4 shadow-[0_14px_34px_rgba(0,210,255,0.25)]"
          >
            <div className="flex items-center justify-between">
              <div className="h-6 w-8 rounded bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-cyan-300">
                NFC · 24/7
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-bold text-white">Toque Inteligente</span>
                <span className="block text-[9px] text-cyan-300/80">Perfil · Membresía VIP</span>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            </div>
          </motion.div>
        </div>
      </SmartVisualWrapper>
    );
  }

  if (id === 'legal') {
    return (
      <SmartVisualWrapper imgSrc="/visuals/pillar_legal.jpg" alt="División Legal y Trámites Online">
        <div className="relative flex h-full w-full items-center justify-center p-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(245,158,11,0.18),transparent_65%)]" />
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-[84%] rounded-2xl border border-amber-400/35 bg-navy-950/90 p-3.5 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-amber-400/15 pb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                Gestión Confidencial
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-bold text-emerald-300">
                100% Online
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              {[
                ['SUNARP · CRI y Vigencias', 'Listo ✓'],
                ['Págalo.pe · Tasas Judiciales', 'Pagado ✓'],
                ['CEJ · Escritos & Anexos PDF', 'Verificado ✓'],
              ].map(([lbl, st]) => (
                <div key={lbl} className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5 text-[10px]">
                  <span className="font-semibold text-slate-200">{lbl}</span>
                  <span className="font-bold text-amber-300">{st}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </SmartVisualWrapper>
    );
  }

  return (
    <SmartVisualWrapper imgSrc="/visuals/pillar_marketing.jpg" alt="Video Comercial, Marca y Eventos">
      <div className="relative flex h-full w-full items-center justify-center gap-4 p-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(16,185,129,0.2),transparent_65%)]" />
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-36 w-24 flex-col justify-between rounded-2xl border border-emerald-400/40 bg-gradient-to-b from-emerald-950/80 to-navy-950 p-2.5 shadow-lg"
        >
          <span className="rounded-full bg-rose-500/80 px-2 py-0.5 text-center text-[8px] font-extrabold text-white">
            REELS · HD
          </span>
          <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-cyan-400/20 border border-cyan-300/60">
            <span className="ml-0.5 block h-0 w-0 border-y-[5px] border-l-[9px] border-y-transparent border-l-cyan-300" />
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
            <motion.div
              animate={{ width: ['15%', '95%', '15%'] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400"
            />
          </div>
        </motion.div>

        <div className="w-48 space-y-2 rounded-2xl border border-white/10 bg-navy-950/85 p-3">
          <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-cyan-300">
            <span>Jingle &amp; Motion</span>
            <span>60 FPS</span>
          </div>
          <div className="flex h-12 items-end gap-1.5 pt-1">
            {[40, 85, 60, 100, 50, 90, 65, 80].map((h, i) => (
              <motion.span
                key={i}
                animate={{ height: [`${h * 0.35}%`, `${h}%`, `${h * 0.45}%`] }}
                transition={{ duration: 1.4, delay: i * 0.12, repeat: Infinity, ease: 'easeInOut' }}
                className="flex-1 rounded-full bg-gradient-to-t from-emerald-500 via-cyan-400 to-sky-200"
              />
            ))}
          </div>
          <div className="flex justify-between text-[9px] text-slate-400">
            <span>TikTok Ads</span>
            <span className="text-emerald-300 font-bold">Branding Pro</span>
          </div>
        </div>
      </div>
    </SmartVisualWrapper>
  );
}
