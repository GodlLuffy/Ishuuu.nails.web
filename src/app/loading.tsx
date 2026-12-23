import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-[65vh] bg-[#FAF8F6] flex flex-col items-center justify-center px-4 py-16">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-2 border-[#E8DDD7] border-t-[#C5A059] animate-spin" />
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A7F7A]">
          Loading...
        </p>
      </div>
    </div>
  );
}
