import { Inbox } from 'lucide-react';

export default function EmptyState({ title = 'Kosong', message, action }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center">
      <Inbox className="mb-2 text-slate-500" />
      <p className="font-bold">{title}</p>
      {message && <p className="mt-1 max-w-sm text-sm text-slate-400">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}