'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react';
import { allServices } from '@/data';
import { cn } from '@/lib/utils';
import { createService, deleteService, listServices, updateService } from '@/lib/api';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import type { CategoryId, Service } from '@/types';

const categoryTabs: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'clinic', label: 'Clinic', emoji: '🏥' },
  { id: 'coaching', label: 'Coaching', emoji: '🎓' },
  { id: 'salon', label: 'Salon', emoji: '💄' },
];

const emptyService = (category: CategoryId): Service => ({
  id: 'draft',
  name: '',
  description: '',
  duration: '',
  price: '',
  icon: '⭐',
  badge: '',
  popular: false,
  category,
});

export default function AdminServicesPage() {
  const { token } = useAdminAuth();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('clinic');
  const [services, setServices] = useState<Record<CategoryId, Service[]>>({
    clinic: [...allServices.clinic],
    coaching: [...allServices.coaching],
    salon: [...allServices.salon],
  });
  const [editing, setEditing] = useState<Service | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    listServices(activeCategory)
      .then((items) => {
        if (active) {
          setServices((current) => ({ ...current, [activeCategory]: items }));
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load services.');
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
  }, [activeCategory, token]);

  const list = services[activeCategory];

  const handleSave = async () => {
    if (!editing || !token) {
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      name: editing.name,
      description: editing.description,
      duration: editing.duration || undefined,
      price: editing.price,
      icon: editing.icon,
      badge: editing.badge || undefined,
      popular: editing.popular ?? false,
      category: editing.category,
    };

    try {
      const savedService = isNew
        ? await createService(payload, token)
        : await updateService(editing.id, payload, token);

      setServices((current) => ({
        ...current,
        [activeCategory]: isNew
          ? [...current[activeCategory], savedService]
          : current[activeCategory].map((item) => (item.id === savedService.id ? savedService : item)),
      }));
      setEditing(null);
      setIsNew(false);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save the service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number | string) => {
    if (!token) {
      return;
    }

    setError(null);

    try {
      await deleteService(id, token);
      setServices((current) => ({
        ...current,
        [activeCategory]: current[activeCategory].filter((item) => item.id !== id),
      }));
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Unable to delete the service.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-text">Manage Services</h2>
          <p className="mt-0.5 text-sm text-text-muted">Add, edit or remove services for each category.</p>
        </div>
        <button onClick={() => { setEditing(emptyService(activeCategory)); setIsNew(true); }} className="btn-primary">
          <Plus size={16} /> Add Service
        </button>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="flex w-fit gap-2 rounded-2xl border border-border bg-surface p-1.5">
        {categoryTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCategory(tab.id)}
            className={cn(
              'flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all',
              activeCategory === tab.id ? 'bg-primary text-white shadow-sm' : 'text-text-muted hover:text-text',
            )}
          >
            {tab.emoji} {tab.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-surface">
            <tr>
              {['Icon', 'Name', 'Description', 'Duration', 'Price', 'Actions'].map((heading) => (
                <th key={heading} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-text-muted">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {list.map((service) => (
              <tr key={service.id} className="transition-colors hover:bg-surface/50">
                <td className="px-4 py-3 text-xl">{service.icon}</td>
                <td className="px-4 py-3 font-semibold text-text">{service.name}</td>
                <td className="max-w-xs truncate px-4 py-3 text-text-muted">{service.description}</td>
                <td className="px-4 py-3 text-text-muted">{service.duration || '-'}</td>
                <td className="px-4 py-3 font-semibold text-primary">{service.price}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => { setEditing(service); setIsNew(false); }} className="rounded-lg p-1.5 text-primary transition-colors hover:bg-primary-50">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => handleDelete(service.id)} className="rounded-lg p-1.5 text-red-500 transition-colors hover:bg-red-50">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && list.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-text-muted">No services yet. Add one!</td></tr>
            )}
            {loading && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-text-muted">Loading services...</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-float">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h3 className="font-bold text-text">{isNew ? 'Add Service' : 'Edit Service'}</h3>
              <button onClick={() => setEditing(null)} className="rounded-lg p-1.5 hover:bg-surface"><X size={18} /></button>
            </div>
            <div className="space-y-4 p-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Icon (emoji)</label>
                  <input value={editing.icon} onChange={(event) => setEditing({ ...editing, icon: event.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="label">Price</label>
                  <input value={editing.price} onChange={(event) => setEditing({ ...editing, price: event.target.value })} className="input-field" />
                </div>
              </div>
              <div>
                <label className="label">Service Name</label>
                <input value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} className="input-field" />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea rows={3} value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} className="input-field resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Duration</label>
                  <input value={editing.duration ?? ''} onChange={(event) => setEditing({ ...editing, duration: event.target.value })} placeholder="e.g. 45 min" className="input-field" />
                </div>
                <div>
                  <label className="label">Badge</label>
                  <input value={editing.badge ?? ''} onChange={(event) => setEditing({ ...editing, badge: event.target.value })} placeholder="Popular" className="input-field" />
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm text-text">
                <input
                  type="checkbox"
                  checked={Boolean(editing.popular)}
                  onChange={(event) => setEditing({ ...editing, popular: event.target.checked })}
                  className="h-4 w-4 rounded border-border"
                />
                Mark as popular
              </label>
            </div>
            <div className="flex gap-3 border-t border-border p-5">
              <button onClick={() => setEditing(null)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="btn-primary flex-1 justify-center disabled:cursor-not-allowed disabled:opacity-70">
                <Save size={15} /> {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
