'use client';

import { motion } from 'framer-motion';

export default function GeminiSparkle() {
  // SVG Path variants for the organic morphing effect
  const starPaths = [
    "M 50 0 Q 52 48 100 50 Q 52 52 50 100 Q 48 52 0 50 Q 48 48 50 0", // Sharp 4-point
    "M 50 5 Q 58 42 95 50 Q 58 58 50 95 Q 42 58 5 50 Q 42 42 50 5",   // Softer, wider
    "M 50 2 Q 45 45 98 50 Q 45 55 50 98 Q 55 55 2 50 Q 55 45 50 2",   // Slightly distorted/organic
    "M 50 0 Q 52 48 100 50 Q 52 52 50 100 Q 48 52 0 50 Q 48 48 50 0"  // Return to sharp
  ];

  return (
    <div className="flex items-center justify-center min-h-[400px] bg-zinc-950 rounded-3xl overflow-hidden relative">
      <div className="relative w-64 h-64">
        
        {/* EXTERNAL INTENSE GLOW */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 z-0"
          style={{
            background: "conic-gradient(from 0deg, #facc15, #4ade80, #3b82f6, #ef4444, #facc15)",
            filter: "blur(60px)",
            borderRadius: "50%",
          }}
        />

        {/* MIDDLE SOFT GLOW (MIMICKING THE SHAPE) */}
        <motion.div
          animate={{
            scale: [1.1, 1.3, 1.1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-4 z-10 opacity-40"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-white blur-xl">
             <motion.path
              animate={{ d: starPaths }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>

        {/* CORE MORPHING STAR */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="relative z-20 w-full h-full"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">
            <defs>
              <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#facc15" /> {/* Yellow */}
                <stop offset="33%" stopColor="#4ade80" /> {/* Green */}
                <stop offset="66%" stopColor="#3b82f6" /> {/* Blue */}
                <stop offset="100%" stopColor="#ef4444" /> {/* Red */}
              </linearGradient>
            </defs>
            <motion.path
              d={starPaths[0]}
              animate={{ 
                d: starPaths,
                fill: [
                  "url(#starGradient)",
                  "url(#starGradient)",
                  "url(#starGradient)",
                  "url(#starGradient)"
                ]
              }}
              transition={{ 
                d: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              }}
              fill="url(#starGradient)"
            />
          </svg>
        </motion.div>

        {/* INTERNAL CENTER BRIGHTNESS */}
        <div className="absolute inset-[40%] bg-white blur-2xl rounded-full z-30 opacity-40" />
      </div>

      {/* TEXT LABEL (OPTIONAL) */}
      <div className="absolute bottom-8 w-full text-center">
        <p className="text-zinc-500 font-mono text-xs tracking-[0.5em] uppercase">Nebula Sparkle Component</p>
      </div>
    </div>
  );
}
