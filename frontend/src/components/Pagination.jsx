export function Pagination({ page = 1, total = 1, onChange }) {
  return (
    <div className="flex items-center justify-end gap-2 text-sm text-slate-600">
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} className="rounded-md border border-slate-300 px-3 py-2 disabled:cursor-not-allowed disabled:opacity-50">Prev</button>
      <span>{page} / {total}</span>
      <button type="button" disabled={page >= total} onClick={() => onChange(page + 1)} className="rounded-md border border-slate-300 px-3 py-2 disabled:cursor-not-allowed disabled:opacity-50">Next</button>
    </div>
  )
}
