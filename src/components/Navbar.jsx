import { Link, NavLink } from 'react-router-dom';
// PERHATIKAN BARIS DI BAWAH INI: Ada tambahan 'Star' di paling akhir
import { LayoutDashboard, Compass, Library, Info, Tv, BookOpen, Star } from 'lucide-react';
import ModeToggle from './ModeToggle';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/favorites', label: 'Favorit', icon: Star }, // <-- Menu Favorit
  { to: '/manage', label: 'Manage', icon: Library },
  { to: '/about', label: 'About', icon: Info },
];

export default function Navbar({ mode, setMode }) {
  return (
    <>
      {/* HEADER KHUSUS MOBILE (Tampil di atas) */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-slate-950/85 p-4 backdrop-blur md:hidden">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white">
            {mode === 'anime' ? <Tv size={16} /> : <BookOpen size={16} />}
          </span>
          <span className="text-lg font-black tracking-tight">
            Ani<span className="text-indigo-400">Track</span>
          </span>
        </Link>
        <ModeToggle mode={mode} setMode={setMode} />
      </div>

      {/* SIDEBAR DESKTOP & BOTTOM NAV MOBILE */}
      <aside className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-white/10 bg-slate-950/90 backdrop-blur md:sticky md:top-0 md:h-screen md:w-64 md:flex-col md:border-r md:border-t-0 md:bg-slate-950/50">
        
        {/* LOGO (Hanya tampil di Desktop) */}
        <div className="hidden items-center gap-2 p-6 pb-2 md:flex">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white">
              {mode === 'anime' ? <Tv size={18} /> : <BookOpen size={18} />}
            </span>
            <span className="text-xl font-black tracking-tight">
              Ani<span className="text-indigo-400">Track</span>
            </span>
          </Link>
        </div>

        {/* MENU LINKS */}
        <nav className="flex w-full flex-row justify-around p-2 md:mt-6 md:flex-col md:gap-2 md:p-4">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 rounded-xl px-4 py-2 text-[10px] font-medium transition md:flex-row md:justify-start md:gap-3 md:py-3 md:text-sm ${
                  isActive
                    ? 'bg-indigo-500/15 text-indigo-300 md:bg-indigo-500/10'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`
              }
            >
              <Icon size={20} className="md:h-5 md:w-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* TOGGLE MODE (Hanya tampil di Desktop, di bagian bawah sidebar) */}
        <div className="hidden md:mt-auto md:block md:p-4">
          <ModeToggle mode={mode} setMode={setMode} />
        </div>
      </aside>
    </>
  );
}