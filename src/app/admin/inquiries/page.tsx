'use client';

import { useState } from 'react';
import { Search, Phone, Mail } from 'lucide-react';
import { mockInquiries } from '@/data';
import type { InquirySubmission } from '@/types';
import { getStatusColor, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

type Status = InquirySubmission['status'] | 'all';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<InquirySubmission[]>(mockInquiries);
  const [filter, setFilter] = useState<Status>('all');
  const [search, setSearch] = useState('');

  const filtered = inquiries.filter((inq) => {
    const matchStatus = filter === 'all' || inq.status === filter;
    const matchSearch = !search || inq.name.toLowerCase().includes(search.toLowerCase()) || inq.email.toLowerCase().includes(search.toLowerCase()) || inq.preferredService.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const updateStatus = (id: string, status: InquirySubmission['status']) => {
    setInquiries((prev) => prev.map((inq) => inq.id === id ? { ...inq, status } : inq));
  };

  const statusTabs: { value: Status; label: string }[] = [
    { value: 'all', label: `All (${inquiries.length})` },
    { value: 'new', label: `New (${inquiries.filter(i => i.status === 'new').length})` },
    { value: 'contacted', label: `Contacted (${inquiries.filter(i => i.status === 'contacted').length})` },
    { value: 'resolved', label: `Resolved (${inquiries.filter(i => i.status === 'resolved').length})` },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text font-display">Inquiries</h2>
        <p className="text-text-muted text-sm mt-0.5">Manage and respond to client inquiries.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or service…"
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-1 bg-surface p-1 rounded-xl border border-border">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
                filter === tab.value ? 'bg-primary text-white' : 'text-text-muted hover:text-text'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface border-b border-border">
              <tr>
                {['Name & Contact', 'Service', 'Message', 'Date', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-text-muted uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((inq) => (
                <tr key={inq.id} className="hover:bg-surface/50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="font-semibold text-text">{inq.name}</div>
                    <div className="flex items-center gap-3 mt-1">
                      <a href={`tel:${inq.phone}`} className="flex items-center gap-1 text-xs text-text-muted hover:text-primary">
                        <Phone size={10} /> {inq.phone}
                      </a>
                      <a href={`mailto:${inq.email}`} className="flex items-center gap-1 text-xs text-text-muted hover:text-primary">
                        <Mail size={10} /> {inq.email}
                      </a>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-xs bg-primary-50 text-primary px-2 py-1 rounded-full font-medium whitespace-nowrap">{inq.preferredService}</span>
                  </td>
                  <td className="px-4 py-4 max-w-xs">
                    <p className="text-text-muted text-xs line-clamp-2">{inq.message}</p>
                  </td>
                  <td className="px-4 py-4 text-xs text-text-muted whitespace-nowrap">{formatDate(inq.submittedAt)}</td>
                  <td className="px-4 py-4">
                    <span className={`badge text-xs ${getStatusColor(inq.status)}`}>{inq.status}</span>
                  </td>
                  <td className="px-4 py-4">
                    <select
                      value={inq.status}
                      onChange={(e) => updateStatus(inq.id, e.target.value as InquirySubmission['status'])}
                      className="text-xs border border-border rounded-lg px-2 py-1.5 bg-white text-text focus:outline-none focus:ring-2 focus:ring-primary/30"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-12 text-center text-text-muted">No inquiries found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-xs text-text-muted text-right">Showing {filtered.length} of {inquiries.length} inquiries</div>
    </div>
  );
}
