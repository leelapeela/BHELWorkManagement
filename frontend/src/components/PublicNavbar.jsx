import { Link, NavLink } from 'react-router-dom'
import { publicNavLinks } from '../data/mockData.js'
import logo from '../assets/bhel_logo.png'

export default function PublicNavbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-slate-900">
          <img src={logo} alt="BHEL HPVP logo" className="h-10 w-10 object-contain" />
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-800">BHEL HPVP</p>
            <h1 className="text-lg font-semibold">Digital Work Management</h1>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {publicNavLinks.slice(0, 5).map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? 'text-sky-900' : 'text-slate-600 hover:text-slate-900'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            to="/login"
            className="rounded-full bg-sky-900 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-sky-200/50 transition hover:bg-sky-800"
          >
            Login
          </Link>
        </div>
        <button type="button" className="inline-flex items-center rounded-full border border-slate-200 bg-white p-2 text-slate-700 lg:hidden">
          Menu
        </button>
      </div>
    </header>
  )
}
