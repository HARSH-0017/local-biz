'use client';

import Link from 'next/link';
import { MessageSquare, CalendarCheck, Briefcase, Users, Star, Image, TrendingUp, Clock } from 'lucide-react';
import { mockInquiries, mockBookings, allServices, allTeam, allTestimonials, allGallery } from '@/data';
import { getStatusColor, formatDate } from '@/lib/utils';

const statCards = [
  { label: 'Total Inquiries', value: mockInquiries.length, icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50', href: '/admin/inquiries' },
  { label: 'Total Bookings', value: mockBookings.length, icon: CalendarCheck, color: 'text-green-600', bg: 'bg-green-50', href: '/admin/bookings' },
  { label: 'Pending Bookings', value: mockBookings.filter(b => b.status === 'pending').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', href: '/admin/bookings' },
  { label: 'New Inquiries', value: mockInquiries.filter(i => i.status === 'new').length, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50', href: '/admin/inquiries' },
  { label: 'Services Listed', value: Object.values(allServices).flat().length, icon: Briefcase, color: 'text-primary', bg: 'bg-primary-50', href: '/admin/services' },
  { label: 'Team Members', value: Object.values(allTeam).flat().length, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50', href: '/admin/team' },
];

const quickLinks = [
  { label: 'Manage Services', href: '/admin/services', icon: Briefcase, desc: 'Add, edit, or remove service listings' },
  { label: 'Manage Team', href: '/admin/team', icon: Users, desc: 'Update team member profiles and roles' },
  { label: 'Testimonials', href: '/admin/testimonials', icon: Star, desc: 'Review and manage client testimonials' },
  { label: 'Gallery', href: '/admin/gallery', icon: Image, desc: 'Manage photo gallery items' },
  { label: 'View Inquiries', href: '/admin/inquiries', icon: MessageSquare, desc: 'Respond to client inquiries' },
  { label: 'View Bookings', href: '/admin/bookings', icon: CalendarCheck, desc: 'Manage appointment bookings' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-primary to-primary-600 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold font-display mb-1">Welcome back! 👋</h2>
        <p className="text-primary-100 text-sm">Here's what's happening with your business today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, bg, href }) => (
          <Link key={label} href={href} className="bg-white rounded-2xl border border-border p-4 hover:shadow-card transition-all hover:border-primary/30 group">
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <Icon size={18} className={color} />
            </div>
            <div className="text-2xl font-bold text-text">{value}</div>
            <div className="text-xs text-text-muted mt-0.5">{label}</div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Inquiries */}
        <div className="bg-white rounded-2xl border border-border">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h3 className="font-bold text-text">Recent Inquiries</h3>
            <Link href="/admin/inquiries" className="text-xs text-primary font-semibold hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-border">
            {mockInquiries.slice(0, 4).map((inq) => (
              <div key={inq.id} className="p-4 flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-text text-sm">{inq.name}</div>
                  <div className="text-text-muted text-xs">{inq.preferredService}</div>
                  <div className="text-text-muted text-xs mt-0.5">{formatDate(inq.submittedAt)}</div>
                </div>
                <span className={`badge text-xs ${getStatusColor(inq.status)}`}>{inq.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-2xl border border-border">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h3 className="font-bold text-text">Recent Bookings</h3>
            <Link href="/admin/bookings" className="text-xs text-primary font-semibold hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-border">
            {mockBookings.slice(0, 4).map((bk) => (
              <div key={bk.id} className="p-4 flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-text text-sm">{bk.name}</div>
                  <div className="text-text-muted text-xs">{bk.primaryChoice}</div>
                  <div className="text-text-muted text-xs mt-0.5">{formatDate(bk.submittedAt)}</div>
                </div>
                <span className={`badge text-xs ${getStatusColor(bk.status)}`}>{bk.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick links grid */}
      <div>
        <h3 className="font-bold text-text mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map(({ label, href, icon: Icon, desc }) => (
            <Link key={href} href={href} className="bg-white rounded-2xl border border-border p-5 flex items-center gap-4 hover:shadow-card hover:border-primary/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                <Icon size={20} />
              </div>
              <div>
                <div className="font-semibold text-text text-sm">{label}</div>
                <div className="text-text-muted text-xs mt-0.5">{desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
