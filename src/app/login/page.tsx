'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { signIn, signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Sparkles, Mail, Lock, User, Phone, ArrowLeft, ArrowRight, AlertCircle, Check, ShieldCheck, LogOut, LayoutDashboard, ShoppingBag } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [tab, setTab] = useState<'login' | 'register'>('login');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleAutofillCustomer = () => {
    setEmail('priya@example.com');
    setPassword('Customer@123');
    setTab('login');
    setError(null);
  };

  const handleAutofillAdmin = () => {
    setEmail('admin@sleekpolishbyish.com');
    setPassword('Admin@123');
    setTab('login');
    setError(null);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await signIn('credentials', {
        email: email.trim().toLowerCase(),
        password,
        redirect: false,
      });

      if (res?.error) {
        setError('Invalid email or password. Please try again.');
      } else {
        if (email.toLowerCase().includes('admin')) {
          router.push('/admin');
        } else {
          router.push('/');
        }
        router.refresh();
      }
    } catch {
      setError('An unexpected error occurred during sign-in.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, password }),
      });

      if (res.ok) {
        setSuccessMsg('Account created successfully! Signing you in...');
        const loginRes = await signIn('credentials', {
          email: email.trim().toLowerCase(),
          password,
          redirect: false,
        });
        if (!loginRes?.error) {
          router.push('/');
          router.refresh();
        }
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to register account');
      }
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F6] py-6 sm:py-10 px-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-5xl mb-4 flex items-center justify-start">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-white hover:bg-[#F3E8E2] text-[#1F1A18] border border-[#E8DDD7] px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider shadow-xs transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Go Back</span>
        </Link>
      </div>
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl overflow-hidden border border-[#E8DDD7] shadow-2xl">
        {/* Left Split Photo Panel (Desktop) */}
        <div className="hidden lg:block lg:col-span-6 relative bg-[#F3E8E2] overflow-hidden min-h-[540px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/products/nails11.1.jpg"
            alt="Sleek & Polish handcrafted press-on nails"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Right Split Auth Form Panel */}
        <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-6">
          {status === 'loading' ? (
            <div className="py-12 text-center text-xs text-[#8A7F7A]">Checking session...</div>
          ) : session?.user ? (
            <div className="space-y-6">
              <div className="text-center lg:text-left space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Signed In</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl text-[#1F1A18] font-normal">
                  {session.user.name || 'Sleek & Polish Member'}
                </h1>
                <p className="text-xs text-[#8A7F7A] font-light">{session.user.email}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#E8DDD7] flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#8A7F7A] font-semibold">Account Role</p>
                  <p className="text-xs font-bold text-[#1F1A18] mt-0.5">
                    {session.user.role === 'ADMIN' ? 'Administrator' : 'Customer'}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#C5A059]/15 text-[#8F6F2E]">
                  Active
                </span>
              </div>

              <div className="space-y-2.5">
                {session.user.role === 'ADMIN' && (
                  <Link
                    href="/admin"
                    className="w-full bg-[#1F1A18] hover:bg-[#C5A059] text-white py-3.5 rounded-full font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-md"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Open Admin Panel</span>
                  </Link>
                )}

                <Link
                  href="/shop"
                  className="w-full bg-white hover:bg-[#F3E8E2] text-[#1F1A18] border border-[#E8DDD7] py-3.5 rounded-full font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Browse Nail Sets</span>
                </Link>

                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: '/login' })}
                  className="w-full bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 py-3.5 rounded-full font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out / Sign Out</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
          <div className="text-center lg:text-left">
            <div className="inline-flex lg:hidden items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sleek Polish Club</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl text-[#1F1A18] font-normal">
              {tab === 'login' ? 'Welcome Back' : 'Create Your Account'}
            </h1>
            <p className="text-xs text-[#8A7F7A] mt-1 font-light">
              {tab === 'login'
                ? 'Sign in with your email or use quick access below.'
                : 'Join Sleek & Polish to track orders and save custom sizes.'}
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="grid grid-cols-2 p-1 bg-[#FAF8F6] rounded-2xl border border-[#E8DDD7]">
            <button
              type="button"
              onClick={() => {
                setTab('login');
                setError(null);
              }}
              className={`py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                tab === 'login' ? 'bg-[#1F1A18] text-white shadow-sm' : 'text-[#8A7F7A]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('register');
                setError(null);
              }}
              className={`py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                tab === 'register' ? 'bg-[#1F1A18] text-white shadow-sm' : 'text-[#8A7F7A]'
              }`}
            >
              Register
            </button>
          </div>

          {/* Error / Success Alerts */}
          {error && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-2 text-xs">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 bg-green-50 border border-green-200 text-green-700 rounded-xl flex items-center gap-2 text-xs">
              <Check className="w-4 h-4 flex-shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Forms */}
          {tab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#1F1A18] block mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#FAF8F6] border border-[#E8DDD7] rounded-xl px-4 py-2.5 pl-10 text-xs text-[#1F1A18] focus:border-[#C5A059] outline-none"
                  />
                  <Mail className="w-4 h-4 text-[#8A7F7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#1F1A18] block mb-1">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#FAF8F6] border border-[#E8DDD7] rounded-xl px-4 py-2.5 pl-10 text-xs text-[#1F1A18] focus:border-[#C5A059] outline-none"
                  />
                  <Lock className="w-4 h-4 text-[#8A7F7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1F1A18] hover:bg-[#C5A059] text-white py-3.5 rounded-full font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-md disabled:opacity-50 cursor-pointer"
              >
                <span>{loading ? 'Signing In...' : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#1F1A18] block mb-1">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Priya Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#FAF8F6] border border-[#E8DDD7] rounded-xl px-4 py-2.5 pl-10 text-xs text-[#1F1A18] focus:border-[#C5A059] outline-none"
                  />
                  <User className="w-4 h-4 text-[#8A7F7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#1F1A18] block mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="priya@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#FAF8F6] border border-[#E8DDD7] rounded-xl px-4 py-2.5 pl-10 text-xs text-[#1F1A18] focus:border-[#C5A059] outline-none"
                  />
                  <Mail className="w-4 h-4 text-[#8A7F7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#1F1A18] block mb-1">Phone</label>
                <div className="relative">
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#FAF8F6] border border-[#E8DDD7] rounded-xl px-4 py-2.5 pl-10 text-xs text-[#1F1A18] focus:border-[#C5A059] outline-none"
                  />
                  <Phone className="w-4 h-4 text-[#8A7F7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#1F1A18] block mb-1">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#FAF8F6] border border-[#E8DDD7] rounded-xl px-4 py-2.5 pl-10 text-xs text-[#1F1A18] focus:border-[#C5A059] outline-none"
                  />
                  <Lock className="w-4 h-4 text-[#8A7F7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1F1A18] hover:bg-[#C5A059] text-white py-3.5 rounded-full font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-md disabled:opacity-50 cursor-pointer"
              >
                <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Split Quick-Access Buttons */}
          <div className="space-y-3 pt-2">
            <div className="relative flex items-center justify-center">
              <div className="border-t border-[#E8DDD7] w-full" />
              <span className="bg-white px-3 text-[10px] font-semibold uppercase tracking-widest text-[#8A7F7A] whitespace-nowrap">
                Or Quick Fill
              </span>
              <div className="border-t border-[#E8DDD7] w-full" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleAutofillCustomer}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[#E8DDD7] bg-[#FAF8F6] hover:border-[#C5A059] text-xs font-medium text-[#1F1A18] transition-colors cursor-pointer"
              >
                <User className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Demo Customer</span>
              </button>
              <button
                type="button"
                onClick={handleAutofillAdmin}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[#E8DDD7] bg-[#FAF8F6] hover:border-[#C5A059] text-xs font-medium text-[#1F1A18] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Admin Fill</span>
              </button>
            </div>
          </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
