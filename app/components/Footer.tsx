'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Globe, Link as LinkIcon, MessageSquare, Mail } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 pt-20 pb-10 text-slate-400 font-sans mt-auto overflow-hidden">
      {/* --- GEMINI STYLE GLOWS --- */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full will-change-transform"
          style={{
            background: "radial-gradient(circle, #38bdf8 0%, transparent 70%)",
            filter: "blur(80px)",
            transform: "translate3d(0,0,0)",
            backfaceVisibility: "hidden",
          }}
        />
        <motion.div
          animate={{
            scale: [1.15, 1, 1.15],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full will-change-transform"
          style={{
            background: "radial-gradient(circle, #a855f7 0%, transparent 70%)",
            filter: "blur(70px)",
            transform: "translate3d(0,0,0)",
            backfaceVisibility: "hidden",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="mb-6 block brightness-0 invert">
              <Logo />
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 max-w-xs font-medium">
              A curated collection of premium quality clothing and accessories. Designed for the modern individual who values both comfort and timeless style.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Collections</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/" className="hover:text-white transition-colors">All Apparel</Link></li>
              <li><Link href="/forge" className="hover:text-white transition-colors">Media Forge</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Sale</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Support</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Order Tracking</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Size Guide</Link></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="w-11 h-11 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-white hover:text-black transition-all shadow-sm text-white">
                <LinkIcon size={18} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-white hover:text-black transition-all shadow-sm text-white">
                <MessageSquare size={18} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-white hover:text-black transition-all shadow-sm text-white">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-slate-900 text-[11px] font-bold text-slate-600 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Brand Apparel. All rights reserved.</p>
          <div className="flex gap-6 mt-6 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
