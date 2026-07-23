import { Link } from 'react-router-dom'

export default function AccessDenied() {
  return (
    <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-10 text-center shadow-lg shadow-slate-200/50">
      <p className="text-sm uppercase tracking-[0.3em] text-sky-700">Access Denied</p>
      <h1 className="mt-6 text-4xl font-semibold text-slate-900">You do not have permission to view this page.</h1>
      <p className="mt-4 text-slate-600">Please return to the homepage or login with the appropriate account.</p>
      <div className="mt-8 flex justify-center">
        <Link to="/login" className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">Go to Login</Link>
      </div>
    </div>
  )
}
