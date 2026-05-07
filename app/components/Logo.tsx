'use client';

import { motion } from 'framer-motion';

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative inline-block cursor-pointer group ${className}`}>
      {/* Enhanced multi-color glowing background with aggressive shape-shifting */}
      <motion.div
        animate={{
          scale: [1, 1.4, 1.2, 1.5, 1.3, 1],
          opacity: [0.4, 0.7, 0.5, 0.8, 0.6, 0.4],
          rotate: [0, 120, 240, 360],
          backgroundColor: [
            "rgba(56, 189, 248, 0.6)",  // Sky 400
            "rgba(168, 85, 247, 0.6)",  // Purple 500
            "rgba(236, 72, 153, 0.6)",  // Pink 500
            "rgba(56, 189, 248, 0.6)"   // Back to Sky
          ],
          borderRadius: [
            "30% 70% 70% 30% / 30% 30% 70% 70%",
            "50% 50% 20% 80% / 25% 80% 20% 75%",
            "67% 33% 47% 53% / 37% 20% 80% 63%",
            "39% 61% 74% 26% / 64% 57% 43% 36%",
            "30% 70% 70% 30% / 30% 30% 70% 70%"
          ],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-[-15px] z-0"
        style={{
          filter: "blur(30px)",
        }}
      />
      
      {/* Intense secondary glow */}
      <motion.div
        animate={{
          rotate: [360, 0],
          opacity: [0.3, 0.6, 0.4, 0.7, 0.3],
          scale: [1.2, 1, 1.3, 1.1, 1.2],
          borderRadius: [
            "50% 50% 50% 50%",
            "40% 60% 70% 30% / 40% 40% 60% 60%",
            "60% 40% 30% 70% / 50% 50% 50% 50%",
            "50% 50% 50% 50%"
          ]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-[-20px] z-0"
        style={{
          background: "conic-gradient(from 0deg, #38bdf8, #a855f7, #ec4899, #38bdf8)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative z-10 text-2xl font-black tracking-tighter text-slate-900">
        BRAND<span className="text-slate-400">.</span>
      </div>
    </div>
  );
}
