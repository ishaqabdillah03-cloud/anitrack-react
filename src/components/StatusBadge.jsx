const styles = {
  current:   'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30',
  completed: 'bg-sky-500/15 text-sky-300 ring-sky-400/30',
  planned:   'bg-amber-500/15 text-amber-300 ring-amber-400/30',
  dropped:   'bg-rose-500/15 text-rose-300 ring-rose-400/30',
};

const labels = {
  anime: { current: 'Watching', completed: 'Completed', planned: 'Plan to Watch', dropped: 'Dropped' },
  manga: { current: 'Reading',  completed: 'Completed', planned: 'Plan to Read',  dropped: 'Dropped' },
};

export default function StatusBadge({ status, type = 'anime' }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${styles[status] ?? styles.planned}`}>
      {labels[type]?.[status] ?? status}
    </span>
  );
}