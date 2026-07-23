import { useEffect, useState } from 'react'
import api from '../../services/api.js'

export default function Analytics() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/work-records')
        setRecords(res.data.data || [])
      } catch (err) {
        setError('Failed to load data')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  // Process data
  const depts = records.reduce((acc, r) => { acc[r.department] = (acc[r.department] || 0) + 1; return acc }, {})
  const totalDepts = Math.max(...Object.values(depts), 1)

  const vendors = records.reduce((acc, r) => { acc[r.vendor] = (acc[r.vendor] || 0) + 1; return acc }, {})
  const totalVendors = Math.max(...Object.values(vendors), 1)

  const status = records.reduce((acc, r) => { acc[r.status] = (acc[r.status] || 0) + 1; return acc }, { Pending: 0, Approved: 0, Rejected: 0 })
  const totalStatus = records.length || 1

  const shifts = records.reduce((acc, r) => { acc[r.shift] = (acc[r.shift] || 0) + 1; return acc }, {})
  const totalShifts = Math.max(...Object.values(shifts), 1)

  return (
    <div className="space-y-6">
      {loading && <div className="p-4 text-slate-500">Loading analytics...</div>}
      {error && <div className="p-4 text-rose-600">{error}</div>}
      {!loading && !error && (
        <>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Department Comparison</h2>
              <div className="mt-6 space-y-4 h-64 overflow-y-auto">
                {Object.entries(depts).map(([dept, count]) => (
                  <div key={dept}>
                    <div className="flex justify-between text-sm text-slate-600 mb-1">
                      <span>{dept}</span>
                      <span>{count}</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-sky-500 h-2 rounded-full" style={{ width: `${(count / totalDepts) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
                {Object.keys(depts).length === 0 && <div className="text-slate-400">No data</div>}
              </div>
            </div>
            <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Work by Vendor</h2>
              <div className="mt-6 space-y-4 h-64 overflow-y-auto">
                {Object.entries(vendors).map(([vendor, count]) => (
                  <div key={vendor}>
                    <div className="flex justify-between text-sm text-slate-600 mb-1">
                      <span>{vendor}</span>
                      <span>{count}</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${(count / totalVendors) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
                {Object.keys(vendors).length === 0 && <div className="text-slate-400">No data</div>}
              </div>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Approval Statistics</h2>
              <div className="mt-6 flex h-64 items-center justify-center gap-6">
                <div className="flex flex-col items-center">
                  <div className="h-32 w-8 bg-slate-100 rounded-t-md relative flex items-end">
                    <div className="w-full bg-amber-400 rounded-t-md" style={{ height: `${(status.Pending / totalStatus) * 100}%` }}></div>
                  </div>
                  <span className="mt-2 text-xs text-slate-500">Pending</span>
                  <span className="font-semibold">{status.Pending}</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-32 w-8 bg-slate-100 rounded-t-md relative flex items-end">
                    <div className="w-full bg-emerald-500 rounded-t-md" style={{ height: `${(status.Approved / totalStatus) * 100}%` }}></div>
                  </div>
                  <span className="mt-2 text-xs text-slate-500">Approved</span>
                  <span className="font-semibold">{status.Approved}</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-32 w-8 bg-slate-100 rounded-t-md relative flex items-end">
                    <div className="w-full bg-rose-500 rounded-t-md" style={{ height: `${(status.Rejected / totalStatus) * 100}%` }}></div>
                  </div>
                  <span className="mt-2 text-xs text-slate-500">Rejected</span>
                  <span className="font-semibold">{status.Rejected}</span>
                </div>
              </div>
            </div>
            <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Shift Distribution</h2>
              <div className="mt-6 space-y-4 h-64 overflow-y-auto">
                {Object.entries(shifts).map(([shift, count]) => (
                  <div key={shift}>
                    <div className="flex justify-between text-sm text-slate-600 mb-1">
                      <span>Shift {shift}</span>
                      <span>{count}</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${(count / totalShifts) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
                {Object.keys(shifts).length === 0 && <div className="text-slate-400">No data</div>}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
