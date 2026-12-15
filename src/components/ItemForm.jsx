import { useEffect, useState } from 'react';

const STATUSES = [
  { value: 'current', label: 'Sedang berjalan' },
  { value: 'completed', label: 'Selesai' },
  { value: 'planned', label: 'Rencana' },
  { value: 'dropped', label: 'Drop' },
];

const GENRES = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror',
  'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life', 'Sports',
  'Supernatural', 'Thriller', 'Dark Fantasy',
];

const emptyForm = (type) => ({
  title: '',
  type,
  genre: 'Action',
  status: 'current',
  progress: '',
  total: '',
  rating: '',
  imageUrl: '',
  notes: '',
  favorite: false,
});

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/30';
const labelClass = 'mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400';

export default function ItemForm({ initialItem, defaultType = 'anime', onSave, onCancel }) {
  const [form, setForm] = useState(() => (initialItem ? { ...initialItem } : emptyForm(defaultType)));
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(initialItem ? { ...initialItem } : emptyForm(defaultType));
    setError('');
  }, [initialItem, defaultType]);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    const progress = Number(form.progress) || 0;
    const total = Number(form.total) || 0;
    const rating = Number(form.rating) || 0;

    if (!title) return setError('Judul wajib diisi.');
    if (title.length < 2) return setError('Judul minimal 2 karakter.');
    if (progress < 0 || total < 0) return setError('Progress dan total tidak boleh negatif.');
    if (total > 0 && progress > total) return setError('Progress tidak boleh melebihi total.');
    if (rating && (rating < 1 || rating > 10)) return setError('Rating harus antara 1 dan 10.');

    onSave({
      title,
      type: form.type,
      genre: form.genre || 'Unknown',
      status: form.status,
      progress,
      total,
      rating,
      imageUrl: form.imageUrl.trim(),
      notes: form.notes.trim(),
      favorite: !!form.favorite,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-2.5 text-sm text-rose-200" role="alert">
          {error}
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        <div className="md:col-span-2">
          <label htmlFor="title" className={labelClass}>Judul *</label>
          <input id="title" name="title" value={form.title} onChange={update} placeholder="Contoh: Sousou no Frieren" className={inputClass} />
        </div>

        <div>
          <label htmlFor="type" className={labelClass}>Tipe</label>
          <select id="type" name="type" value={form.type} onChange={update} className={inputClass}>
            <option value="anime">Anime</option>
            <option value="manga">Manga</option>
          </select>
        </div>

        <div>
          <label htmlFor="genre" className={labelClass}>Genre</label>
          <select id="genre" name="genre" value={form.genre} onChange={update} className={inputClass}>
            {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="status" className={labelClass}>Status</label>
          <select id="status" name="status" value={form.status} onChange={update} className={inputClass}>
            {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="rating" className={labelClass}>Rating (1–10)</label>
          <input id="rating" name="rating" type="number" min="0" max="10" value={form.rating} onChange={update} placeholder="0" className={inputClass} />
        </div>

        <div>
          <label htmlFor="progress" className={labelClass}>Progress</label>
          <input id="progress" name="progress" type="number" min="0" value={form.progress} onChange={update} placeholder="0" className={inputClass} />
        </div>

        <div>
          <label htmlFor="total" className={labelClass}>Total Episode / Chapter</label>
          <input id="total" name="total" type="number" min="0" value={form.total} onChange={update} placeholder="0" className={inputClass} />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="imageUrl" className={labelClass}>URL Gambar (opsional)</label>
          <input id="imageUrl" name="imageUrl" value={form.imageUrl} onChange={update} placeholder="https://..." className={inputClass} />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="notes" className={labelClass}>Catatan</label>
          <textarea id="notes" name="notes" rows={2} value={form.notes} onChange={update} placeholder="Kesan, episode favorit, dll." className={inputClass} />
        </div>

        <label className="flex items-center gap-2 text-sm text-slate-300 md:col-span-2">
          <input type="checkbox" name="favorite" checked={!!form.favorite} onChange={update} className="h-4 w-4 rounded border-white/20 bg-white/5" />
          Tandai sebagai favorit
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="submit" className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-400">
          {initialItem ? 'Simpan Perubahan' : 'Tambah ke Koleksi'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-slate-300 hover:bg-white/5">
            Batal
          </button>
        )}
      </div>
    </form>
  );
}