import { useState } from 'react';
import { Pencil, Trash2, Plus, X } from 'lucide-react';
import ItemForm from '../components/ItemForm';
import StatusBadge from '../components/StatusBadge';

export default function Manage({ items, mode, onAdd, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(null); // null | 'new' | item
  const scoped = items.filter(i => i.type === mode);
  const noun = mode === 'anime' ? 'Anime' : 'Manga';

  const handleSave = (payload) => {
    if (editing && editing !== 'new') onUpdate(editing.id, payload);
    else onAdd(payload);
    setEditing(null);
  };

  const handleDelete = (item) => {
    if (window.confirm(`Hapus "${item.title}"? Tindakan ini tidak bisa dibatalkan.`)) {
      onDelete(item.id);
    }
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black">Kelola {noun}</h1>
          <p className="text-sm text-slate-400">Tambah, edit, dan hapus item dari koleksi {noun.toLowerCase()}mu.</p>
        </div>
        <button
          onClick={() => setEditing('new')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-400"
        >
          <Plus size={16} /> Tambah {noun}
        </button>
      </header>

      {editing && (
        <section className="rounded-2xl border border-indigo-400/30 bg-indigo-500/5 p-4 md:p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold">{editing === 'new' ? `Tambah ${noun}` : `Edit ${noun}`}</h2>
            <button onClick={() => setEditing(null)} className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10" aria-label="Tutup form">
              <X size={16} />
            </button>
          </div>
          <ItemForm
            initialItem={editing === 'new' ? null : editing}
            defaultType={mode}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        </section>
      )}

      {scoped.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center text-sm text-slate-400">
          Belum ada {noun.toLowerCase()}. Klik “Tambah {noun}” untuk memulai.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-left text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="p-3">Judul</th>
                <th className="hidden p-3 md:table-cell">Status</th>
                <th className="hidden p-3 md:table-cell">Progress</th>
                <th className="p-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {scoped.map(item => (
                <tr key={item.id} className="border-t border-white/5">
                  <td className="p-3 flex items-center gap-3">
                    <div className="h-14 w-10 shrink-0 overflow-hidden rounded-md bg-slate-800">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-full w-full object-cover"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        ) : null}
                    </div>
                    <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-xs text-slate-400">{item.genre} · ⭐ {item.rating || '–'}</p>
                    </div>
                  </td>
                  <td className="hidden p-3 md:table-cell">
                    <StatusBadge status={item.status} type={item.type} />
                  </td>
                  <td className="hidden p-3 text-slate-300 md:table-cell">
                    {item.progress}/{item.total || '?'}
                  </td>
                  <td className="p-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => setEditing(item)} className="rounded-lg p-2 text-slate-300 hover:bg-white/10" aria-label="Edit">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => handleDelete(item)} className="rounded-lg p-2 text-rose-300 hover:bg-rose-500/10" aria-label="Hapus">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}