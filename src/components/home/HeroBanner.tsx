'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F6] pt-5 pb-8 lg:py-24 border-b border-[#E8DFD8]">
      {/* ================= MOBILE HERO (< lg): Bright, Minimal Gen-Z Editorial Bento ================= */}
      <div className="lg:hidden px-4 sm:px-6 space-y-5">
        {/* Clean Centered Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-[#F3E8E2] text-[#8F6F2E] px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.18em] uppercase">
            <Sparkles className="w-3 h-3 text-[#C5A059]" />
            <span>Handcrafted Gel Press-Ons</span>
          </div>

          <h1 className="font-serif text-[2.1rem] sm:text-4xl text-[#1F1A18] font-normal leading-[1.08] tracking-tight">
            Salon Nails,{' '}
            <span className="italic font-light text-[#C5A059]">Made to Wear.</span>
          </h1>
        </div>

        {/* Unobstructed 3-Photo Editorial Bento Grid */}
        <div className="grid grid-cols-12 gap-2.5">
          <Link
            href="/shop/leopard-rose-gold-cuff-set"
            className="col-span-7 rounded-2xl overflow-hidden bg-[#F3E8E2] h-[265px] sm:h-[340px] shadow-sm border border-[#E8DFD8] block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/products/leopard-rose-gold-2.jpg"
              alt="Wild Glamour Leopard & Gold Cuffs Press-On Nails"
              className="w-full h-full object-cover object-center"
            />
          </Link>

          <div className="col-span-5 flex flex-col gap-2.5">
            <Link
              href="/shop"
              className="rounded-2xl overflow-hidden bg-[#F3E8E2] h-[127.5px] sm:h-[165px] shadow-sm border border-[#E8DFD8] block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/products/liquid-gold-mirror-1.jpg"
                alt="Liquid Gold Mirror Chrome Nails"
                className="w-full h-full object-cover object-center"
              />
            </Link>
            <Link
              href="/shop"
              className="rounded-2xl overflow-hidden bg-[#F3E8E2] h-[127.5px] sm:h-[165px] shadow-sm border border-[#E8DFD8] block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/products/cat-eye-flower-1.jpg"
                alt="Cat-Eye Floral Couture Nails"
                className="w-full h-full object-cover object-center"
              />
            </Link>
          </div>
        </div>

        {/* Clean Copy + Action Pills */}
        <div className="space-y-3.5 text-center">
          <p className="text-xs sm:text-sm text-[#1F1A18]/75 font-light leading-relaxed max-w-sm mx-auto">
            Multi-layer builder gel, custom-fitted in millimeters, and reusable 3x by <strong>@sleekpolishbyish</strong>.
          </p>

          <div className="grid grid-cols-[1.35fr_1fr] gap-2.5">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-1.5 bg-[#1F1A18] hover:bg-[#C5A059] text-white py-3.5 px-4 rounded-full text-[11px] font-semibold uppercase tracking-widest shadow-md transition-colors"
            >
              <span>Shop All Sets</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/book"
              className="inline-flex items-center justify-center bg-white hover:bg-[#F3E8E2] text-[#1F1A18] border border-[#1F1A18]/20 py-3.5 px-3 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Book / Consult</span>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-3 text-[11px] text-[#8A7F7A] font-medium pt-0.5">
            <span>Builder Gel</span>
            <span>•</span>
            <span>Custom mm Fit</span>
            <span>•</span>
            <span>3x Reusable</span>
          </div>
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
