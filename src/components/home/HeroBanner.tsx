'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const MOBILE_HERO_LOOKS = [
  {
    id: 'leopard',
    label: 'Wild Leopard',
    tag: 'Signature Launch',
    title: 'Wild Glamour Leopard & Gold Cuffs',
    image: '/images/products/leopard-rose-gold-2.jpg',
    href: '/shop/leopard-rose-gold-cuff-set',
  },
  {
    id: 'gold',
    label: 'Liquid Gold',
    tag: 'Bestseller',
    title: 'Liquid Gold Mirror Chrome Set',
    image: '/images/products/liquid-gold-mirror-1.jpg',
    href: '/shop',
  },
  {
    id: 'cateye',
    label: 'Cat-Eye Art',
    tag: 'Hand-Painted',
    title: 'Velvet Cat-Eye Floral Couture',
    image: '/images/products/cat-eye-flower-1.jpg',
    href: '/portfolio',
  },
];

export function HeroBanner() {
  const [activeLook, setActiveLook] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLook((prev) => (prev + 1) % MOBILE_HERO_LOOKS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentLook = MOBILE_HERO_LOOKS[activeLook];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F3E8E2]/60 via-[#FAF8F6] to-[#FAF8F6] pt-3 pb-8 lg:py-24 border-b border-[#E8DFD8]">
      {/* ================= MOBILE HERO (< lg): Full-Bleed Editorial Magazine Cover ================= */}
      <div className="lg:hidden px-3 sm:px-6 space-y-3.5">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white bg-[#1F1A18] h-[510px] sm:h-[560px]">
          {/* Background Nail Photography */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentLook.image}
            alt={currentLook.title}
            className="w-full h-full object-cover object-center transition-all duration-700"
          />

          {/* Rich Editorial Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A18] via-[#1F1A18]/35 to-black/25" />

          {/* Top Bar: Brand Craft Pill + Rating */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-md text-[#1F1A18] px-3 py-1.5 rounded-full shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse" />
              <span className="text-[10px] font-bold tracking-wider uppercase">Handcrafted by Ish</span>
            </div>

            <div className="inline-flex items-center gap-1 bg-black/45 backdrop-blur-md text-white px-2.5 py-1.5 rounded-full border border-white/20">
              <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
              <span className="text-[10px] font-bold tracking-wide">4.9 • 3x Reusable</span>
            </div>
          </div>

          {/* Bottom Content Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 space-y-3.5">
            {/* Tappable Look Switcher Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {MOBILE_HERO_LOOKS.map((look, idx) => (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => setActiveLook(idx)}
                  className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                    idx === activeLook
                      ? 'bg-[#C5A059] text-[#1F1A18] shadow-md'
                      : 'bg-white/15 text-white/90 backdrop-blur-md border border-white/20 hover:bg-white/25'
                  }`}
                >
                  {look.label}
                </button>
              ))}
            </div>

            {/* Editorial Headline */}
            <div className="space-y-1.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E6C78B]">
                {currentLook.tag} • Couture Gel Press-Ons
              </p>
              <h1 className="font-serif text-[1.9rem] sm:text-4xl text-white font-normal leading-[1.08] tracking-tight">
                Wearable Luxury,{' '}
                <span className="italic font-light text-[#E6C78B]">Artfully Handcrafted</span>
              </h1>
              <p className="text-xs sm:text-sm text-white/80 font-light leading-snug">
                Salon builder-gel finish custom-fitted in millimeters by <strong>@sleekpolishbyish</strong>.
              </p>
            </div>

            {/* Mobile Action Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-1.5 bg-[#FAF8F6] hover:bg-[#C5A059] text-[#1F1A18] hover:text-white py-3 px-4 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-lg transition-colors"
              >
                <span>Shop Nails</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-1.5 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30 py-3 px-4 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Book / Consult</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Compact Mobile Trust Strip */}
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            '100% Builder Gel',
            'Custom mm Fit',
            'Pan-India Shipping',
          ].map((label) => (
            <div
              key={label}
              className="bg-white/90 border border-[#E8DFD8] rounded-xl py-2 px-1.5 flex items-center justify-center gap-1 shadow-xs"
            >
              <CheckCircle2 className="w-3 h-3 text-[#C5A059] flex-shrink-0" />
              <span className="text-[10px] font-medium text-[#1F1A18] truncate">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= DESKTOP HERO (lg+): Classic 2-Column Editorial Layout ================= */}
      <div className="hidden lg:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clean 2-column grid: 7 cols copy, 5 cols visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Copy Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Category Pill */}
            <div className="inline-flex items-center gap-2 bg-[#C5A059]/15 text-[#8F6F2E] px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-widest uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Couture Salon Gel Finish • Reusable 3x</span>
            </div>

            {/* Editorial Headline */}
            <h1 className="font-serif text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#1F1A18] leading-[1.1] tracking-tight">
              Wearable Luxury, <br />
              <span className="italic font-light text-[#C5A059]">Artfully Handcrafted</span> <br />
              for Your Nails.
            </h1>

            {/* Sub-copy with generous breathing room */}
            <p className="text-sm sm:text-base md:text-lg text-[#1F1A18]/80 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Experience the unmatched luxury of salon-quality gel nails at home in minutes. Hand-painted with multi-layer builder gel, custom-sized to your exact millimeter fit, and reusable up to 3x by nail artist <strong>Ish (@sleekpolishbyish)</strong>.
            </p>

            {/* Cleanly Aligned Hero CTAs */}
            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <Button href="/shop" variant="primary" className="w-full sm:w-auto justify-center">
                <span>Shop Press-On Nails</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              
              <Button href="/portfolio" variant="secondary" className="w-full sm:w-auto justify-center">
                <span>View Full Portfolio</span>
              </Button>
            </div>

            {/* Mini Trust Row */}
            <div className="pt-4 sm:pt-6 border-t border-[#E8DFD8] flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 sm:gap-6 text-[11px] sm:text-xs text-[#8A7F7A] font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C5A059]" />
                <span>100% Hand-Painted Gel</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C5A059]" />
                <span>Custom Sizing in mm</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C5A059]" />
                <span>Pan-India & Worldwide Shipping</span>
              </div>
            </div>
          </div>

          {/* Visual Column: First on mobile for immediate visual impact */}
          <div className="order-1 lg:order-2 lg:col-span-5 relative w-full">
            <div className="relative w-full">
              
              {/* Main Luxury Hero Image Card */}
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl border-2 sm:border-4 border-white bg-[#F3E8E2] h-[340px] sm:h-[460px] lg:h-[540px] w-full relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/products/leopard-rose-gold-2.jpg"
                  alt="Sleek & Polish Wild Glamour Leopard Handcrafted Press-On Nails by Ish"
                  className="w-full h-full object-cover object-center"
                />

                {/* Top Floating Badge */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-white/95 backdrop-blur-md rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 shadow-md border border-white/80 flex items-center gap-1.5 sm:gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse"></span>
                  <span className="text-[10px] sm:text-[11px] font-bold text-[#1F1A18] tracking-wider uppercase">Handcrafted by Ish</span>
                </div>
                
                {/* Well-padded floating caption card at bottom */}
                <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-6 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-3.5 sm:p-5 shadow-xl border border-white/80">
                  <div className="flex items-center justify-between gap-2.5 sm:gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5 sm:mb-1">
                        <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">Signature Launch</span>
                        <div className="flex text-[#C5A059]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-2.5 h-2.5 fill-[#C5A059]" />
                          ))}
                        </div>
                      </div>
                      <h4 className="font-serif text-sm sm:text-lg text-[#1F1A18] font-medium leading-tight truncate sm:whitespace-normal">
                        Wild Glamour Leopard & 3D Gold Cuffs
                      </h4>
                      <p className="text-xs sm:text-sm font-bold text-[#1F1A18] mt-0.5 sm:mt-1">
                        ₹1,499 <span className="text-[10px] sm:text-[11px] font-normal text-gray-400 line-through ml-1">₹2,099</span>
                        <span className="ml-1.5 sm:ml-2 text-[9px] sm:text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">-28%</span>
                      </p>
                    </div>
                    
                    <Link
                      href="/shop/leopard-rose-gold-cuff-set"
                      className="inline-flex items-center justify-center px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#1F1A18] text-white text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase hover:bg-[#C5A059] transition-colors flex-shrink-0 shadow-sm cursor-pointer"
                    >
                      Shop Set
                    </Link>
                  </div>
                </div>
              </div>

              {/* Decorative Subtle Background Accents */}
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#C5A059]/15 rounded-full -z-10 blur-2xl hidden sm:block" />
              <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-[#F3E8E2] rounded-full -z-10 blur-xl hidden sm:block" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
