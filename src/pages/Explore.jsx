import { useMemo, useState } from 'react';
import SearchBar from '../components/SearchBar';
import ItemCard from '../components/ItemCard';
import EmptyState from '../components/EmptyState';

const STATUS_OPTIONS = [
  { value: 'all', label: 'Semua status' },
  { value: 'current', label: 'Sedang berjalan' },
  { value: 'completed', label: 'Selesai' },
  { value: 'planned', label: 'Rencana' },
  { value: 'dropped', label: 'Drop' },
];

export default function Explore({ items, mode, onToggleFavorite }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const scoped = items.filter(i => i.type === mode);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scoped
      .filter(i => (status === 'all' ? true : i.status === status))
      .filter(i => (favoritesOnly ? i.favorite : true))
      .filter(i =>
        q
          ? i.title.toLowerCase().includes(q) || i.genre.toLowerCase().includes(q)
          : true
      )
      .sort((a, b) => a.title.localeCompare(b.title));
  }, [scoped, query, status, favoritesOnly]);

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-black">Explore {mode === 'anime' ? 'Anime' : 'Manga'}</h1>
        <p className="text-sm text-slate-400">
          {scoped.length} item di koleksimu · {filtered.length} ditampilkan
        </p>
      </header>

      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 md:flex-row md:items-center">
        <SearchBar value={query} onChange={setQuery} placeholder={`Cari judul ${mode}...`} />
        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-slate-100 focus:outline-none"
        >
          {STATUS_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={favoritesOnly}
            onChange={e => setFavoritesOnly(e.target.checked)}
            className="h-4 w-4 rounded border-white/20 bg-white/5"
          />
          Favorit saja
        </label>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Tidak ada hasil"
          message="Coba kata kunci lain, atau reset filter untuk melihat semua item."
          action={
            <button
              onClick={() => { setQuery(''); setStatus('all'); setFavoritesOnly(false); }}
              className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-400"
            >
              Reset filter
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map(item => (
            <ItemCard key={item.id} item={item} onToggleFavorite={onToggleFavorite} />
          ))}
        </div>
      )}
    </div>
  );
}