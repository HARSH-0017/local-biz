'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react';
import { allTeam } from '@/data';
import StarRating from '@/components/ui/StarRating';
import { cn } from '@/lib/utils';
import { createTeamMember, deleteTeamMember, listTeamMembers, updateTeamMember } from '@/lib/api';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import type { CategoryId, TeamMember } from '@/types';

const categoryTabs: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'clinic', label: 'Clinic', emoji: '🏥' },
  { id: 'coaching', label: 'Coaching', emoji: '🎓' },
  { id: 'salon', label: 'Salon', emoji: '💄' },
];

const emptyMember = (category: CategoryId): TeamMember => ({
  id: 'draft',
  name: '',
  role: '',
  bio: '',
  experience: '',
  specialties: [],
  rating: 5,
  reviewCount: 0,
  imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg',
  category,
});

export default function AdminTeamPage() {
  const { token } = useAdminAuth();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('clinic');
  const [team, setTeam] = useState<Record<CategoryId, TeamMember[]>>({
    clinic: [...allTeam.clinic],
    coaching: [...allTeam.coaching],
    salon: [...allTeam.salon],
  });
  const [editing, setEditing] = useState<TeamMember | null>(null);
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

    listTeamMembers(activeCategory)
      .then((items) => {
        if (active) {
          setTeam((current) => ({ ...current, [activeCategory]: items }));
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load team members.');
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

  const list = team[activeCategory];

  const handleSave = async () => {
    if (!editing || !token) {
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      name: editing.name,
      role: editing.role,
      bio: editing.bio,
      experience: editing.experience,
      specialties: editing.specialties,
      rating: editing.rating,
      reviewCount: editing.reviewCount,
      imageUrl: editing.imageUrl,
      category: editing.category,
    };

    try {
      const savedMember = isNew
        ? await createTeamMember(payload, token)
        : await updateTeamMember(editing.id, payload, token);

      setTeam((current) => ({
        ...current,
        [activeCategory]: isNew
          ? [...current[activeCategory], savedMember]
          : current[activeCategory].map((item) => (item.id === savedMember.id ? savedMember : item)),
      }));
      setEditing(null);
      setIsNew(false);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save the team member.');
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
      await deleteTeamMember(id, token);
      setTeam((current) => ({
        ...current,
        [activeCategory]: current[activeCategory].filter((item) => item.id !== id),
      }));
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Unable to delete the team member.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-text">Manage Team</h2>
          <p className="mt-0.5 text-sm text-text-muted">Add, edit, or remove team members.</p>
        </div>
        <button onClick={() => { setEditing(emptyMember(activeCategory)); setIsNew(true); }} className="btn-primary">
          <Plus size={16} /> Add Member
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((member) => (
          <div key={member.id} className="overflow-hidden rounded-2xl border border-border bg-white transition-all hover:shadow-card">
            <div className="relative h-36 overflow-hidden bg-gradient-to-br from-primary-50 to-primary-100">
              <img src={member.imageUrl} alt={member.name} className="h-full w-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-2 right-2 flex gap-1">
                <button onClick={() => { setEditing(member); setIsNew(false); }} className="rounded-lg bg-white/90 p-1.5 text-primary transition-colors hover:bg-white">
                  <Pencil size={13} />
                </button>
                <button onClick={() => handleDelete(member.id)} className="rounded-lg bg-white/90 p-1.5 text-red-500 transition-colors hover:bg-white">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <div className="font-bold text-text">{member.name}</div>
              <div className="mb-1 text-xs font-medium text-primary">{member.role}</div>
              <div className="mb-2 flex items-center gap-2">
                <StarRating rating={member.rating} />
                <span className="text-xs text-text-muted">({member.reviewCount})</span>
              </div>
              <div className="text-xs text-text-muted">{member.experience} experience</div>
              <div className="mt-2 flex flex-wrap gap-1">
                {member.specialties.slice(0, 2).map((specialty) => (
                  <span key={specialty} className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] text-primary">{specialty}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
        {!loading && list.length === 0 && (
          <div className="col-span-3 rounded-2xl border border-border bg-white py-12 text-center text-text-muted">
            No team members yet. Add one!
          </div>
        )}
        {loading && (
          <div className="col-span-3 rounded-2xl border border-border bg-white py-12 text-center text-text-muted">
            Loading team members...
          </div>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-float">
            <div className="sticky top-0 flex items-center justify-between border-b border-border bg-white p-5">
              <h3 className="font-bold text-text">{isNew ? 'Add Team Member' : 'Edit Team Member'}</h3>
              <button onClick={() => setEditing(null)} className="rounded-lg p-1.5 hover:bg-surface"><X size={18} /></button>
            </div>
            <div className="space-y-4 p-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Full Name</label>
                  <input value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="label">Experience</label>
                  <input value={editing.experience} onChange={(event) => setEditing({ ...editing, experience: event.target.value })} placeholder="e.g. 8 years" className="input-field" />
                </div>
              </div>
              <div>
                <label className="label">Role / Designation</label>
                <input value={editing.role} onChange={(event) => setEditing({ ...editing, role: event.target.value })} className="input-field" />
              </div>
              <div>
                <label className="label">Bio</label>
                <textarea rows={3} value={editing.bio} onChange={(event) => setEditing({ ...editing, bio: event.target.value })} className="input-field resize-none" />
              </div>
              <div>
                <label className="label">Photo URL</label>
                <input value={editing.imageUrl} onChange={(event) => setEditing({ ...editing, imageUrl: event.target.value })} className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Rating</label>
                  <input
                    value={editing.rating}
                    onChange={(event) => setEditing({ ...editing, rating: Number(event.target.value) || 0 })}
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Review Count</label>
                  <input
                    value={editing.reviewCount}
                    onChange={(event) => setEditing({ ...editing, reviewCount: Number(event.target.value) || 0 })}
                    type="number"
                    min="0"
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="label">Specialties (comma-separated)</label>
                <input
                  value={editing.specialties.join(', ')}
                  onChange={(event) => setEditing({
                    ...editing,
                    specialties: event.target.value.split(',').map((value) => value.trim()).filter(Boolean),
                  })}
                  className="input-field"
                />
              </div>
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
