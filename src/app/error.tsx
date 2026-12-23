'use client';

import React from 'react';
import { FuzzyErrorView } from '@/components/layout/FuzzyErrorView';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <FuzzyErrorView
      code="500"
      title="Something Went Wrong"
      description="We hit an unexpected snag loading this page. Please try again or return home."
      onRetry={reset}
    />
  );
}
