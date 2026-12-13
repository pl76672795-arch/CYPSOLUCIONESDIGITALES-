import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function TiltCard({ children, className = '' }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    }
  }, []);

  function handleMove(e) {
    if (!canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setRotate({ x: -py * 7, y: px * 7 });
  }

  return (
    <motion.div
      onMouseMove={canHover ? handleMove : undefined}
      onMouseLeave={canHover ? () => setRotate({ x: 0, y: 0 }) : undefined}
      animate={canHover ? { rotateX: rotate.x, rotateY: rotate.y } : undefined}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      style={canHover ? { transformStyle: 'preserve-3d', perspective: 1000 } : undefined}
      className={`glass-panel rounded-3xl transition-colors hover:border-cyan-400/50 ${className}`}
    >
      {children}
    </motion.div>
  );
}
