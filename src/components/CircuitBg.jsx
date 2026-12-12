import React from 'react';
import { motion } from 'framer-motion';

export default function CircuitBg() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="cyber-grid absolute inset-0 opacity-70" />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.3, 0.18] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full bg-cyan-500/20 blur-[120px]"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.14, 0.26, 0.14] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute -bottom-32 -right-24 h-[520px] w-[520px] rounded-full bg-blue-600/20 blur-[130px]"
      />
    </div>
  );
}
