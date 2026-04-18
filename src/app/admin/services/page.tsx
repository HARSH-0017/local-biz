'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react';
import { allServices } from '@/data';
import type { Service, CategoryId } from '@/types';
import { cn } from '@/lib/utils';

const categoryTabs: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'clinic', label: 'Clinic', emoji: '🏥' },
  { id: 'coaching', label: 'Coaching', emoji: '🎓' },
  { id: 'salon', label: 'Salon', emoji: '💄' },
];

const emptyService = (category: CategoryId): Service => ({
  id: '', name: '', description: '', duration: '', price: '', icon: '⭐', category, popular: false,
});

export default function AdminServicesPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('clinic');
  const [services, setServices] = useState<Record<CategoryId, Service[]>>({
    clinic: [...allServices.clinic],
    coaching: [...allServices.coaching],
    salon: [...allServices.salon],
  });
  const [editing, setEditing] = useState<Service | null>(null);
  const [isNew, setIsNew] = useState(false);

  const list = services[activeCategory];

  const handleSave = () => {
    if (!editing) return;
    setServices((prev) => {
      const updated = isNew
        ? [...prev[activeCategory], { ...editing, id: `new-${Date.now()}` }]
        : prev[activeCategory].map((s) => (s.id === editing.id ? editing : s));
      return { ...prev, [activeCategory]: updated };
    });
    setEditing(null);
    setIsNew(false);
  };

  const handleDelete = (id: string) => {
    setServices((prev) => ({ ...prev, [activeCategory]: prev[activeCategory].filter((s) => s.id !== id) }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text font-display">Manage Services</h2>
          <p className="text-text-muted text-sm mt-0.5">Add, edit or remove services for each category.</p>
        </div>
        <button onClick={() => { setEditing(emptyService(activeCategory)); setIsNew(true); }} className="btn-primary">
          <Plus size={16} /> Add Service
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 bg-surface p-1.5 rounded-2xl border border-border w-fit">
        {categoryTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCategory(tab.id)}
            className={cn('flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all',
              activeCategory === tab.id ? 'bg-primary text-white shadow-sm' : 'text-text-muted hover:text-text'
            )}
          >
            {tab.emoji} {tab.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface border-b border-border">
            <tr>
              {['Icon', 'Name', 'Description', 'Duration', 'Price', 'Actions'].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-text-muted uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {list.map((svc) => (
              <tr key={svc.id} className="hover:bg-surface/50 transition-colors">
                <td className="px-4 py-3 text-xl">{svc.icon}</td>
                <td className="px-4 py-3 font-semibold text-text">{svc.name}</td>
                <td className="px-4 py-3 text-text-muted max-w-xs truncate">{svc.description}</td>
                <td className="px-4 py-3 text-text-muted">{svc.duration ?? '—'}</td>
                <td className="px-4 py-3 font-semibold text-primary">{svc.price}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => { setEditing(svc); setIsNew(false); }} className="p-1.5 rounded-lg hover:bg-primary-50 text-primary transition-colors">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => handleDelete(svc.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-text-muted">No services yet. Add one!</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-float w-full max-w-lg">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h3 className="font-bold text-text">{isNew ? 'Add Service' : 'Edit Service'}</h3>
              <button onClick={() => setEditing(null)} className="p-1.5 rounded-lg hover:bg-surface"><X size={18} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Icon (emoji)</label>
                  <input value={editing.icon} onChange={(e) => setEditing({ ...editing, icon: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="label">Price</label>
                  <input value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} className="input-field" />
                </div>
              </div>
              <div>
                <label className="label">Service Name</label>
                <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea rows={3} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className="input-field resize-none" />
              </div>
              <div>
                <label className="label">Duration (optional)</label>
                <input value={editing.duration ?? ''} onChange={(e) => setEditing({ ...editing, duration: e.target.value })} placeholder="e.g. 45 min" className="input-field" />
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t border-border">
              <button onClick={() => setEditing(null)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={handleSave} className="btn-primary flex-1 justify-center"><Save size={15} /> Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
