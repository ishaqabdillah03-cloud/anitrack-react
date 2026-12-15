import { Tv, BookOpen } from 'lucide-react';

export default function ModeToggle({ mode, setMode }) {
  const base = 'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition md:text-sm';
  return (
    <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
      <button
        type="button"
        onClick={() => setMode('anime')}
        className={`${base} ${mode === 'anime'
          ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
          : 'text-slate-300 hover:text-white'}`}
      >
        <Tv size={14} /> Anime
      </button>
      <button
        type="button"
        onClick={() => setMode('manga')}
        className={`${base} ${mode === 'manga'
          ? 'bg-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/30'
          : 'text-slate-300 hover:text-white'}`}
      >
        <BookOpen size={14} /> Manga
      </button>
    </div>
  );
}