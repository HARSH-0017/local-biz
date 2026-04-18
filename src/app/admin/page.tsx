'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  CalendarCheck,
  Briefcase,
  Users,
  Star,
  Image,
  TrendingUp,
  Clock,
} from 'lucide-react';
import { getDashboardStats, listBookings, listInquiries } from '@/lib/api';
import { formatDate, getStatusColor } from '@/lib/utils';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import type { AdminStats, BookingSubmission, InquirySubmission } from '@/types';

const quickLinks = [
  { label: 'Manage Services', href: '/admin/services', icon: Briefcase, desc: 'Add, edit, or remove service listings' },
  { label: 'Manage Team', href: '/admin/team', icon: Users, desc: 'Update team member profiles and roles' },
  { label: 'Testimonials', href: '/admin/testimonials', icon: Star, desc: 'Review and manage client testimonials' },
  { label: 'Gallery', href: '/admin/gallery', icon: Image, desc: 'Manage photo gallery items' },
  { label: 'View Inquiries', href: '/admin/inquiries', icon: MessageSquare, desc: 'Respond to client inquiries' },
  { label: 'View Bookings', href: '/admin/bookings', icon: CalendarCheck, desc: 'Manage appointment bookings' },
];

export default function AdminDashboard() {
  const { token } = useAdminAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<InquirySubmission[]>([]);
  const [recentBookings, setRecentBookings] = useState<BookingSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([
      getDashboardStats(token),
      listInquiries(token),
      listBookings(token),
    ])
      .then(([dashboardStats, inquiries, bookings]) => {
        if (!active) {
          return;
        }

        const byLatest = <T extends { submittedAt: string }>(items: T[]) =>
          [...items].sort((left, right) => new Date(right.submittedAt).getTime() - new Date(left.submittedAt).getTime());

        setStats(dashboardStats);
        setRecentInquiries(byLatest(inquiries).slice(0, 4));
        setRecentBookings(byLatest(bookings).slice(0, 4));
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load dashboard data.');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [token]);

  const statCards = [
    { label: 'Total Inquiries', value: stats?.totalInquiries ?? 0, icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50', href: '/admin/inquiries' },
    { label: 'Total Bookings', value: stats?.totalBookings ?? 0, icon: CalendarCheck, color: 'text-green-600', bg: 'bg-green-50', href: '/admin/bookings' },
    { label: 'Pending Bookings', value: stats?.pendingBookings ?? 0, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', href: '/admin/bookings' },
    { label: 'New Inquiries', value: stats?.newInquiries ?? 0, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50', href: '/admin/inquiries' },
    { label: 'Services Listed', value: stats?.totalServices ?? 0, icon: Briefcase, color: 'text-primary', bg: 'bg-primary-50', href: '/admin/services' },
    { label: 'Team Members', value: stats?.totalTeamMembers ?? 0, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50', href: '/admin/team' },
  ];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-r from-primary to-primary-600 p-6 text-white">
        <h2 className="mb-1 text-2xl font-bold font-display">Welcome back!</h2>
        <p className="text-sm text-primary-100">Here's what's happening with your business today.</p>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {statCards.map(({ label, value, icon: Icon, color, bg, href }) => (
          <Link key={label} href={href} className="group rounded-2xl border border-border bg-white p-4 transition-all hover:border-primary/30 hover:shadow-card">
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${bg} transition-transform group-hover:scale-110`}>
              <Icon size={18} className={color} />
            </div>
            <div className="text-2xl font-bold text-text">{loading ? '--' : value}</div>
            <div className="mt-0.5 text-xs text-text-muted">{label}</div>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-white">
          <div className="flex items-center justify-between border-b border-border p-5">
            <h3 className="font-bold text-text">Recent Inquiries</h3>
            <Link href="/admin/inquiries" className="text-xs font-semibold text-primary hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-border">
            {recentInquiries.map((inquiry) => (
              <div key={inquiry.id} className="flex items-start justify-between gap-3 p-4">
                <div>
                  <div className="text-sm font-semibold text-text">{inquiry.name}</div>
                  <div className="text-xs text-text-muted">{inquiry.preferredService}</div>
                  <div className="mt-0.5 text-xs text-text-muted">{formatDate(inquiry.submittedAt)}</div>
                </div>
                <span className={`badge text-xs ${getStatusColor(inquiry.status)}`}>{inquiry.status}</span>
              </div>
            ))}
            {!loading && recentInquiries.length === 0 && (
              <div className="p-6 text-sm text-text-muted">No inquiries yet.</div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-white">
          <div className="flex items-center justify-between border-b border-border p-5">
            <h3 className="font-bold text-text">Recent Bookings</h3>
            <Link href="/admin/bookings" className="text-xs font-semibold text-primary hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-border">
            {recentBookings.map((booking) => (
              <div key={booking.id} className="flex items-start justify-between gap-3 p-4">
                <div>
                  <div className="text-sm font-semibold text-text">{booking.name}</div>
                  <div className="text-xs text-text-muted">{booking.primaryChoice}</div>
                  <div className="mt-0.5 text-xs text-text-muted">{formatDate(booking.submittedAt)}</div>
                </div>
                <span className={`badge text-xs ${getStatusColor(booking.status)}`}>{booking.status}</span>
              </div>
            ))}
            {!loading && recentBookings.length === 0 && (
              <div className="p-6 text-sm text-text-muted">No bookings yet.</div>
            )}
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4 font-bold text-text">Quick Actions</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map(({ label, href, icon: Icon, desc }) => (
            <Link key={href} href={href} className="group flex items-center gap-4 rounded-2xl border border-border bg-white p-5 transition-all hover:border-primary/30 hover:shadow-card">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon size={20} />
              </div>
              <div>
                <div className="text-sm font-semibold text-text">{label}</div>
                <div className="mt-0.5 text-xs text-text-muted">{desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
