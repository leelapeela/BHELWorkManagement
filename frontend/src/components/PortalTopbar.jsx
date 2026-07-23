import { Bell, UserCircle } from 'lucide-react'

export default function PortalTopbar({ title }) {
  return (
    <div className="flex flex-col gap-4 rounded-[1.75rem] bg-white/90 px-6 py-5 shadow-lg shadow-slate-200/50 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{title}</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">{title}</h1>
      </div>
      <div className="flex items-center gap-4 text-slate-600">
        <button type="button" className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition hover:bg-slate-200">
          <Bell size={20} />
        </button>
        <div className="inline-flex items-center gap-3 rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-800">
          <UserCircle size={20} className="text-slate-600" />
          <span>Rajesh Kumar</span>
        </div>
      </div>
    </div>
  )
}
