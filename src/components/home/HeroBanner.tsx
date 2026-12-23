'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

const HERO_GALLERY = [
  {
    id: 'leopard',
    label: 'Wild Leopard',
    subtitle: '3D Gold Cuffs • ₹1,499',
    image: '/images/products/leopard-rose-gold-2.jpg',
    href: '/shop/leopard-rose-gold-cuff-set',
  },
  {
    id: 'gold',
    label: 'Liquid Gold',
    subtitle: 'Mirror Chrome • Salon Gel',
    image: '/images/products/liquid-gold-mirror-1.jpg',
    href: '/shop',
  },
  {
    id: 'cateye',
    label: 'Cat-Eye Art',
    subtitle: 'Hand-Painted Floral',
    image: '/images/products/cat-eye-flower-1.jpg',
    href: '/shop',
  },
  {
    id: 'espresso',
    label: 'Espresso Cuff',
    subtitle: 'Warm Tortoise & Gold',
    image: '/images/products/espresso-cream-cuff-1.jpg',
    href: '/shop',
  },
  {
    id: 'lemon',
    label: 'Lemon Star',
    subtitle: 'Glossy Summer Set',
    image: '/images/products/lemon-star-flower-1.jpg',
    href: '/shop',
  },
];

export function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_GALLERY[activeIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F3E8E2]/50 via-[#FAF8F6] to-[#FAF8F6] pt-6 pb-10 sm:py-12 lg:py-16 border-b border-[#E8DFD8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-1.5 bg-[#F3E8E2] text-[#8F6F2E] px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Couture Gel Press-Ons • Reusable 3x</span>
        </div>

        {/* Editorial Headline */}
        <h1 className="font-serif text-[2.1rem] sm:text-5xl lg:text-6xl font-normal text-[#1F1A18] leading-[1.08] tracking-tight max-w-3xl">
          Wearable Luxury,{' '}
          <span className="italic font-light text-[#C5A059]">Artfully Handcrafted.</span>
        </h1>

        <p className="mt-2.5 text-xs sm:text-base text-[#1F1A18]/75 font-light max-w-xl leading-relaxed">
          Multi-layer builder gel, custom-fitted in millimeters by <strong>@sleekpolishbyish</strong>.
        </p>

        {/* Opened Photograph Stage Above the Resting Row */}
        <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg h-[260px] sm:h-[320px] lg:h-[350px] mt-6 mb-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 24, scale: 0.92, rotate: -2 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -16, scale: 0.95, rotate: 2 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#F3E8E2] group"
            >
              <Link href={current.href} className="block w-full h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.image}
                  alt={current.label}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                {/* Minimal Floating Label Pill */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-white/80">
                  <div className="text-left min-w-0">
                    <p className="font-serif text-sm sm:text-base text-[#1F1A18] font-medium leading-tight truncate">
                      {current.label}
                    </p>
                    <p className="text-[10px] sm:text-xs text-[#8A7F7A] truncate">
                      {current.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-[#1F1A18] text-white px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider flex-shrink-0">
                    <span>View</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Resting Row of Thumbnails (Hover or Tap to Open Above) */}
        <div
          className="flex items-center justify-center gap-2 sm:gap-3.5 py-2 px-1 max-w-full overflow-x-auto"
          aria-label="Nail collection preview row"
        >
          {HERO_GALLERY.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Preview ${item.label}`}
                className={`relative flex-shrink-0 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer border-2 ${
                  isActive
                    ? 'w-16 h-20 sm:w-20 sm:h-24 -translate-y-1.5 border-[#C5A059] shadow-lg ring-2 ring-[#C5A059]/30'
                    : 'w-13 h-16 sm:w-16 sm:h-20 border-white/80 opacity-75 hover:opacity-100 hover:-translate-y-1 shadow-sm'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover object-center"
                />
              </button>
            );
          })}
        </div>

        {/* Primary & Secondary CTAs */}
        <div className="mt-5 w-full max-w-md grid grid-cols-[1.3fr_1fr] sm:flex sm:w-auto sm:items-center sm:justify-center gap-2.5 sm:gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-1.5 bg-[#1F1A18] hover:bg-[#C5A059] text-white py-3.5 px-5 sm:px-8 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-widest shadow-md transition-colors"
          >
            <span>Shop All Sets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/book"
            className="inline-flex items-center justify-center bg-white hover:bg-[#F3E8E2] text-[#1F1A18] border border-[#1F1A18]/20 py-3.5 px-4 sm:px-7 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <span>Book / Consult</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
