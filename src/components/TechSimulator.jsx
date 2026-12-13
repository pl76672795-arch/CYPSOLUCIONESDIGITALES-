import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, ShoppingCart, Smartphone, Wifi } from 'lucide-react';
import { waLink } from '../data/siteData';

const STORE_ITEMS = [
  { id: 'cemento', name: 'Bolsa Cemento Sol 42.5 kg', price: 32 },
  { id: 'fierro', name: 'Varilla Fierro 1/2" (und)', price: 38 },
  { id: 'pintura', name: 'Balde Pintura Látex 4L', price: 65 },
];

export default function TechSimulator() {
  const [tab, setTab] = useState('nfc');
  const [nfcOpen, setNfcOpen] = useState(false);
  const [chatStep, setChatStep] = useState(1);
  const [cart, setCart] = useState({ cemento: 2, fierro: 1, pintura: 0 });

  const totalStore = STORE_ITEMS.reduce((acc, it) => acc + it.price * (cart[it.id] || 0), 0);

  return (
    <section className="border-t border-cyan-400/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
            Demostración Interactiva en Vivo
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            Prueba nuestra tecnología ahora mismo
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            Toca cada pestaña para experimentar cómo funcionan nuestras tarjetas NFC, los asistentes automáticos 24/7 y los cotizadores para tiendas.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {[
            { id: 'nfc', label: '1. Toque NFC 3D', icon: Wifi },
            { id: 'bot', label: '2. Ventas 24/7', icon: MessageSquare },
            { id: 'store', label: '3. Cotizador Tienda', icon: ShoppingCart },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
                  active
                    ? 'btn-cyber'
                    : 'border border-cyan-400/25 bg-navy-900/70 text-slate-300 hover:border-cyan-400/60 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="glass-panel mx-auto mt-8 max-w-4xl rounded-[32px] p-6 sm:p-10 border-cyan-400/30 shadow-cyanGlow">
          <AnimatePresence mode="wait">
            {tab === 'nfc' && (
              <motion.div
                key="nfc"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid items-center gap-8 md:grid-cols-2"
              >
                <div>
                  <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    25% OFF · Lanzamiento NFC
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    Un toque y tu cliente ya tiene todo
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Ideal para tarjetas personales corporativas (S/ 85) y membresías VIP en restaurantes (desde S/ 290). Toca el botón para simular el acercamiento NFC.
                  </p>
                  <button
                    type="button"
                    onClick={() => setNfcOpen(!nfcOpen)}
                    className="btn-cyber mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-extrabold"
                  >
                    <Smartphone className="h-4 w-4" />
                    <span>{nfcOpen ? 'Reiniciar simulación' : 'Simular toque NFC'}</span>
                  </button>
                </div>

                <div className="rounded-3xl border border-cyan-400/30 bg-navy-950/90 p-5 text-center">
                  {!nfcOpen ? (
                    <div className="py-10">
                      <Wifi className="mx-auto h-10 w-10 rotate-90 text-cyan-400 animate-pulse" />
                      <p className="mt-3 font-display text-base font-bold text-white">Esperando toque NFC...</p>
                      <p className="mt-1 text-xs text-slate-400">Pulsa «Simular toque NFC» para ver el resultado</p>
                    </div>
                  ) : (
                    <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-3">
                      <img src="/logo-cyp.webp" alt="Perfil" className="mx-auto h-14 w-14 rounded-2xl border border-cyan-400/50" />
                      <div>
                        <p className="font-display text-lg font-bold text-white">Restaurante / Estudio VIP</p>
                        <p className="text-[11px] text-cyan-300">Perfil NFC Verificado · Lima, Perú</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] font-bold">
                        <span className="rounded-xl bg-cyan-400/20 py-2 text-cyan-200">Guardar Contacto</span>
                        <span className="rounded-xl bg-emerald-500/20 py-2 text-emerald-300">WhatsApp Directo</span>
                        <span className="rounded-xl bg-white/10 py-2 text-white">Ver Carta / Web</span>
                        <span className="rounded-xl bg-amber-400/20 py-2 text-amber-200">Puntos VIP: 120 ★</span>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {tab === 'bot' && (
              <motion.div
                key="bot"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid items-center gap-8 md:grid-cols-2"
              >
                <div>
                  <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    30% OFF · Ventas 24/7
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    Atiende y cierra clientes mientras duermes
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Asistentes virtuales inteligentes en WhatsApp, Instagram y tu web que responden precios en 2 segundos y agendan citas automáticamente.
                  </p>
                  <button
                    type="button"
                    onClick={() => setChatStep((s) => (s >= 3 ? 1 : s + 1))}
                    className="btn-cyber mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-extrabold"
                  >
                    <span>{chatStep >= 3 ? 'Reiniciar chat' : 'Ver siguiente respuesta →'}</span>
                  </button>
                </div>

                <div className="space-y-2.5 rounded-3xl border border-cyan-400/30 bg-navy-950/90 p-5 text-xs">
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-600/30 px-3.5 py-2.5 text-white">
                    Hola, ¿tienen disponibilidad hoy a las 4 pm y cuál es el precio?
                  </div>
                  {chatStep >= 1 && (
                    <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-cyan-400/15 border border-cyan-400/25 px-3.5 py-2.5 text-slate-200">
                      ¡Hola! Sí tenemos cupo hoy a las 4:00 pm. El servicio está en promo a S/ 150. ¿Deseas reservar ese horario?
                    </div>
                  )}
                  {chatStep >= 2 && (
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-600/30 px-3.5 py-2.5 text-white">
                      Sí por favor, a nombre de Carlos.
                    </div>
                  )}
                  {chatStep >= 3 && (
                    <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-cyan-400/15 border border-cyan-400/25 px-3.5 py-2.5 text-cyan-200 font-semibold">
                      ✓ ¡Listo Carlos! Cita agendada para hoy 4:00 pm. Te envié el recordatorio y nuestra ubicación.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {tab === 'store' && (
              <motion.div
                key="store"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid items-center gap-8 md:grid-cols-2"
              >
                <div>
                  <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    20% OFF · Tiendas y Ferreterías
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    Tus clientes cotizan solos en 10 segundos
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Prueba sumar cantidades a la derecha: así llegan los pedidos ordenados y calculados directo a tu WhatsApp.
                  </p>
                  <a
                    href={waLink('Hola CyP Soluciones Digitales, probé el simulador y quiero un Catálogo + Cotizador para mi tienda/ferretería.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wa mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold"
                  >
                    <span>Quiero este cotizador (S/ 390)</span>
                  </a>
                </div>

                <div className="space-y-2.5 rounded-3xl border border-cyan-400/30 bg-navy-950/90 p-5 text-xs">
                  {STORE_ITEMS.map((it) => (
                    <div key={it.id} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5">
                      <div>
                        <p className="font-bold text-white">{it.name}</p>
                        <p className="text-[11px] text-cyan-300">S/ {it.price}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCart((c) => ({ ...c, [it.id]: Math.max(0, (c[it.id] || 0) - 1) }))}
                          className="h-7 w-7 rounded-lg bg-white/10 font-bold text-white hover:bg-cyan-400/30"
                        >
                          -
                        </button>
                        <span className="w-5 text-center font-bold text-white">{cart[it.id] || 0}</span>
                        <button
                          type="button"
                          onClick={() => setCart((c) => ({ ...c, [it.id]: (c[it.id] || 0) + 1 }))}
                          className="h-7 w-7 rounded-lg bg-cyan-400/20 font-bold text-cyan-200 hover:bg-cyan-400/40"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between border-t border-cyan-400/20 pt-3 font-display text-base font-bold text-white">
                    <span>Total Pedido:</span>
                    <span className="text-cyan-300">S/ {totalStore}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
