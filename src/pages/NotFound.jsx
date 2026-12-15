import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-white/10 bg-white/[0.03] p-10 text-center">
      <p className="text-6xl font-black text-indigo-400">404</p>
      <h1 className="mt-2 text-xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-sm text-slate-400">
        URL yang kamu buka tidak tersedia. Coba kembali ke halaman utama.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <Link to="/" className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-950">
          <Home size={16} /> Dashboard
        </Link>
        <Link to="/explore" className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-sm font-bold text-white hover:bg-white/5">
          <Compass size={16} /> Explore
        </Link>
      </div>
    </div>
  );
}