import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Volume2, VolumeX } from 'lucide-react';

const ROUTE_AUDIO = {
  '/': '/audio/guia_inicio.wav',
  '/servicios': '/audio/guia_servicios.wav',
  '/portafolio': '/audio/guia_portafolio.wav',
  '/precios': '/audio/guia_precios.wav',
  '/contacto': '/audio/guia_contacto.wav',
};

const BG_MUSIC_SRC = '/audio/musica_fondo_cyp.mp3';
const VOL_DUCKED = 0.16;
const VOL_FULL = 0.48;

export default function AudioManager() {
  const { pathname } = useLocation();
  const bgRef = useRef(null);
  const voiceRef = useRef(null);
  const unlockedRef = useRef(false);
  const [muted, setMuted] = useState(false);

  // Smooth volume ramp helper for background music
  function fadeBgTo(targetVol) {
    const bg = bgRef.current;
    if (!bg) return;
    const step = (targetVol - bg.volume) / 12;
    let count = 0;
    const id = setInterval(() => {
      count += 1;
      if (!bgRef.current) {
        clearInterval(id);
        return;
      }
      if (count >= 12) {
        bgRef.current.volume = targetVol;
        clearInterval(id);
      } else {
        bgRef.current.volume = Math.max(0, Math.min(1, bgRef.current.volume + step));
      }
    }, 45);
  }

  // Play narrator + ducked background music for current route
  function playForRoute(routePath) {
    const bg = bgRef.current;
    const voice = voiceRef.current;
    if (!bg || !voice || muted) return;

    const voiceSrc = ROUTE_AUDIO[routePath] || ROUTE_AUDIO['/'];
    voice.pause();
    voice.src = voiceSrc;
    voice.currentTime = 0;
    voice.volume = 1.0;

    bg.volume = VOL_DUCKED;
    const bgPromise = bg.paused ? bg.play() : Promise.resolve();
    const voicePromise = voice.play();

    Promise.all([bgPromise, voicePromise])
      .then(() => {
        unlockedRef.current = true;
      })
      .catch(() => {
        // Browser blocked autoplay; will unlock automatically on first user gesture
      });
  }

  // Initialize audio elements once
  useEffect(() => {
    const bg = new Audio(BG_MUSIC_SRC);
    bg.loop = true;
    bg.preload = 'auto';
    bg.volume = VOL_DUCKED;
    bgRef.current = bg;

    const voice = new Audio();
    voice.preload = 'auto';
    voice.volume = 1.0;
    voice.addEventListener('ended', () => {
      fadeBgTo(VOL_FULL);
    });
    voiceRef.current = voice;

    // Unlock on first touch/click/key if browser blocked initial autoplay
    function handleFirstGesture() {
      if (unlockedRef.current) return;
      playForRoute(window.location.pathname);
    }

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      bg.pause();
      voice.pause();
    };
  }, []);

  // Trigger narration whenever route changes
  useEffect(() => {
    if (!muted) {
      playForRoute(pathname);
    }
  }, [pathname]);

  function toggleMute() {
    const bg = bgRef.current;
    const voice = voiceRef.current;
    if (!bg || !voice) return;

    if (!muted) {
      bg.pause();
      voice.pause();
      setMuted(true);
    } else {
      setMuted(false);
      unlockedRef.current = true;
      bg.volume = voice.ended ? VOL_FULL : VOL_DUCKED;
      bg.play().catch(() => {});
      if (!voice.ended && voice.src) {
        voice.play().catch(() => {});
      } else {
        playForRoute(pathname);
      }
    }
  }

  return (
    <button
      type="button"
      onClick={toggleMute}
      aria-label={muted ? 'Activar sonido' : 'Silenciar sonido'}
      title={muted ? 'Activar guía de audio' : 'Silenciar audio'}
      className="fixed bottom-5 left-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/35 bg-navy-950/85 text-cyan-300 backdrop-blur-md transition hover:scale-105 hover:border-cyan-400 hover:text-white"
    >
      {muted ? <VolumeX className="h-4 w-4 text-slate-400" /> : <Volume2 className="h-4 w-4" />}
    </button>
  );
}
