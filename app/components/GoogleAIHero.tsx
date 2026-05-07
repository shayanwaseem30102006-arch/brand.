'use client';

import { motion } from 'framer-motion';

export default function GoogleAIHero() {
  return (
    <section className="relative min-h-[90vh] w-full bg-[#030712] overflow-hidden flex flex-col items-center justify-start pt-40 px-6 font-sans">
      
      {/* 1. BACKGROUND AURORA GLOWS (Ambient Mesh) */}
      <div className="absolute inset-0 pointer-events-none">
        
        {/* Left Glow: Moss green and subtle yellow */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.8, 0.5],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[10%] -left-[10%] w-[70%] h-[70%] blur-[120px] mix-blend-lighten rounded-full"
          style={{
            background: "radial-gradient(circle at center, rgba(34, 197, 94, 0.25), rgba(234, 179, 8, 0.1), transparent 70%)",
          }}
        />

        {/* Right/Top Glow: Magenta/Red into Purple/Blue */}
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.6, 0.9, 0.6],
            x: [0, -40, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[15%] -right-[15%] w-[80%] h-[80%] blur-[140px] mix-blend-lighten rounded-full"
          style={{
            background: "radial-gradient(circle at center, rgba(236, 72, 153, 0.2), rgba(168, 85, 247, 0.15), rgba(59, 130, 246, 0.1), transparent 80%)",
          }}
        />

        {/* Third Center-Bottom Glow: Deep Blue/Cyan */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[30%] left-[20%] w-[60%] h-[60%] blur-[160px] mix-blend-lighten rounded-full"
          style={{
            background: "radial-gradient(circle at center, rgba(59, 130, 246, 0.15), rgba(168, 85, 247, 0.1), transparent 70%)",
          }}
        />
      </div>

      {/* 2. THE CENTRAL STAR */}
      <div className="relative z-10 mb-16">
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="w-24 h-24 md:w-32 md:h-32 flex items-center justify-center relative"
        >
          {/* THE STAR CORE */}
          <div 
            className="absolute inset-0 z-20"
            style={{
              background: "conic-gradient(from 0deg, #ef4444, #3b82f6, #22c55e, #eab308, #ef4444)",
              clipPath: "path('M 50 0 Q 52 48 100 50 Q 52 52 50 100 Q 48 52 0 50 Q 48 48 50 0 Z')",
            }}
          />
          
          {/* THE STAR INTENSE GLOW */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-[-10px] z-10 blur-xl opacity-60"
            style={{
              background: "conic-gradient(from 0deg, #ef4444, #3b82f6, #22c55e, #eab308, #ef4444)",
              clipPath: "path('M 50 0 Q 52 48 100 50 Q 52 52 50 100 Q 48 52 0 50 Q 48 48 50 0 Z')",
            }}
          />
        </motion.div>
        
        {/* CENTER BRIGHTNESS SPOT */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white blur-2xl opacity-40 rounded-full z-30" />
      </div>

      {/* 3. FOREGROUND TEXT */}
      <div className="relative z-20 text-center max-w-4xl mx-auto flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-white text-4xl md:text-7xl font-bold tracking-tight leading-[1.1] md:leading-[1.05] selection:bg-blue-500/30"
        >
          Power your everyday <br className="hidden md:block" /> with a Google AI plan
        </motion.h1>
        
        {/* SUBTEXT (Optional but adds to the look) */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="text-zinc-400 mt-8 text-lg md:text-xl max-w-2xl font-medium tracking-tight"
        >
          Experience advanced AI capabilities across Google One, Workspace, and more.
        </motion.p>
      </div>

    </section>
  );
}
