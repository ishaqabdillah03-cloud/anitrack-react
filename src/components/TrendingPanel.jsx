import { useEffect, useState } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

export default function TrendingPanel({ mode }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    fetch(`https://api.jikan.moe/v4/top/${mode}?limit=6`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(json => { if (!cancelled) setData(json.data ?? []); })
      .catch(err => { if (!cancelled) setError(err.message || 'Gagal memuat'); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [mode, reload]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
          Trending {mode === 'anime' ? 'Anime' : 'Manga'}
        </h2>
        <button
          type="button"
          onClick={() => setReload(n => n + 1)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          aria-label="Muat ulang"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>
      <p className="mt-1 text-xs text-slate-500">Sumber: Jikan API · MyAnimeList</p>

      {loading && (
        <div className="mt-4 space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-14 animate-pulse rounded-xl bg-white/5" />
          ))}
        </div>
      )}

      {error && !loading && (
        <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">
          <p className="flex items-center gap-2 font-bold">
            <AlertTriangle size={14} /> API gagal dimuat
          </p>
          <p className="mt-1">{error}. Koleksi lokal tetap berfungsi.</p>
          <button
            type="button"
            onClick={() => setReload(n => n + 1)}
            className="mt-2 rounded-lg bg-amber-400/20 px-2 py-1 font-bold"
          >
            Coba lagi
          </button>
        </div>
      )}

      {!loading && !error && (
        <ul className="mt-3 space-y-2 overflow-y-auto pr-1" style={{ maxHeight: 340 }}>
          {data.map((entry, i) => (
            <li key={entry.mal_id} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-2">
              <span className="w-4 text-center text-xs font-black text-slate-500">{i + 1}</span>
              <img
                src={entry.images?.jpg?.image_url}
                alt={entry.title}
                loading="lazy"
                onError={e => (e.currentTarget.style.visibility = 'hidden')}
                className="h-14 w-10 shrink-0 rounded-md bg-slate-800 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{entry.title}</p>
                <p className="truncate text-xs text-slate-400">
                  ⭐ {entry.score ?? '–'} · {entry.genres?.slice(0, 2).map(g => g.name).join(', ') || '—'}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}