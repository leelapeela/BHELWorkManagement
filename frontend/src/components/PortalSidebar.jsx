import { NavLink } from 'react-router-dom'
import logo from '../assets/bhel_logo.png'

export default function PortalSidebar({ items, title, open, onClose }) {
  return (
    <div className={`fixed inset-y-0 left-0 z-40 w-80 transform bg-slate-950 text-white transition duration-300 lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
      <div className="flex h-full flex-col border-r border-slate-800 bg-slate-950/95 px-6 py-6 shadow-xl lg:shadow-none">
        <div className="mb-10 flex items-center gap-3">
          <img src={logo} alt="BHEL HPVP" className="h-11 w-11 object-contain" />
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300">BHEL HPVP</p>
            <h2 className="text-lg font-semibold text-white">Portal</h2>
          </div>
        </div>
        <div className="mb-8 flex items-center justify-between lg:hidden">
          <button type="button" onClick={onClose} className="rounded-full bg-slate-800 px-3 py-2 text-sm text-slate-200">Close</button>
        </div>
        <div className="space-y-1 text-sm">
          <p className="mb-4 text-xs uppercase tracking-[0.28em] text-slate-400">{title}</p>
          {items.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-3xl px-4 py-3 transition ${isActive ? 'bg-sky-800 text-white shadow-lg shadow-sky-900/20' : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'}`
              }
              onClick={onClose}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  )
}
