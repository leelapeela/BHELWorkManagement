import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from '../../services/api.js'

export default function AdminDashboard() {
  const [summary, setSummary] = useState({ totalUsers: 0, todayEntries: 0, pending: 0, approved: 0, rejected: 0 })
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const usersRes = await api.get('/users')
        const recordsRes = await api.get('/work-records')
        const users = usersRes.data.data || []
        const records = recordsRes.data.data || []
        const today = new Date().toISOString().slice(0, 10)
        setSummary({
          totalUsers: users.length,
          todayEntries: records.filter(r => r.date && new Date(r.date).toISOString().slice(0,10) === today).length,
          pending: records.filter(r => (r.approvalStatus || 'Pending') === 'Pending').length,
          approved: records.filter(r => r.approvalStatus === 'Approved').length,
          rejected: records.filter(r => r.approvalStatus === 'Rejected').length,
        })
        
        const last7Days = Array.from({length: 7}, (_, i) => {
          const d = new Date()
          d.setDate(d.getDate() - (6 - i))
          return d.toISOString().slice(0, 10)
        })

        setChartData(last7Days.map(date => ({
          date,
          count: records.filter(r => r.date && new Date(r.date).toISOString().slice(0,10) === date).length
        })))
      } catch (err) {
        setError('Unable to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const adminSummaryCards = [
    { title: 'Total Users', value: summary.totalUsers, info: 'Active accounts', color: 'text-indigo-600', path: '/admin/users' },
    { title: "Pending Approval", value: summary.pending, info: 'Requires review', color: 'text-amber-600', path: '/admin/work-records' },
    { title: 'Approved Records', value: summary.approved, info: 'Processed', color: 'text-emerald-600', path: '/admin/work-records' },
    { title: 'Rejected Records', value: summary.rejected, info: 'Not approved', color: 'text-rose-600', path: '/admin/work-records' },
  ]

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {adminSummaryCards.map((card) => (
          <Link key={card.title} to={card.path} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <p className="text-sm font-medium text-slate-500">{card.title}</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{card.value}</p>
            <p className={`mt-3 text-sm font-medium ${card.color}`}>{card.info}</p>
          </Link>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Entries Over Last 7 Days</h2>
          <div className="mt-6 h-64 rounded-[1.5rem] bg-slate-50 p-6">
            {loading ? (
              <div className="flex h-full items-center justify-center text-slate-400">Loading chart...</div>
            ) : chartData.length > 0 ? (
              <div className="flex h-full items-end gap-2">
                {chartData.map((d, i) => {
                  const maxCount = Math.max(...chartData.map(c => c.count), 1)
                  const height = Math.max((d.count / maxCount) * 100, 2)
                  return (
                    <div key={i} className="group relative flex h-full flex-1 flex-col items-center justify-end">
                      <div className="absolute -top-8 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-xs text-white group-hover:block z-10">{d.count} entries</div>
                      <div className="w-full rounded-t-md bg-sky-500 transition-all duration-300" style={{ height: `${height}%` }} />
                      <span className="mt-2 text-xs font-medium text-slate-400">{d.date.slice(5)}</span>
                    </div>
                  )
                })}
              </div>
            ) : (
               <div className="flex h-full items-center justify-center text-slate-400">No data available</div>
            )}
          </div>
        </div>
        <div className="grid gap-6">
          <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Top Departments</h2>
            <div className="mt-6 space-y-4 text-sm text-slate-600">
              <div className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4">
                <span>Fabrication</span>
                <span>40%</span>
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4">
                <span>Assembly</span>
                <span>25%</span>
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4">
                <span>Inspection</span>
                <span>15%</span>
              </div>
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link to="/admin/users" className="flex items-center justify-center rounded-3xl bg-slate-900 px-4 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">Add New User</Link>
              <Link to="/admin/work-records" className="flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">View Work Records</Link>
              <Link to="/admin/search-records" className="flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">Search Records</Link>
              <Link to="/admin/departments" className="flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">Manage Departments</Link>
              <Link to="/admin/vendors" className="flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">Manage Vendors</Link>
              <Link to="/admin/notifications" className="flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">Notifications</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
