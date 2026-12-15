import { Link } from 'react-router-dom';
import { Tv, BookOpen, PlayCircle, CheckCircle2, Star } from 'lucide-react';
import StatCard from '../components/StatCard';
import StatusChart from '../components/StatusChart';
import TrendingPanel from '../components/TrendingPanel';
import ItemCard from '../components/ItemCard'; // <-- Import ItemCard

// Tambahkan onToggleFavorite di parameter props
export default function Dashboard({ items, mode, onToggleFavorite }) {
  const scoped = items.filter(i => i.type === mode);
  const noun = mode === 'anime' ? 'Anime' : 'Manga';
  const current = scoped.filter(i => i.status === 'current').length;
  const completed = scoped.filter(i => i.status === 'completed').length;
  const favorites = scoped.filter(i => i.favorite);

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-600/30 via-slate-900 to-fuchsia-600/20 p-6 md:p-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-300">
          Dashboard · Mode {noun}
        </p>
        <h1 className="mt-2 text-3xl font-black leading-tight md:text-5xl">
          Lacak {noun} favoritmu<br className="hidden md:block" /> dalam satu tempat.
        </h1>
        <p className="mt-3 max-w-xl text-sm text-slate-300">
          Ganti mode <b>Anime ↔ Manga</b> lewat toggle di navbar. Semua koleksi tersimpan
          di browser-mu lewat <code>localStorage</code>.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link to="/explore" className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-950 hover:bg-slate-200">
            Buka Explore
          </Link>
          <Link to="/manage" className="rounded-xl border border-white/20 px-4 py-2 text-sm font-bold text-white hover:bg-white/10">
            Tambah {noun}
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        <StatCard label={`Total ${noun}`} value={scoped.length} icon={mode === 'anime' ? Tv : BookOpen} accent="indigo" />
        <StatCard label={mode === 'anime' ? 'Watching' : 'Reading'} value={current} icon={PlayCircle} accent="emerald" />
        <StatCard label="Completed" value={completed} icon={CheckCircle2} accent="fuchsia" />
        <StatCard label="Favorites" value={favorites.length} icon={Star} accent="amber" />
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6 lg:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Distribusi Status</h2>
          <div className="mt-4 h-64">
            <StatusChart items={scoped} mode={mode} />
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6 lg:col-span-2">
          <TrendingPanel mode={mode} />
        </div>
      </section>

      {/* SECTION PREVIEW FAVORIT DI BAGIAN BAWAH */}
      {favorites.length > 0 && (
        <section className="mt-8 border-t border-white/10 pt-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Favorit {noun}</h2>
            <Link to="/favorites" className="text-sm font-bold text-indigo-400 hover:text-indigo-300">
              Lihat semua →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {favorites.slice(0, 5).map(item => (
              <ItemCard key={item.id} item={item} onToggleFavorite={onToggleFavorite} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}