import { Link } from 'react-router-dom';
import { Code, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-black">Tentang AniTrack</h1>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <p className="text-sm leading-relaxed text-slate-300">
          AniTrack adalah aplikasi pelacak <b>anime</b> dan <b>manga</b> pribadi. Tujuan utamanya
          sederhana: menyatukan daftar tontonan/bacaan, status, progres, rating, dan favorit dalam
          satu dashboard yang ringan. Semua data disimpan secara lokal di browser kamu.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Data trending di dashboard diambil secara read-only dari{' '}
          <a href="https://jikan.moe" target="_blank" rel="noreferrer" className="text-indigo-300 underline">
            Jikan API
          </a>
          , API publik berbasis MyAnimeList tanpa API key.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="flex items-center gap-2 text-sm font-bold"><Sparkles size={16} /> Fitur unik</p>
          <p className="mt-2 text-sm text-slate-300">
            Toggle <b>Anime ↔ Manga</b> mengubah seluruh konteks aplikasi: statistik, chart,
            daftar, form, dan bahkan label status (“Watching” ↔ “Reading”).
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="flex items-center gap-2 text-sm font-bold"><Code size={16} /> Pembuat</p>
          <p className="mt-2 text-sm text-slate-300">
            Ishaq Abdillah · Student React Vibe Coding Challenge.<br />
            <a href="https://github.com/ishaqabdillah03-cloud/anitrack-react" className="text-indigo-300 underline">
              Lihat repository di GitHub
            </a>
          </p>
        </div>
      </div>

      <Link to="/" className="inline-block rounded-xl bg-indigo-500 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-400">
        Kembali ke Dashboard
      </Link>
    </div>
  );
}