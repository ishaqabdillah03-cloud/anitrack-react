import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Star, Plus } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';

export default function Detail({ items, onToggleFavorite, onUpdate }) {
  const { id } = useParams();
  const item = items.find(i => i.id === id);

  if (!item) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-rose-400/30 bg-rose-500/10 p-8 text-center">
        <h1 className="text-xl font-bold text-rose-200">Item tidak ditemukan</h1>
        <p className="mt-2 text-sm text-rose-200/70">ID “{id}” tidak ada di koleksimu.</p>
        <Link to="/explore" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-950">
          <ArrowLeft size={16} /> Kembali ke Explore
        </Link>
      </div>
    );
  }

  const pct = item.total > 0 ? Math.min(100, Math.round((item.progress / item.total) * 100)) : 0;

  return (
    <div className="space-y-4">
      <Link to="/explore" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white">
        <ArrowLeft size={16} /> Kembali
      </Link>

      <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-4 md:grid-cols-[260px_1fr] md:p-6">
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-fuchsia-600">
          <span className="absolute inset-0 grid place-items-center text-6xl font-black text-white/50">
            {item.title[0]?.toUpperCase()}
          </span>
          {item.imageUrl && (
            <img
              src={item.imageUrl}
              alt={item.title}
              onError={e => (e.currentTarget.style.display = 'none')}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={item.status} type={item.type} />
            <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">{item.type}</span>
            <span className="text-xs text-slate-400">{item.genre}</span>
          </div>

          <h1 className="mt-2 text-2xl font-black md:text-3xl">{item.title}</h1>

          <div className="mt-4 grid grid-cols-2 gap-2 text-sm md:grid-cols-4">
            <div className="rounded-xl bg-white/5 p-3"><p className="text-xs text-slate-400">Progress</p><p className="font-bold">{item.progress}/{item.total || '?'}</p></div>
            <div className="rounded-xl bg-white/5 p-3"><p className="text-xs text-slate-400">Rating</p><p className="font-bold">{item.rating || '–'}</p></div>
            <div className="rounded-xl bg-white/5 p-3"><p className="text-xs text-slate-400">Status</p><p className="font-bold capitalize">{item.status}</p></div>
            <div className="rounded-xl bg-white/5 p-3"><p className="text-xs text-slate-400">Favorit</p><p className="font-bold">{item.favorite ? 'Ya' : 'Tidak'}</p></div>
          </div>

          <div className="mt-4">
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-gradient-to-r from-indigo-400 to-fuchsia-400" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-1 text-xs text-slate-400">{pct}% selesai</p>
          </div>

          {item.notes && (
            <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Catatan</p>
              <p className="mt-1 text-sm">{item.notes}</p>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              onClick={() => onToggleFavorite(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-bold ${
                item.favorite
                  ? 'bg-amber-400 text-slate-950'
                  : 'border border-white/15 text-slate-200 hover:bg-white/5'
              }`}
            >
              <Star size={16} className={item.favorite ? 'fill-slate-950' : ''} />
              {item.favorite ? 'Hapus favorit' : 'Tandai favorit'}
            </button>
            <button
              onClick={() =>
                onUpdate(item.id, {
                  progress: Math.min(item.total || item.progress + 1, item.progress + 1),
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3 py-2 text-sm font-bold text-slate-200 hover:bg-white/5"
            >
              <Plus size={16} /> +1 Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}