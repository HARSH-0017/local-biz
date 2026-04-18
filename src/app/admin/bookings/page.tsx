'use client';

import { useEffect, useState } from 'react';
import { Search, Phone, Mail, Calendar } from 'lucide-react';
import { getStatusColor, formatDate, cn } from '@/lib/utils';
import { listBookings, updateBookingStatus } from '@/lib/api';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import type { BookingSubmission } from '@/types';

type Status = BookingSubmission['status'] | 'all';

export default function AdminBookingsPage() {
  const { token } = useAdminAuth();
  const [bookings, setBookings] = useState<BookingSubmission[]>([]);
  const [filter, setFilter] = useState<Status>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<number | string | null>(null);

  useEffect(() => {
    if (!token) {
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    listBookings(token)
      .then((items) => {
        if (active) {
          setBookings(items);
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load bookings.');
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

  const filtered = bookings.filter((booking) => {
    const normalizedSearch = search.toLowerCase();
    const matchesStatus = filter === 'all' || booking.status === filter;
    const matchesSearch =
      !normalizedSearch ||
      booking.name.toLowerCase().includes(normalizedSearch) ||
      booking.primaryChoice.toLowerCase().includes(normalizedSearch);

    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = async (id: number | string, status: BookingSubmission['status']) => {
    if (!token) {
      return;
    }

    setUpdatingId(id);
    setError(null);

    try {
      const updatedBooking = await updateBookingStatus(id, status, token);
      setBookings((currentItems) => currentItems.map((item) => (item.id === id ? updatedBooking : item)));
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Unable to update booking status.');
    } finally {
      setUpdatingId(null);
    }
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
    pending: bookings.filter((item) => item.status === 'pending').length,
    confirmed: bookings.filter((item) => item.status === 'confirmed').length,
    completed: bookings.filter((item) => item.status === 'completed').length,
    cancelled: bookings.filter((item) => item.status === 'cancelled').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-text">Bookings</h2>
        <p className="mt-0.5 text-sm text-text-muted">View and manage all appointment bookings.</p>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Total', value: counts.all, color: 'text-text', bg: 'bg-surface' },
          { label: 'Pending', value: counts.pending, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Confirmed', value: counts.confirmed, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Completed', value: counts.completed, color: 'text-gray-600', bg: 'bg-gray-50' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`rounded-2xl border border-border p-4 ${bg}`}>
            <div className={`text-2xl font-bold ${color}`}>{value}</div>
            <div className="mt-0.5 text-xs text-text-muted">{label} Bookings</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name or service..."
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-1 overflow-x-auto rounded-xl border border-border bg-surface p-1">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={cn(
                'whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all',
                filter === tab.value ? 'bg-primary text-white' : `text-text-muted hover:text-text ${tab.color}`,
              )}
            >
              {tab.label} ({counts[tab.value as keyof typeof counts]})
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((booking) => (
          <div key={booking.id} className="rounded-2xl border border-border bg-white p-5 transition-all hover:shadow-card">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-text">{booking.name}</h3>
                    <div className="mt-1 flex items-center gap-4">
                      <a href={`tel:${booking.phone}`} className="flex items-center gap-1 text-xs text-text-muted hover:text-primary">
                        <Phone size={11} /> {booking.phone}
                      </a>
                      {booking.email ? (
                        <a href={`mailto:${booking.email}`} className="flex items-center gap-1 text-xs text-text-muted hover:text-primary">
                          <Mail size={11} /> {booking.email}
                        </a>
                      ) : (
                        <span className="text-xs text-text-muted">No email</span>
                      )}
                    </div>
                  </div>
                  <span className={`badge shrink-0 text-xs ${getStatusColor(booking.status)}`}>{booking.status}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  <div className="rounded-xl bg-surface p-3">
                    <div className="text-[10px] font-medium uppercase tracking-wide text-text-muted">Service</div>
                    <div className="mt-0.5 text-sm font-semibold text-text">{booking.primaryChoice}</div>
                  </div>
                  <div className="rounded-xl bg-surface p-3">
                    <div className="text-[10px] font-medium uppercase tracking-wide text-text-muted">With</div>
                    <div className="mt-0.5 text-sm font-semibold text-text">{booking.secondaryChoice || '-'}</div>
                  </div>
                  <div className="rounded-xl bg-surface p-3">
                    <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-text-muted">
                      <Calendar size={9} /> Date / Time
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-text">{booking.tertiary || '-'}</div>
                  </div>
                </div>

                {booking.notes && (
                  <p className="rounded-xl bg-surface px-3 py-2 text-xs text-text-muted">
                    Notes: {booking.notes}
                  </p>
                )}

                <div className="flex items-center justify-between border-t border-border pt-2">
                  <span className="text-xs text-text-muted">Submitted: {formatDate(booking.submittedAt)}</span>
                  <select
                    value={booking.status}
                    onChange={(event) => handleStatusChange(booking.id, event.target.value as BookingSubmission['status'])}
                    disabled={updatingId === booking.id}
                    className="rounded-lg border border-border bg-white px-2 py-1.5 text-xs text-text focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-70"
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
        {!loading && filtered.length === 0 && (
          <div className="rounded-2xl border border-border bg-white py-12 text-center text-text-muted">No bookings found.</div>
        )}
        {loading && (
          <div className="rounded-2xl border border-border bg-white py-12 text-center text-text-muted">Loading bookings...</div>
        )}
      </div>

      <div className="text-right text-xs text-text-muted">Showing {filtered.length} of {bookings.length} bookings</div>
    </div>
  );
}
