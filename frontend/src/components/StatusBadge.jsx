const badgeStyles = {
  Submitted: 'bg-sky-100 text-sky-700',
  Pending: 'bg-amber-100 text-amber-700',
  Approved: 'bg-emerald-100 text-emerald-700',
  Rejected: 'bg-rose-100 text-rose-700',
  Active: 'bg-emerald-100 text-emerald-700',
  Inactive: 'bg-slate-100 text-slate-700',
}

export function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${badgeStyles[status] || 'bg-slate-100 text-slate-700'}`}>
      {status}
    </span>
  )
}
