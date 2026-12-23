'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const HERO_GALLERY = [
  {
    id: 'mocha',
    label: 'Mocha Cat-Eye',
    subtitle: '3D Gold Cuff • Salon Gel',
    image: '/images/products/nails11.1.jpg',
    href: '/shop',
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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F3E8E2]/60 via-[#FAF8F6] to-[#FAF8F6] pt-6 pb-10 lg:py-24 border-b border-[#E8DFD8]">
      {/* ================= MOBILE HERO (< lg): Interactive Resting-Row Photo Reveal ================= */}
      <div className="lg:hidden max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-1.5 bg-[#F3E8E2] text-[#8F6F2E] px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Couture Gel Press-Ons • Reusable 3x</span>
        </div>

        {/* Editorial Headline */}
        <h1 className="font-serif text-[2.1rem] sm:text-5xl font-normal text-[#1F1A18] leading-[1.08] tracking-tight max-w-3xl">
          Wearable Luxury,{' '}
          <span className="italic font-light text-[#C5A059]">Artfully Handcrafted.</span>
        </h1>

        <p className="mt-2.5 text-xs sm:text-base text-[#1F1A18]/75 font-light max-w-xl leading-relaxed">
          Multi-layer builder gel, custom-fitted in millimeters by <strong>@sleekpolishbyish</strong>.
        </p>

        {/* Opened Photograph Stage Above the Resting Row */}
        <div className="relative w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] mt-6 mb-4 flex items-center justify-center">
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

        {/* Resting Row of Thumbnails */}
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

        {/* Mobile CTAs */}
        <div className="mt-5 w-full max-w-md grid grid-cols-[1.3fr_1fr] gap-2.5">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-1.5 bg-[#1F1A18] hover:bg-[#C5A059] text-white py-3.5 px-5 rounded-full text-[11px] font-semibold uppercase tracking-widest shadow-md transition-colors"
          >
            <span>Shop All Sets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/book"
            className="inline-flex items-center justify-center bg-white hover:bg-[#F3E8E2] text-[#1F1A18] border border-[#1F1A18]/20 py-3.5 px-4 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-colors"
          >
            <span>Book / Consult</span>
          </Link>
        </div>
      </div>

      {/* ================= DESKTOP / WINDOW HERO (lg+): Original 2-Column Editorial Layout ================= */}
      <div className="hidden lg:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-12 items-center">
          {/* Left Column (7 cols): Editorial Headline, Copy, Standardized Buttons */}
          <div className="col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-[#C5A059]/15 text-[#8F6F2E] px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Couture Salon Gel Finish • Reusable 3x</span>
            </div>

            <h1 className="font-serif text-6xl xl:text-7xl font-normal text-[#1F1A18] leading-[1.08] tracking-tight">
              Wearable Luxury, <br />
              <span className="italic font-light text-[#C5A059]">Artfully Handcrafted</span> <br />
              for Your Nails.
            </h1>

            <p className="text-lg text-[#1F1A18]/80 max-w-xl font-light leading-relaxed">
              Experience the unmatched luxury of salon-quality gel nails at home in minutes. Hand-painted with multi-layer builder gel, custom-sized to your exact millimeter fit, and reusable up to 3x by nail artist <strong>Ish (@sleekpolishbyish)</strong>.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-start gap-4">
              <Button href="/shop" variant="primary">
                <span>Shop Press-On Nails</span>
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button href="/portfolio" variant="secondary">
                <span>View Full Portfolio</span>
              </Button>
            </div>

            <div className="pt-6 border-t border-[#E8DFD8] flex flex-wrap items-center justify-start gap-6 text-xs text-[#8A7F7A] font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                <span>100% Hand-Painted Gel</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                <span>Custom Sizing in mm</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                <span>Pan-India &amp; Worldwide Fast Shipping</span>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Original Luxury Hero Image Card */}
          <div className="col-span-5 relative w-full">
            <div className="relative w-full">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#F3E8E2] h-[540px] w-full relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/products/leopard-rose-gold-2.jpg"
                  alt="Sleek & Polish Wild Glamour Leopard Handcrafted Press-On Nails by Ish"
                  className="w-full h-full object-cover object-center"
                />

                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md rounded-full px-3.5 py-1.5 shadow-md border border-white/80 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse"></span>
                  <span className="text-[11px] font-bold text-[#1F1A18] tracking-wider uppercase">Handcrafted by Ish</span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-white/80">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">Signature Launch</span>
                        <div className="flex text-[#C5A059]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-2.5 h-2.5 fill-[#C5A059]" />
                          ))}
                        </div>
                      </div>
                      <h4 className="font-serif text-lg text-[#1F1A18] font-medium leading-tight">
                        Wild Glamour Leopard &amp; 3D Gold Cuffs
                      </h4>
                      <p className="text-sm font-bold text-[#1F1A18] mt-1">
                        ₹1,499 <span className="text-[11px] font-normal text-gray-400 line-through ml-1">₹2,099</span>
                        <span className="ml-2 text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">-28%</span>
                      </p>
                    </div>

                    <Link
                      href="/shop/leopard-rose-gold-cuff-set"
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-[#1F1A18] text-white text-[11px] font-semibold tracking-wider uppercase hover:bg-[#C5A059] transition-colors flex-shrink-0 shadow-sm cursor-pointer"
                    >
                      Shop Set
                    </Link>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#C5A059]/15 rounded-full -z-10 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-[#F3E8E2] rounded-full -z-10 blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
