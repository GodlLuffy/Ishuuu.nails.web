import React from 'react';
import { FuzzyErrorView } from '@/components/layout/FuzzyErrorView';

export default function NotFound() {
  return (
    <FuzzyErrorView
      code="404"
      title="Page Not Found"
      description="The page or nail set you are looking for doesn't exist or has been moved."
    />
  );
}
