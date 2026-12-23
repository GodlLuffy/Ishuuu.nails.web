import React from 'react';
import Link from 'next/link';
import { Sparkles, CheckCircle2, Ruler, Layers, Repeat, ShieldCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'About Us | Sleek Polish by Ish',
  description:
    'Learn the story behind Sleek Polish by Ish (@sleekpolishbyish) — handcrafted salon-grade builder gel press-on nails, custom millimeter sizing, and reusable luxury.',
};

const CRAFT_PILLARS = [
  {
    icon: Layers,
    title: 'Salon-Grade Builder Gel',
    description:
      'Every nail is sculpted and hand-painted with multiple layers of professional builder gel, micro-art, and high-gloss top coats — never flimsy mass-produced plastic.',
  },
  {
    icon: Ruler,
    title: 'Tailored Millimeter Fit',
    description:
      'Available in standard XS–L sizes or custom-measured in millimeters from thumb to pinky so every nail sits flush and natural on your nail bed.',
  },
  {
    icon: Repeat,
    title: 'Reusable Up to 3x',
    description:
      'Wear with adhesive tabs for weekend events or nail glue for 2+ weeks of salon-level hold, then gently remove and reuse your set up to three times.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F6] min-h-screen">
      {/* Top Editorial Banner */}
      <section className="bg-gradient-to-b from-[#F3E8E2]/70 to-[#FAF8F6] pt-12 pb-10 sm:py-16 border-b border-[#E8DFD8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#C5A059]/15 text-[#8F6F2E] px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>About Sleek &amp; Polish</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#1F1A18] font-normal leading-tight">
            Wearable Nail Couture, <span className="italic font-light text-[#C5A059]">Handcrafted by Ish</span>
          </h1>
          <p className="text-sm sm:text-base text-[#1F1A18]/80 font-light leading-relaxed max-w-2xl mx-auto">
            Sleek &amp; Polish by Ish brings the precision of a luxury nail studio to effortless, reusable press-on sets — designed to protect your natural nails while delivering unmistakable salon artistry.
          </p>
        </div>
      </section>

      {/* Brand Story & Founder Philosophy */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#E8DFD8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            {/* Image & Founder Quote */}
            <div className="relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/5] bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/products/nails7.1.jpg"
                    alt="Sleek Polish handcrafted salon nail artistry by Ish"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-[#E8DFD8] max-w-xs mx-auto sm:mx-0">
                  <p className="font-serif italic text-xs text-[#1F1A18] leading-relaxed">
                    &ldquo;Press-on nails shouldn&apos;t look like plastic. They should feel like salon couture sculpted specifically for your hands.&rdquo;
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] mt-2">
                    — Ish (@sleekpolishbyish)
                  </p>
                </div>
              </div>
            </div>

            {/* Story Copy */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Story</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-[#1F1A18] font-normal leading-tight">
                Salon Artistry Without The 3-Hour Chair Time.
              </h2>

              <div className="space-y-4 text-sm text-[#1F1A18]/80 font-light leading-relaxed">
                <p>
                  Founded by nail artist <strong>Ish (@sleekpolishbyish)</strong>, Sleek &amp; Polish was created for anyone who loves bespoke bridal nails, glazed chrome, 3D charms, and clean minimalist sets without damaging their natural nails or spending hours at a salon.
                </p>
                <p>
                  Each set is made to order by hand — never factory-stamped. From prep and builder-gel structure to hand-painted micro details, every nail is crafted for strength, comfort, and a seamless cuticle fit.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  '100% Hand-Painted Builder Gel',
                  'Reusable Up to 3x with Care',
                  'Custom Sizing in Millimeters',
                  'Zero Damage to Natural Nails',
                  'Prep Kit Included With Every Set',
                  'Pan-India & Worldwide Shipping',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2 text-xs font-medium text-[#1F1A18]">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship & How It Works */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#E8DFD8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              The Sleek Standard
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1F1A18]">
              Crafted for Fit, Finish &amp; Longevity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {CRAFT_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 sm:p-8 rounded-2xl bg-[#FAF8F6] border border-[#E8DFD8] space-y-3"
                >
                  <div className="w-11 h-11 rounded-full bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1F1A18]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#1F1A18]/75 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio & Connect CTA */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8A7F7A]">
            <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
            <span>Hygiene-Assured • Handcrafted to Order • Fast Pan-India Delivery</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#1F1A18]">
            Ready for Your Custom Set or Studio Appointment?
          </h2>
          <p className="text-sm text-[#1F1A18]/75 font-light max-w-xl mx-auto">
            Book a studio session or virtual sizing consultation with Ish, or explore our lookbook for bridal and everyday inspiration.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button href="/book" variant="primary" className="w-full sm:w-auto justify-center">
              <span>Book / Consult</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#1F1A18] text-[#1F1A18] hover:bg-[#1F1A18] hover:text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              View Lookbook
            </Link>
            <a
              href="https://www.instagram.com/sleekpolishbyish"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#E8DFD8] bg-white text-[#1F1A18] hover:border-[#C5A059] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              @sleekpolishbyish
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
