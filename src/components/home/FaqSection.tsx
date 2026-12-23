'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';

type FaqItem = {
  question: string;
  answer: string;
};

type FaqCategory = {
  id: string;
  label: string;
  items: FaqItem[];
};

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'sizing',
    label: 'Sizing & Fit',
    items: [
      {
        question: 'How do I find my exact press-on nail size?',
        answer:
          'You can choose from our standard XS, S, M, or L size presets on any product page, or select Custom Size and enter your exact millimeter measurements from thumb to pinky.',
      },
      {
        question: 'What if my left and right hands have different widths?',
        answer:
          'Simply choose Custom Size when adding a set to your bag and note any finger-by-finger millimeter differences so each nail is tailored for a flush, natural fit.',
      },
      {
        question: 'Which nail shapes and lengths are available?',
        answer:
          'Most signature sets are available in Almond, Coffin, Square, Stiletto, and Short Round across Short, Medium, and Long lengths.',
      },
    ],
  },
  {
    id: 'application',
    label: 'Application & Care',
    items: [
      {
        question: 'How long do Sleek & Polish nails stay on?',
        answer:
          'With nail glue, your set lasts 2 to 3 weeks with salon-level hold. For weekend events or quick swaps, use the included adhesive tabs for 2 to 4 days of wear.',
      },
      {
        question: 'Are the nails reusable without damaging my natural nails?',
        answer:
          'Yes! Because every nail is sculpted with multi-layer builder gel, you can gently soak them off in warm soapy water with cuticle oil and reuse the same set up to 3 times.',
      },
      {
        question: 'What comes inside every Sleek & Polish box?',
        answer:
          'Every set arrives with your 10 handcrafted gel nails, nail glue, adhesive tabs, a wooden cuticle pusher, a mini nail file/buffer, and an alcohol prep pad.',
      },
    ],
  },
  {
    id: 'shipping',
    label: 'Orders & Shipping',
    items: [
      {
        question: 'How long does shipping take across India and worldwide?',
        answer:
          'Each set is handcrafted to order with care. Pan-India express delivery typically takes 3–5 business days after dispatch, and worldwide shipping is also available.',
      },
      {
        question: 'Do you offer prepaid discounts or Cash on Delivery?',
        answer:
          'Yes! You get an automatic 5% OFF on all prepaid orders, plus you can use code SLEEK10 for 10% OFF your first set. Cash on Delivery is also available.',
      },
      {
        question: 'How can I track my order after placing it?',
        answer:
          'Visit the Track Order page in the top menu and enter your Order Number and email address to view live crafting and shipping updates.',
      },
    ],
  },
  {
    id: 'custom',
    label: 'Custom Sets',
    items: [
      {
        question: 'Can I request a custom bridal or themed nail set?',
        answer:
          'Absolutely! Book a Studio Appointment or Virtual Sizing & Design Consultation from the Book / Consult page, or message @sleekpolishbyish on Instagram with your outfit inspiration.',
      },
      {
        question: 'Can I change the finish or add 3D charms to an existing set?',
        answer:
          'Yes—mention your preferred finish (Glossy, Matte, Chrome, or 3D Art) in your order notes or during a consultation.',
      },
    ],
  },
];

export function FaqSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(FAQ_CATEGORIES[0].id);
  const [openQuestion, setOpenQuestion] = useState<string | null>(
    FAQ_CATEGORIES[0].items[0].question
  );

  const activeCategory =
    FAQ_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? FAQ_CATEGORIES[0];

  const handleCategoryChange = (cat: FaqCategory) => {
    setActiveCategoryId(cat.id);
    setOpenQuestion(cat.items[0]?.question ?? null);
  };

  return (
    <section className="py-14 sm:py-20 bg-[#FAF8F6] border-b border-[#E8DFD8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-2.5 mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C5A059]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Questions &amp; Answers</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1F1A18] font-normal">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-[#1F1A18]/70 font-light max-w-lg mx-auto">
            Everything you need to know about custom millimeter sizing, reusable gel wear, and shipping.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="FAQ categories"
          className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 mb-6 sm:mb-8"
        >
          {FAQ_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#1F1A18] text-white shadow-sm'
                    : 'bg-white text-[#1F1A18]/75 border border-[#E8DFD8] hover:border-[#C5A059] hover:text-[#1F1A18]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {activeCategory.items.map((item) => {
            const isOpen = openQuestion === item.question;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors bg-white ${
                  isOpen ? 'border-[#C5A059]/70 shadow-sm' : 'border-[#E8DFD8]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQuestion(isOpen ? null : item.question)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg text-[#1F1A18] font-medium">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C5A059] flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-xs sm:text-sm text-[#1F1A18]/75 font-light leading-relaxed border-t border-[#E8DFD8]/60 pt-3">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
