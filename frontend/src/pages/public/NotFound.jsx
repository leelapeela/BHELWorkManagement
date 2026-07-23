import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-10 text-center shadow-lg shadow-slate-200/50">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-700">404 Not Found</p>
      <h1 className="mt-6 text-4xl font-semibold text-slate-900">Page not found.</h1>
      <p className="mt-4 text-slate-600">The page you are looking for does not exist or has been moved.</p>
      <div className="mt-8 flex justify-center">
        <Link to="/" className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">Return Home</Link>
      </div>
    </div>
  )
}
