'use client';

import { motion } from 'framer-motion';

export default function BacksideBackground() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-slate-950">
      {/* Shape 1: Floating Gray Orb */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [-30, 30, -30],
          y: [-20, 20, -20],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[10%] left-[5%] w-[60vw] h-[60vw] rounded-full监测 will-change-transform"
        style={{
          background: "radial-gradient(circle, #64748b 0%, transparent 70%)",
          filter: "blur(90px)",
          transform: "translate3d(0,0,0)",
        }}
      />

      {/* Shape 2: Darkslate Subtle Pulse */}
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.1, 0.2, 0.1],
          x: [40, -40, 40],
          y: [30, -30, 30],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[15%] right-[5%] w-[50vw] h-[50vw] rounded-full will-change-transform"
        style={{
          background: "radial-gradient(circle, #475569 0%, transparent 70%)",
          filter: "blur(110px)",
          transform: "translate3d(0,0,0)",
        }}
      />

      {/* Shape 3: Center Ambient Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full will-change-transform"
        style={{
          background: "radial-gradient(circle, #1e293b 0%, transparent 75%)",
          filter: "blur(130px)",
          transform: "translate3d(-50%,-50%,0)",
        }}
      />
    </div>
  );
}
