'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  LayoutDashboard,
  Package,
  Image as ImageIcon,
  ShoppingCart,
  Calendar,
  Tag,
  ArrowLeft,
  LogOut,
  Sparkles,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/admin', label: 'Overview', shortLabel: 'Overview', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products (CRUD)', shortLabel: 'Products', icon: Package },
  { href: '/admin/orders', label: 'Orders & Status', shortLabel: 'Orders', icon: ShoppingCart },
  { href: '/admin/portfolio', label: 'Portfolio / Lookbook', shortLabel: 'Portfolio', icon: ImageIcon },
  { href: '/admin/bookings', label: 'Bookings & Calls', shortLabel: 'Bookings', icon: Calendar },
  { href: '/admin/promos', label: 'Promo Codes', shortLabel: 'Promos', icon: Tag },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* ================= MOBILE TOP BAR + TAB STRIP (< md) ================= */}
      <div className="md:hidden sticky top-0 z-40 bg-[#1F1A18] text-white border-b border-white/10 shadow-md">
        <div className="px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
            <div className="min-w-0">
              <p className="font-serif text-sm tracking-[0.18em] text-white truncate">SLEEK POLISH</p>
              <p className="text-[9px] tracking-[0.25em] text-[#C5A059] uppercase">Admin Panel</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-semibold uppercase tracking-wider text-white/90"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Site</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Admin Menu"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* One-tap Horizontal Tab Strip */}
        <nav className="px-3 pb-2.5 flex items-center gap-1.5 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all flex-shrink-0 ${
                  isActive
                    ? 'bg-[#C5A059] text-[#1F1A18] font-bold shadow-sm'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.shortLabel}</span>
              </Link>
            );
          })}
        </nav>

        {/* Expandable Mobile Drawer for Full Labels & Sign Out */}
        {mobileOpen && (
          <div className="px-4 pb-4 pt-2 border-t border-white/10 space-y-1.5 bg-[#191513]">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider ${
                    isActive ? 'bg-[#C5A059] text-[#1F1A18]' : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: '/' })}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-red-400 hover:bg-white/10 text-left"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>

      {/* ================= DESKTOP SIDEBAR (md+) ================= */}
      <aside className="hidden md:flex w-64 min-h-screen bg-[#1F1A18] text-white flex-shrink-0 flex-col justify-between p-6">
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 text-[#C5A059] mb-1">
              <Sparkles className="w-4 h-4" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Control Center</span>
            </div>
            <h2 className="font-serif text-xl tracking-[0.2em] text-white">SLEEK POLISH</h2>
            <p className="text-[9px] tracking-[0.35em] text-[#8A7F7A] uppercase">ADMIN BY ISH</p>
          </div>

          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-[#C5A059] text-[#1F1A18] font-bold shadow-md'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-8 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-white/60 hover:text-[#C5A059] transition-colors py-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Live Website</span>
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full flex items-center gap-2 text-xs text-red-400 hover:text-red-300 transition-colors py-2 text-left cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
