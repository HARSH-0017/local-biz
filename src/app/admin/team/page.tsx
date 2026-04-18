'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react';
import { allTeam } from '@/data';
import type { TeamMember, CategoryId } from '@/types';
import StarRating from '@/components/ui/StarRating';
import { cn } from '@/lib/utils';

const categoryTabs: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'clinic', label: 'Clinic', emoji: '🏥' },
  { id: 'coaching', label: 'Coaching', emoji: '🎓' },
  { id: 'salon', label: 'Salon', emoji: '💄' },
];

const emptyMember = (category: CategoryId): TeamMember => ({
  id: '', name: '', role: '', bio: '', experience: '', specialties: [], rating: 5, reviewCount: 0, imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg', category,
});

export default function AdminTeamPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('clinic');
  const [team, setTeam] = useState<Record<CategoryId, TeamMember[]>>({
    clinic: [...allTeam.clinic],
    coaching: [...allTeam.coaching],
    salon: [...allTeam.salon],
  });
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [isNew, setIsNew] = useState(false);

  const list = team[activeCategory];

  const handleSave = () => {
    if (!editing) return;
    setTeam((prev) => {
      const updated = isNew
        ? [...prev[activeCategory], { ...editing, id: `new-${Date.now()}` }]
        : prev[activeCategory].map((m) => (m.id === editing.id ? editing : m));
      return { ...prev, [activeCategory]: updated };
    });
    setEditing(null);
    setIsNew(false);
  };

  const handleDelete = (id: string) => {
    setTeam((prev) => ({ ...prev, [activeCategory]: prev[activeCategory].filter((m) => m.id !== id) }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text font-display">Manage Team</h2>
          <p className="text-text-muted text-sm mt-0.5">Add, edit, or remove team members.</p>
        </div>
        <button onClick={() => { setEditing(emptyMember(activeCategory)); setIsNew(true); }} className="btn-primary">
          <Plus size={16} /> Add Member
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

      {/* Cards grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((member) => (
          <div key={member.id} className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-card transition-all">
            <div className="h-36 bg-gradient-to-br from-primary-50 to-primary-100 relative overflow-hidden">
              <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-2 right-2 flex gap-1">
                <button onClick={() => { setEditing(member); setIsNew(false); }} className="p-1.5 bg-white/90 rounded-lg text-primary hover:bg-white transition-colors">
                  <Pencil size={13} />
                </button>
                <button onClick={() => handleDelete(member.id)} className="p-1.5 bg-white/90 rounded-lg text-red-500 hover:bg-white transition-colors">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <div className="font-bold text-text">{member.name}</div>
              <div className="text-primary text-xs font-medium mb-1">{member.role}</div>
              <div className="flex items-center gap-2 mb-2">
                <StarRating rating={member.rating} />
                <span className="text-xs text-text-muted">({member.reviewCount})</span>
              </div>
              <div className="text-text-muted text-xs">{member.experience} experience</div>
              <div className="flex flex-wrap gap-1 mt-2">
                {member.specialties.slice(0, 2).map((s) => (
                  <span key={s} className="text-[10px] bg-primary-50 text-primary px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
        {list.length === 0 && (
          <div className="col-span-3 py-12 text-center text-text-muted bg-white rounded-2xl border border-border">
            No team members yet. Add one!
          </div>
        )}
      </div>

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-float w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-border sticky top-0 bg-white">
              <h3 className="font-bold text-text">{isNew ? 'Add Team Member' : 'Edit Team Member'}</h3>
              <button onClick={() => setEditing(null)} className="p-1.5 rounded-lg hover:bg-surface"><X size={18} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Full Name</label>
                  <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="label">Experience</label>
                  <input value={editing.experience} onChange={(e) => setEditing({ ...editing, experience: e.target.value })} placeholder="e.g. 8 years" className="input-field" />
                </div>
              </div>
              <div>
                <label className="label">Role / Designation</label>
                <input value={editing.role} onChange={(e) => setEditing({ ...editing, role: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="label">Bio</label>
                <textarea rows={3} value={editing.bio} onChange={(e) => setEditing({ ...editing, bio: e.target.value })} className="input-field resize-none" />
              </div>
              <div>
                <label className="label">Photo URL</label>
                <input value={editing.imageUrl} onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="label">Specialties (comma-separated)</label>
                <input value={editing.specialties.join(', ')} onChange={(e) => setEditing({ ...editing, specialties: e.target.value.split(',').map((s) => s.trim()) })} className="input-field" />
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
