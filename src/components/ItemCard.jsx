import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import StatusBadge from './StatusBadge';

const gradients = [
  'from-indigo-600 to-violet-600',
  'from-fuchsia-600 to-pink-600',
  'from-sky-600 to-cyan-500',
  'from-emerald-600 to-teal-500',
  'from-amber-500 to-orange-600',
  'from-rose-600 to-red-500',
];

const pickGradient = (str = '') => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return gradients[h % gradients.length];
};

export default function ItemCard({ item, onToggleFavorite }) {
  const pct = item.total > 0 ? Math.min(100, Math.round((item.progress / item.total) * 100)) : 0;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-indigo-400/40 hover:shadow-2xl hover:shadow-indigo-500/10">
      <Link to={`/explore/${item.id}`} className="block">
        <div className={`relative aspect-[2/3] w-full overflow-hidden bg-gradient-to-br ${pickGradient(item.title)}`}>
          <span className="absolute inset-0 grid place-items-center text-5xl font-black text-white/50">
            {item.title?.[0]?.toUpperCase() ?? '?'}
          </span>
          {item.imageUrl && (
            <img
              src={item.imageUrl}
              alt={item.title}
              loading="lazy"
              onError={e => (e.currentTarget.style.display = 'none')}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-2.5 pt-8">
            <StatusBadge status={item.status} type={item.type} />
            <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-200">
              {item.type}
            </span>
          </div>
        </div>

        <div className="p-3">
          <h3 className="line-clamp-2 text-sm font-bold leading-snug">{item.title}</h3>
          <p className="mt-0.5 truncate text-xs text-slate-400">{item.genre}</p>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
            <span>{item.progress}/{item.total || '?'}</span>
            <span className="flex items-center gap-1 text-amber-300">
              <Star size={11} className="fill-amber-300" /> {item.rating || '–'}
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-fuchsia-400"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => onToggleFavorite?.(item.id)}
        aria-label="Toggle favorit"
        className={`absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full backdrop-blur transition ${
          item.favorite
            ? 'bg-amber-400 text-slate-950'
            : 'bg-slate-950/60 text-white hover:bg-slate-900'
        }`}
      >
        <Star size={15} className={item.favorite ? 'fill-slate-950' : ''} />
      </button>
    </article>
  );
}