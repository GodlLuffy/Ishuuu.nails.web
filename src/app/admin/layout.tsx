import React from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { auth } from '@/lib/auth';
import { FuzzyErrorView } from '@/components/layout/FuzzyErrorView';

export const metadata = {
  title: 'Admin Dashboard | Sleek Polish by Ish',
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const isAdmin = session?.user?.role === 'ADMIN';

  if (!isAdmin) {
    return (
      <FuzzyErrorView
        code="403"
        title="Restricted Area"
        description="You do not have permission to access the Sleek & Polish admin panel. Please sign in with an administrator account."
        showLogin
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F6] flex flex-col md:flex-row">
      <AdminSidebar />
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10 overflow-y-auto overflow-x-hidden max-w-7xl">
        {children}
      </main>
    </div>
  );
}
