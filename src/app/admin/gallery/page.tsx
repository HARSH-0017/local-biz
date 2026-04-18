'use client';

import { useState } from 'react';
import { Plus, Trash2, X, Save } from 'lucide-react';
import { allGallery } from '@/data';
import type { GalleryItem, CategoryId } from '@/types';
import { cn } from '@/lib/utils';

const categoryTabs: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'clinic', label: 'Clinic', emoji: '🏥' },
  { id: 'coaching', label: 'Coaching', emoji: '🎓' },
  { id: 'salon', label: 'Salon', emoji: '💄' },
];

const emptyItem = (category: CategoryId): GalleryItem => ({
  id: '', title: '', description: '', imageUrl: '', tag: '', category,
});

export default function AdminGalleryPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('clinic');
  const [gallery, setGallery] = useState<Record<CategoryId, GalleryItem[]>>({
    clinic: [...allGallery.clinic],
    coaching: [...allGallery.coaching],
    salon: [...allGallery.salon],
  });
  const [adding, setAdding] = useState<GalleryItem | null>(null);

  const list = gallery[activeCategory];

  const handleSave = () => {
    if (!adding) return;
    setGallery((prev) => ({
      ...prev,
      [activeCategory]: [...prev[activeCategory], { ...adding, id: `new-${Date.now()}` }],
    }));
    setAdding(null);
  };

  const handleDelete = (id: string) => {
    setGallery((prev) => ({ ...prev, [activeCategory]: prev[activeCategory].filter((g) => g.id !== id) }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text font-display">Manage Gallery</h2>
          <p className="text-text-muted text-sm mt-0.5">Add or remove gallery images for each category.</p>
        </div>
        <button onClick={() => setAdding(emptyItem(activeCategory))} className="btn-primary">
          <Plus size={16} /> Add Image
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-surface p-1.5 rounded-2xl border border-border w-fit">
        {categoryTabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveCategory(tab.id)}
            className={cn('flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all',
              activeCategory === tab.id ? 'bg-primary text-white shadow-sm' : 'text-text-muted hover:text-text'
            )}>
            {tab.emoji} {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {list.map((item) => (
          <div key={item.id} className="relative rounded-2xl overflow-hidden aspect-[4/3] group border border-border">
            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
              <button onClick={() => handleDelete(item.id)} className="self-end p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                <Trash2 size={14} />
              </button>
              <div>
                <p className="text-white text-sm font-semibold">{item.title}</p>
                <span className="text-xs text-white/70 bg-white/20 px-2 py-0.5 rounded-full">{item.tag}</span>
              </div>
            </div>
          </div>
        ))}

        {/* Add placeholder */}
        <button
          onClick={() => setAdding(emptyItem(activeCategory))}
          className="aspect-[4/3] rounded-2xl border-2 border-dashed border-border hover:border-primary hover:bg-primary-50 transition-all flex flex-col items-center justify-center gap-2 text-text-muted hover:text-primary"
        >
          <Plus size={24} />
          <span className="text-sm font-medium">Add Image</span>
        </button>
      </div>

      {/* Add modal */}
      {adding && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-float w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h3 className="font-bold text-text">Add Gallery Image</h3>
              <button onClick={() => setAdding(null)} className="p-1.5 rounded-lg hover:bg-surface"><X size={18} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="label">Image URL</label>
                <input value={adding.imageUrl} onChange={(e) => setAdding({ ...adding, imageUrl: e.target.value })} placeholder="https://images.unsplash.com/..." className="input-field" />
              </div>
              {adding.imageUrl && (
                <div className="rounded-xl overflow-hidden aspect-video">
                  <img src={adding.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
              <div>
                <label className="label">Title</label>
                <input value={adding.title} onChange={(e) => setAdding({ ...adding, title: e.target.value })} className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Tag</label>
                  <input value={adding.tag} onChange={(e) => setAdding({ ...adding, tag: e.target.value })} placeholder="e.g. Bridal" className="input-field" />
                </div>
              </div>
              <div>
                <label className="label">Description</label>
                <textarea rows={2} value={adding.description} onChange={(e) => setAdding({ ...adding, description: e.target.value })} className="input-field resize-none" />
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t border-border">
              <button onClick={() => setAdding(null)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={handleSave} className="btn-primary flex-1 justify-center"><Save size={15} /> Add Image</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
