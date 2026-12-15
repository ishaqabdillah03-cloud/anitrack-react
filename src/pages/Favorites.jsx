import { useState } from 'react';
import ItemCard from '../components/ItemCard';
import EmptyState from '../components/EmptyState';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

export default function Favorites({ items, mode, onToggleFavorite }) {
  const favorites = items.filter(i => i.type === mode && i.favorite);
  const noun = mode === 'anime' ? 'Anime' : 'Manga';

  return (
    <div className="space-y-5">
      <header className="flex items-center gap-3 border-b border-white/10 pb-4">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-500/20 text-amber-400">
          <Star size={24} className="fill-amber-400" />
        </span>
        <div>
          <h1 className="text-2xl font-black">Favorit {noun}</h1>
          <p className="text-sm text-slate-400">Koleksi {noun.toLowerCase()} terbaik pilihanmu.</p>
        </div>
      </header>

      {favorites.length === 0 ? (
        <EmptyState
          title="Belum ada favorit"
          message={`Kamu belum menandai satupun ${noun.toLowerCase()} sebagai favorit. Buka detail item dan klik "Tandai favorit".`}
          action={
            <Link to="/explore" className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-400">
              Cari {noun}
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {favorites.map(item => (
            <ItemCard key={item.id} item={item} onToggleFavorite={onToggleFavorite} />
          ))}
        </div>
      )}
    </div>
  );
}