'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Star,
  Image,
  MessageSquare,
  CalendarCheck,
  Menu,
  X,
  ArrowLeft,
  LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdminAuthProvider, useAdminAuth } from '@/hooks/useAdminAuth';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/services', label: 'Manage Services', icon: Briefcase },
  { href: '/admin/team', label: 'Manage Team', icon: Users },
  { href: '/admin/testimonials', label: 'Testimonials', icon: Star },
  { href: '/admin/gallery', label: 'Gallery', icon: Image },
  { href: '/admin/inquiries', label: 'Inquiries', icon: MessageSquare },
  { href: '/admin/bookings', label: 'Bookings', icon: CalendarCheck },
];

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, isAuthenticated, logout } = useAdminAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (loading) {
      return;
    }

    if (isLoginPage) {
      if (isAuthenticated) {
        router.replace('/admin');
      }
      return;
    }

    if (!isAuthenticated) {
      router.replace('/admin/login');
    }
  }, [isAuthenticated, isLoginPage, loading, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="rounded-2xl border border-border bg-white px-6 py-5 text-sm text-text-muted shadow-card">
          Checking admin session...
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-white transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between border-b border-border p-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white">S</div>
            <div>
              <div className="text-sm font-bold text-text">Admin Panel</div>
              <div className="text-xs text-text-muted">Smart Local Biz</div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="rounded-lg p-1 hover:bg-surface lg:hidden">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={cn('admin-nav-link', active && 'active')}
              >
                <Icon size={18} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-border p-4">
          <div className="rounded-xl bg-surface px-3 py-2">
            <div className="text-sm font-semibold text-text">{user.full_name}</div>
            <div className="text-xs text-text-muted">{user.email}</div>
          </div>
          <Link href="/" className="admin-nav-link text-text-muted">
            <ArrowLeft size={16} /> Back to Website
          </Link>
          <button
            onClick={() => {
              logout();
              router.replace('/admin/login');
            }}
            className="admin-nav-link w-full text-text-muted"
          >
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-white px-4">
          <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 hover:bg-surface lg:hidden">
            <Menu size={20} />
          </button>
          <div className="flex-1">
            <h1 className="text-sm font-semibold text-text">
              {navItems.find((item) => item.href === pathname)?.label ?? 'Admin'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs font-semibold text-text">{user.username}</div>
              <div className="text-[11px] text-text-muted">Administrator</div>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
              {user.full_name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </AdminAuthProvider>
  );
}
