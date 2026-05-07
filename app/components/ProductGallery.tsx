'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type ProductGalleryProps = {
  images: string[];
  title: string;
};

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. AUTO-SLIDE: Change image every 4 seconds
  useEffect(() => {
    if (images.length <= 1 || isZoomed) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length, isZoomed]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // 2. ZOOM LOGIC: Handle single-click toggle, double-click open, and pan
  const handleToggleZoom = (e: React.MouseEvent) => {
    setIsZoomed(!isZoomed);
  };

  const handleOpenImage = (e: React.MouseEvent) => {
    window.open(images[activeIndex], '_blank');
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isZoomed || !containerRef.current) return;

    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-[4/5] bg-slate-100 rounded-3xl border border-slate-200 flex items-center justify-center text-slate-300 font-medium italic">
        No Images Available
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Main Image Container */}
      <div 
        ref={containerRef}
        onClick={handleToggleZoom}
        onDoubleClick={handleOpenImage}
        onMouseMove={handleMouseMove}
        className={`w-full aspect-[4/5] bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 shadow-2xl relative group select-none transition-shadow duration-300 ${isZoomed ? 'shadow-inner' : ''}`}
        style={{ cursor: isZoomed ? 'zoom-out' : 'zoom-in' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full relative"
          >
            <motion.img
              src={images[activeIndex]}
              alt={`${title} - view ${activeIndex + 1}`}
              className="w-full h-full object-cover transition-transform duration-100 ease-out"
              style={{
                transform: isZoomed ? 'scale(2.5)' : 'scale(1)',
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* NAVIGATION ARROWS */}
        {!isZoomed && images.length > 1 && (
          <>
            <button 
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-slate-100 text-slate-900 opacity-0 group-hover:opacity-100 transition-all hover:bg-black hover:text-white z-20 shadow-lg"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-slate-100 text-slate-900 opacity-0 group-hover:opacity-100 transition-all hover:bg-black hover:text-white z-20 shadow-lg"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* ZOOM INDICATOR */}
        {!isZoomed && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-[10px] font-black uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 transition-opacity">
            Click to Magnify
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative w-20 h-24 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                idx === activeIndex 
                  ? 'border-black opacity-100 scale-100 shadow-xl shadow-slate-200' 
                  : 'border-transparent opacity-50 scale-95 hover:opacity-80'
              }`}
            >
              <img src={img} alt={`${title} thumb ${idx}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
