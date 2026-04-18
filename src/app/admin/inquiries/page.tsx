'use client';

import { useEffect, useState } from 'react';
import { Search, Phone, Mail } from 'lucide-react';
import { getStatusColor, formatDate, cn } from '@/lib/utils';
import { listInquiries, updateInquiryStatus } from '@/lib/api';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import type { InquirySubmission } from '@/types';

type Status = InquirySubmission['status'] | 'all';

export default function AdminInquiriesPage() {
  const { token } = useAdminAuth();
  const [inquiries, setInquiries] = useState<InquirySubmission[]>([]);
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

    listInquiries(token)
      .then((items) => {
        if (active) {
          setInquiries(items);
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load inquiries.');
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

  const filtered = inquiries.filter((inquiry) => {
    const normalizedSearch = search.toLowerCase();
    const matchesStatus = filter === 'all' || inquiry.status === filter;
    const matchesSearch =
      !normalizedSearch ||
      inquiry.name.toLowerCase().includes(normalizedSearch) ||
      (inquiry.email ?? '').toLowerCase().includes(normalizedSearch) ||
      inquiry.preferredService.toLowerCase().includes(normalizedSearch);

    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = async (id: number | string, status: InquirySubmission['status']) => {
    if (!token) {
      return;
    }

    setUpdatingId(id);
    setError(null);

    try {
      const updatedInquiry = await updateInquiryStatus(id, status, token);
      setInquiries((currentItems) => currentItems.map((item) => (item.id === id ? updatedInquiry : item)));
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Unable to update inquiry status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const statusTabs: { value: Status; label: string }[] = [
    { value: 'all', label: `All (${inquiries.length})` },
    { value: 'new', label: `New (${inquiries.filter((item) => item.status === 'new').length})` },
    { value: 'contacted', label: `Contacted (${inquiries.filter((item) => item.status === 'contacted').length})` },
    { value: 'resolved', label: `Resolved (${inquiries.filter((item) => item.status === 'resolved').length})` },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-text">Inquiries</h2>
        <p className="mt-0.5 text-sm text-text-muted">Manage and respond to client inquiries.</p>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, email or service..."
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-1 rounded-xl border border-border bg-surface p-1">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-semibold transition-all',
                filter === tab.value ? 'bg-primary text-white' : 'text-text-muted hover:text-text',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface">
              <tr>
                {['Name & Contact', 'Service', 'Message', 'Date', 'Status', 'Actions'].map((heading) => (
                  <th key={heading} className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-text-muted">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((inquiry) => (
                <tr key={inquiry.id} className="transition-colors hover:bg-surface/50">
                  <td className="px-4 py-4">
                    <div className="font-semibold text-text">{inquiry.name}</div>
                    <div className="mt-1 flex gap-3">
                      <a href={`tel:${inquiry.phone}`} className="flex items-center gap-1 text-xs text-text-muted hover:text-primary">
                        <Phone size={10} /> {inquiry.phone}
                      </a>
                      {inquiry.email ? (
                        <a href={`mailto:${inquiry.email}`} className="flex items-center gap-1 text-xs text-text-muted hover:text-primary">
                          <Mail size={10} /> {inquiry.email}
                        </a>
                      ) : (
                        <span className="text-xs text-text-muted">No email</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="whitespace-nowrap rounded-full bg-primary-50 px-2 py-1 text-xs font-medium text-primary">
                      {inquiry.preferredService}
                    </span>
                  </td>
                  <td className="max-w-xs px-4 py-4">
                    <p className="line-clamp-2 text-xs text-text-muted">{inquiry.message}</p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-xs text-text-muted">{formatDate(inquiry.submittedAt)}</td>
                  <td className="px-4 py-4">
                    <span className={`badge text-xs ${getStatusColor(inquiry.status)}`}>{inquiry.status}</span>
                  </td>
                  <td className="px-4 py-4">
                    <select
                      value={inquiry.status}
                      onChange={(event) => handleStatusChange(inquiry.id, event.target.value as InquirySubmission['status'])}
                      disabled={updatingId === inquiry.id}
                      className="rounded-lg border border-border bg-white px-2 py-1.5 text-xs text-text focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-text-muted">No inquiries found.</td>
                </tr>
              )}
              {loading && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-text-muted">Loading inquiries...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-right text-xs text-text-muted">Showing {filtered.length} of {inquiries.length} inquiries</div>
    </div>
  );
}
