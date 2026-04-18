'use client';

import { useState } from 'react';
import { Search, Phone, Mail, Calendar } from 'lucide-react';
import { mockBookings } from '@/data';
import type { BookingSubmission } from '@/types';
import { getStatusColor, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

type Status = BookingSubmission['status'] | 'all';

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<BookingSubmission[]>(mockBookings);
  const [filter, setFilter] = useState<Status>('all');
  const [search, setSearch] = useState('');

  const filtered = bookings.filter((bk) => {
    const matchStatus = filter === 'all' || bk.status === filter;
    const matchSearch = !search || bk.name.toLowerCase().includes(search.toLowerCase()) || bk.primaryChoice.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const updateStatus = (id: string, status: BookingSubmission['status']) => {
    setBookings((prev) => prev.map((bk) => bk.id === id ? { ...bk, status } : bk));
  };

  const statusTabs: { value: Status; label: string; color: string }[] = [
    { value: 'all', label: 'All', color: '' },
    { value: 'pending', label: 'Pending', color: 'text-amber-600' },
    { value: 'confirmed', label: 'Confirmed', color: 'text-green-600' },
    { value: 'completed', label: 'Completed', color: 'text-gray-600' },
    { value: 'cancelled', label: 'Cancelled', color: 'text-red-600' },
  ];

  const counts = {
    all: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text font-display">Bookings</h2>
        <p className="text-text-muted text-sm mt-0.5">View and manage all appointment bookings.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: counts.all, color: 'text-text', bg: 'bg-surface' },
          { label: 'Pending', value: counts.pending, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Confirmed', value: counts.confirmed, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Completed', value: counts.completed, color: 'text-gray-600', bg: 'bg-gray-50' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`rounded-2xl border border-border p-4 ${bg}`}>
            <div className={`text-2xl font-bold ${color}`}>{value}</div>
            <div className="text-xs text-text-muted mt-0.5">{label} Bookings</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or service…"
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-1 bg-surface p-1 rounded-xl border border-border overflow-x-auto">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap',
                filter === tab.value ? 'bg-primary text-white' : `text-text-muted hover:text-text ${tab.color}`
              )}
            >
              {tab.label} ({counts[tab.value as Status] ?? 0})
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {filtered.map((bk) => (
          <div key={bk.id} className="bg-white rounded-2xl border border-border p-5 hover:shadow-card transition-all">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="flex-1 space-y-3">
                {/* Name & contact */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-text">{bk.name}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <a href={`tel:${bk.phone}`} className="flex items-center gap-1 text-xs text-text-muted hover:text-primary">
                        <Phone size={11} /> {bk.phone}
                      </a>
                      <a href={`mailto:${bk.email}`} className="flex items-center gap-1 text-xs text-text-muted hover:text-primary">
                        <Mail size={11} /> {bk.email}
                      </a>
                    </div>
                  </div>
                  <span className={`badge text-xs shrink-0 ${getStatusColor(bk.status)}`}>{bk.status}</span>
                </div>

                {/* Booking details */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="bg-surface rounded-xl p-3">
                    <div className="text-[10px] text-text-muted uppercase tracking-wide font-medium">Service</div>
                    <div className="text-sm font-semibold text-text mt-0.5">{bk.primaryChoice}</div>
                  </div>
                  <div className="bg-surface rounded-xl p-3">
                    <div className="text-[10px] text-text-muted uppercase tracking-wide font-medium">With</div>
                    <div className="text-sm font-semibold text-text mt-0.5">{bk.secondaryChoice || '—'}</div>
                  </div>
                  <div className="bg-surface rounded-xl p-3">
                    <div className="text-[10px] text-text-muted uppercase tracking-wide font-medium flex items-center gap-1"><Calendar size={9} /> Date / Time</div>
                    <div className="text-sm font-semibold text-text mt-0.5">{bk.tertiary || '—'}</div>
                  </div>
                </div>

                {bk.notes && (
                  <p className="text-xs text-text-muted bg-surface rounded-xl px-3 py-2">
                    📝 {bk.notes}
                  </p>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <span className="text-xs text-text-muted">Submitted: {formatDate(bk.submittedAt)}</span>
                  <select
                    value={bk.status}
                    onChange={(e) => updateStatus(bk.id, e.target.value as BookingSubmission['status'])}
                    className="text-xs border border-border rounded-lg px-2 py-1.5 bg-white text-text focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="py-12 text-center text-text-muted bg-white rounded-2xl border border-border">No bookings found.</div>
        )}
      </div>

      <div className="text-xs text-text-muted text-right">Showing {filtered.length} of {bookings.length} bookings</div>
    </div>
  );
}
