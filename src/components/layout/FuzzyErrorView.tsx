'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, RefreshCw, Lock } from 'lucide-react';
import FuzzyText from '@/components/reactbits/FuzzyText';

interface FuzzyErrorViewProps {
  code: string;
  title: string;
  description: string;
  onRetry?: () => void;
  showLogin?: boolean;
}

export function FuzzyErrorView({
  code,
  title,
  description,
  onRetry,
  showLogin = false,
}: FuzzyErrorViewProps) {
  return (
    <div className="fixed inset-0 z-[100] min-h-[100dvh] bg-[#FAF8F6] flex items-center justify-center px-4 py-12 overflow-y-auto">
      <div className="max-w-lg w-full text-center space-y-5">
        <div className="flex justify-center overflow-hidden">
          <FuzzyText
            fontSize="clamp(4rem, 16vw, 7.5rem)"
            fontWeight={900}
            gradient={['#1F1A18', '#C5A059', '#1F1A18']}
            colorSplit={0}
            trigger="hover"
            direction="horizontal"
            baseIntensity={0.2}
            hoverIntensity={0.5}
            fuzzRange={30}
            sliceSize={1}
            fps={60}
            transitionDuration={0}
            intro={true}
            introDuration={1400}
            enableHover={true}
          >
            {code}
          </FuzzyText>
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-2xl sm:text-3xl text-[#1F1A18] font-normal">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-[#8A7F7A] font-light leading-relaxed max-w-md mx-auto">
            {description}
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center justify-center gap-2 bg-[#1F1A18] hover:bg-[#C5A059] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors shadow-sm cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Try Again</span>
            </button>
          )}

          {showLogin && (
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 bg-[#1F1A18] hover:bg-[#C5A059] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors shadow-sm"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Sign In</span>
            </Link>
          )}

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F3E8E2] text-[#1F1A18] border border-[#E8DDD7] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
