const accents = {
  indigo:  { grad: 'from-indigo-500/25',  text: 'text-indigo-300'  },
  emerald: { grad: 'from-emerald-500/25', text: 'text-emerald-300' },
  fuchsia: { grad: 'from-fuchsia-500/25', text: 'text-fuchsia-300' },
  amber:   { grad: 'from-amber-500/25',   text: 'text-amber-300'   },
};

export default function StatCard({ label, value, icon: Icon, accent = 'indigo' }) {
  const a = accents[accent] ?? accents.indigo;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className={`absolute inset-0 bg-gradient-to-br ${a.grad} to-transparent`} />
      <div className="relative flex items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
          <p className="mt-1 text-3xl font-black text-white">{value}</p>
        </div>
        {Icon && (
          <span className={`rounded-xl bg-white/10 p-2 ${a.text}`}>
            <Icon size={18} />
          </span>
        )}
      </div>
    </div>
  );
}