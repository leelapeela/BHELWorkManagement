import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from '../../services/api.js'

export default function UserDashboard() {
  const [summary, setSummary] = useState({ todays: 0, pending: 0, completed: 0, rejected: 0 })
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        // Fetch user's records to compute simple summary
        const res = await api.get('/work-records')
        const records = res.data.data || []
        const todays = records.filter(r => new Date(r.date).toDateString() === new Date().toDateString()).length
        const pending = records.filter(r => r.status === 'Pending').length
        const completed = records.filter(r => r.status === 'Completed').length
        const rejected = records.filter(r => r.status === 'Rejected').length
        setSummary({ todays, pending, completed, rejected })
        setActivities(records.slice(0, 5).map(r => ({ label: `Work Entry ${r.recordId} ${r.status}`, time: new Date(r.createdAt).toLocaleString() })))
      } catch (err) {
        setError('Unable to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Link to="/user/records" className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-sm font-medium text-slate-500">Today's Entries</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900">{summary.todays}</p>
          <p className={`mt-3 text-sm font-medium text-emerald-600`}>Submitted</p>
        </Link>
        <Link to="/user/records" className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-sm font-medium text-slate-500">Pending Entries</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900">{summary.pending}</p>
          <p className={`mt-3 text-sm font-medium text-amber-600`}>Pending</p>
        </Link>
        <Link to="/user/records" className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-sm font-medium text-slate-500">Completed Entries</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900">{summary.completed}</p>
          <p className={`mt-3 text-sm font-medium text-slate-800`}>Completed</p>
        </Link>
        <Link to="/user/records" className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-sm font-medium text-slate-500">Rejected Entries</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900">{summary.rejected}</p>
          <p className={`mt-3 text-sm font-medium text-red-600`}>Rejected</p>
        </Link>
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Today's Overview</h2>
            <span className="text-sm text-slate-500">{new Date().toLocaleDateString()}</span>
          </div>
          <div className="mt-6 space-y-4 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Shift</span>
              <span>A</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Department</span>
              <span>Fabrication</span>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Link to="/user/new-entry" className="rounded-3xl bg-slate-950 px-4 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">
              New Work Entry
            </Link>
            <Link to="/user/records" className="rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-900 transition hover:border-slate-300">
              View Records
            </Link>
            <Link to="/user/search" className="rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-900 transition hover:border-slate-300">
              Search Records
            </Link>
          </div>
        </div>
        <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Recent Activities</h2>
          <div className="mt-6 space-y-4">
            {loading && <div className="text-sm text-slate-500">Loading...</div>}
            {error && <div className="text-sm text-rose-600">{error}</div>}
            {!loading && !error && activities.length === 0 && <div className="text-sm text-slate-500">No recent activity</div>}
            {!loading && activities.map((activity) => (
              <div key={activity.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3 text-sm text-slate-600">
                  <span>{activity.label}</span>
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
