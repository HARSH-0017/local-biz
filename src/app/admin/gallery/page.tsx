'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, X, Save } from 'lucide-react';
import { allGallery } from '@/data';
import { cn } from '@/lib/utils';
import { createGalleryItem, deleteGalleryItem, listGalleryItems } from '@/lib/api';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import type { CategoryId, GalleryItem } from '@/types';

const categoryTabs: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'clinic', label: 'Clinic', emoji: '🏥' },
  { id: 'coaching', label: 'Coaching', emoji: '🎓' },
  { id: 'salon', label: 'Salon', emoji: '💄' },
];

const emptyItem = (category: CategoryId): GalleryItem => ({
  id: 'draft',
  title: '',
  description: '',
  imageUrl: '',
  tag: '',
  category,
});

export default function AdminGalleryPage() {
  const { token } = useAdminAuth();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('clinic');
  const [gallery, setGallery] = useState<Record<CategoryId, GalleryItem[]>>({
    clinic: [...allGallery.clinic],
    coaching: [...allGallery.coaching],
    salon: [...allGallery.salon],
  });
  const [adding, setAdding] = useState<GalleryItem | null>(null);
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

    listGalleryItems(activeCategory)
      .then((items) => {
        if (active) {
          setGallery((current) => ({ ...current, [activeCategory]: items }));
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load gallery items.');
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

  const list = gallery[activeCategory];

  const handleSave = async () => {
    if (!adding || !token) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const createdItem = await createGalleryItem({
        title: adding.title,
        description: adding.description,
        imageUrl: adding.imageUrl,
        tag: adding.tag,
        category: adding.category,
      }, token);

      setGallery((current) => ({
        ...current,
        [activeCategory]: [...current[activeCategory], createdItem],
      }));
      setAdding(null);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to add the gallery item.');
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
      await deleteGalleryItem(id, token);
      setGallery((current) => ({
        ...current,
        [activeCategory]: current[activeCategory].filter((item) => item.id !== id),
      }));
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Unable to delete the gallery item.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-text">Manage Gallery</h2>
          <p className="mt-0.5 text-sm text-text-muted">Add or remove gallery images for each category.</p>
        </div>
        <button onClick={() => setAdding(emptyItem(activeCategory))} className="btn-primary">
          <Plus size={16} /> Add Image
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

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {list.map((item) => (
          <div key={item.id} className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
            <img src={item.imageUrl} alt={item.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex flex-col justify-between bg-black/50 p-3 opacity-0 transition-opacity group-hover:opacity-100">
              <button onClick={() => handleDelete(item.id)} className="self-end rounded-lg bg-red-500 p-1.5 text-white transition-colors hover:bg-red-600">
                <Trash2 size={14} />
              </button>
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs text-white/70">{item.tag}</span>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={() => setAdding(emptyItem(activeCategory))}
          className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border text-text-muted transition-all hover:border-primary hover:bg-primary-50 hover:text-primary"
        >
          <Plus size={24} />
          <span className="text-sm font-medium">Add Image</span>
        </button>
      </div>

      {!loading && list.length === 0 && (
        <div className="rounded-2xl border border-border bg-white py-12 text-center text-text-muted">
          No gallery images yet.
        </div>
      )}

      {loading && (
        <div className="rounded-2xl border border-border bg-white py-12 text-center text-text-muted">
          Loading gallery...
        </div>
      )}

      {adding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-float">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h3 className="font-bold text-text">Add Gallery Image</h3>
              <button onClick={() => setAdding(null)} className="rounded-lg p-1.5 hover:bg-surface"><X size={18} /></button>
            </div>
            <div className="space-y-4 p-5">
              <div>
                <label className="label">Image URL</label>
                <input value={adding.imageUrl} onChange={(event) => setAdding({ ...adding, imageUrl: event.target.value })} placeholder="https://images.unsplash.com/..." className="input-field" />
              </div>
              {adding.imageUrl && (
                <div className="aspect-video overflow-hidden rounded-xl">
                  <img src={adding.imageUrl} alt="Preview" className="h-full w-full object-cover" />
                </div>
              )}
              <div>
                <label className="label">Title</label>
                <input value={adding.title} onChange={(event) => setAdding({ ...adding, title: event.target.value })} className="input-field" />
              </div>
              <div>
                <label className="label">Tag</label>
                <input value={adding.tag} onChange={(event) => setAdding({ ...adding, tag: event.target.value })} placeholder="e.g. Bridal" className="input-field" />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea rows={2} value={adding.description} onChange={(event) => setAdding({ ...adding, description: event.target.value })} className="input-field resize-none" />
              </div>
            </div>
            <div className="flex gap-3 border-t border-border p-5">
              <button onClick={() => setAdding(null)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="btn-primary flex-1 justify-center disabled:cursor-not-allowed disabled:opacity-70">
                <Save size={15} /> {saving ? 'Adding...' : 'Add Image'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
