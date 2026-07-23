import { Link } from 'react-router-dom'
export default function Footer(){
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 text-sm text-slate-600 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>© 2026 BHEL HPVP. All rights reserved.</div>
          <div className="flex gap-4">
            <Link to="/about" className="text-slate-600 hover:text-slate-900">About</Link>
            <Link to="/contact" className="text-slate-600 hover:text-slate-900">Contact</Link>
            <Link to="/login" className="text-slate-600 hover:text-slate-900">Login</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
