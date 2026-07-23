import { useState } from 'react'
import { departmentsList, vendorsList } from '../../data/mockData.js'
import { Pagination } from '../../components/Pagination.jsx'
import { useEffect } from 'react'
import api from '../../services/api.js'

export default function SearchRecords() {
  const [filters, setFilters] = useState({ department: 'All', vendor: 'All', status: 'All', employeeId: '', from: '', to: '' })
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const limit = 10

  const doSearch = async () => {
    setLoading(true)
    setError(null)
    try {
      const params = {}
      if (filters.department && filters.department !== 'All') params.department = filters.department
      if (filters.vendor && filters.vendor !== 'All') params.vendor = filters.vendor
      if (filters.status && filters.status !== 'All') params.status = filters.status
      if (filters.employeeId) params.employeeId = filters.employeeId
      if (filters.from) params.from = filters.from
      if (filters.to) params.to = filters.to
      const res = await api.get('/work-records', { params })
      setResults(res.data.data || [])
    } catch (err) {
      setError('Unable to search records')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { doSearch() }, [])

  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Search Records</h2>
        <p className="text-sm text-slate-600">Advanced search filters for work entries.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <label className="space-y-2 text-sm text-slate-700">
          From Date
          <input type="date" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" />
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          To Date
          <input type="date" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" />
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Department
          <select className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none">
            <option>All</option>
            {departmentsList.map((dept) => <option key={dept}>{dept}</option>)}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Vendor
          <select className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none">
            <option>All</option>
            {vendorsList.map((vendor) => <option key={vendor}>{vendor}</option>)}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Status
          <select className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none">
            <option>All</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
        </label>
        <div className="flex items-end">
          <button type="button" className="w-full rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">Search</button>
        </div>
      </div>
      <div className="overflow-hidden rounded-[1.5rem] border border-slate-200">
        {loading && <div className="p-6 text-sm text-slate-500">Loading...</div>}
        {error && <div className="p-6 text-sm text-rose-600">{error}</div>}
        {!loading && !error && results.length === 0 && <div className="p-6 text-sm text-slate-500">No records found</div>}
        {!loading && !error && results.length > 0 && (
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4">Entry</th>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Vendor</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {results.map((record) => (
                <tr key={record._id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{record.recordId}</td>
                  <td className="px-6 py-4">{record.employeeName}</td>
                  <td className="px-6 py-4">{record.department}</td>
                  <td className="px-6 py-4">{record.vendor}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${record.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : record.status === 'Rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>{record.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Pagination page={page} total={Math.ceil(results.length / limit) || 1} onChange={setPage} />
    </div>
  )
}
