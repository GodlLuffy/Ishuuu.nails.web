import React from 'react';

export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-56 bg-[#E8DDD7]/70 rounded-xl" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 bg-white rounded-2xl border border-[#E8DDD7]" />
        ))}
      </div>
      <div className="h-72 bg-white rounded-2xl border border-[#E8DDD7]" />
    </div>
  );
}
