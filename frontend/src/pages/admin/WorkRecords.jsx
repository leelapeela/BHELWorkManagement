import { useEffect, useState } from 'react'
import api from '../../services/api.js'
import { Pagination } from '../../components/Pagination.jsx'

const approvalColor = (s) => {
  if (s === 'Approved') return 'bg-emerald-100 text-emerald-700'
  if (s === 'Rejected') return 'bg-rose-100 text-rose-700'
  return 'bg-amber-100 text-amber-700'
}

export default function WorkRecords() {
  const [page, setPage] = useState(1)
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [filters, setFilters] = useState({ department: '', vendor: '', approvalStatus: '', employeeId: '', from: '', to: '' })
  
  const [viewRecord, setViewRecord] = useState(null)
  const [approvalLoading, setApprovalLoading] = useState(false)
  const limit = 10

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const params = {}
      if (filters.department) params.department = filters.department
      if (filters.vendor) params.vendor = filters.vendor
      if (filters.approvalStatus) params.approvalStatus = filters.approvalStatus
      if (filters.employeeId) params.employeeId = filters.employeeId
      if (filters.from) params.from = filters.from
      if (filters.to) params.to = filters.to
      
      const res = await api.get('/work-records', { params })
      setRecords(res.data.data || [])
    } catch (err) {
      setError('Unable to load work records')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [filters])
  
  const totalPages = Math.ceil(records.length / limit) || 1
  const paginatedRecords = records.slice((page - 1) * limit, page * limit)

  const handleApproval = async (id, action) => {
    setApprovalLoading(true)
    try {
      const res = await api.put(`/work-records/${id}/${action}`)
      // Update viewRecord in-place so modal refreshes
      setViewRecord(res.data.data)
      // Refresh table
      load()
    } catch (err) {
      alert(err.response?.data?.message || `Failed to ${action} record`)
    } finally {
      setApprovalLoading(false)
    }
  }

  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Work Records</h2>
          <p className="text-sm text-slate-600">Review submitted work entries and track approval status.</p>
        </div>
        <button type="button" onClick={() => setFiltersOpen(!filtersOpen)} className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">
          {filtersOpen ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>
      
      {filtersOpen && (
        <div className="grid gap-4 rounded-2xl bg-slate-50 p-6 sm:grid-cols-2 lg:grid-cols-3">
          <input type="text" placeholder="Employee ID" value={filters.employeeId} onChange={e => setFilters({...filters, employeeId: e.target.value})} className="rounded-xl border border-slate-200 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
          <input type="text" placeholder="Department" value={filters.department} onChange={e => setFilters({...filters, department: e.target.value})} className="rounded-xl border border-slate-200 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
          <input type="text" placeholder="Vendor" value={filters.vendor} onChange={e => setFilters({...filters, vendor: e.target.value})} className="rounded-xl border border-slate-200 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
          <select value={filters.approvalStatus} onChange={e => setFilters({...filters, approvalStatus: e.target.value})} className="rounded-xl border border-slate-200 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none">
            <option value="">All Approval Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <input type="date" value={filters.from} onChange={e => setFilters({...filters, from: e.target.value})} className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-500 focus:border-sky-500 focus:outline-none" />
          <input type="date" value={filters.to} onChange={e => setFilters({...filters, to: e.target.value})} className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-500 focus:border-sky-500 focus:outline-none" />
        </div>
      )}
      
      <div className="overflow-hidden rounded-[1.5rem] border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-6 py-4">Entry</th>
              <th className="px-6 py-4">Employee</th>
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4">Vendor</th>
              <th className="px-6 py-4">Work Status</th>
              <th className="px-6 py-4">Approval</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {loading && <tr><td className="p-6" colSpan={7}>Loading...</td></tr>}
            {error && <tr><td className="p-6 text-rose-600" colSpan={7}>{error}</td></tr>}
            {!loading && records.length === 0 && <tr><td className="p-6 text-slate-500" colSpan={7}>No records found</td></tr>}
            {!loading && paginatedRecords.map((record) => (
              <tr key={record._id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{record.recordId}</td>
                <td className="px-6 py-4">{record.employeeName}</td>
                <td className="px-6 py-4">{record.department}</td>
                <td className="px-6 py-4">{record.vendor}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{record.status}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${approvalColor(record.approvalStatus || 'Pending')}`}>{record.approvalStatus || 'Pending'}</span>
                </td>
                <td className="px-6 py-4">
                  <button type="button" onClick={() => setViewRecord(record)} className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} total={totalPages} onChange={setPage} />
      
      {viewRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-[1.75rem] bg-white p-8 shadow-xl mt-16 mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-900">Work Record Details</h2>
              <div className="flex gap-3">
                {(!viewRecord.approvalStatus || viewRecord.approvalStatus === 'Pending') && (
                  <>
                    <button disabled={approvalLoading} onClick={() => handleApproval(viewRecord._id, 'approve')} className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50">
                      {approvalLoading ? '...' : 'Approve'}
                    </button>
                    <button disabled={approvalLoading} onClick={() => handleApproval(viewRecord._id, 'reject')} className="rounded-full bg-rose-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50">
                      {approvalLoading ? '...' : 'Reject'}
                    </button>
                  </>
                )}
                {viewRecord.approvalStatus === 'Approved' && (
                  <span className="inline-flex items-center rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold text-emerald-700">✓ APPROVED</span>
                )}
                {viewRecord.approvalStatus === 'Rejected' && (
                  <span className="inline-flex items-center rounded-full bg-rose-100 px-5 py-2 text-sm font-semibold text-rose-700">✗ REJECTED</span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
              <div><p className="text-slate-500">Record ID</p><p className="font-medium text-slate-900">{viewRecord.recordId}</p></div>
              <div><p className="text-slate-500">Work Status</p><p className="font-medium text-slate-900">{viewRecord.status}</p></div>
              <div><p className="text-slate-500">Approval Status</p>
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${approvalColor(viewRecord.approvalStatus || 'Pending')}`}>{viewRecord.approvalStatus || 'Pending'}</span>
              </div>
              <div><p className="text-slate-500">Employee ID</p><p className="font-medium text-slate-900">{viewRecord.employeeId}</p></div>
              <div><p className="text-slate-500">Employee Name</p><p className="font-medium text-slate-900">{viewRecord.employeeName}</p></div>
              <div><p className="text-slate-500">Date</p><p className="font-medium text-slate-900">{viewRecord.date ? new Date(viewRecord.date).toLocaleDateString() : 'N/A'}</p></div>
              <div><p className="text-slate-500">Department</p><p className="font-medium text-slate-900">{viewRecord.department}</p></div>
              <div><p className="text-slate-500">Vendor</p><p className="font-medium text-slate-900">{viewRecord.vendor}</p></div>
              <div><p className="text-slate-500">Sales Order</p><p className="font-medium text-slate-900">{viewRecord.order || '-'}</p></div>
              <div><p className="text-slate-500">PGMA</p><p className="font-medium text-slate-900">{viewRecord.pgma || '-'}</p></div>
              <div><p className="text-slate-500">Item</p><p className="font-medium text-slate-900">{viewRecord.item || '-'}</p></div>
              <div><p className="text-slate-500">Shift</p><p className="font-medium text-slate-900">{viewRecord.shift || '-'}</p></div>
              <div><p className="text-slate-500">Weld Type</p><p className="font-medium text-slate-900">{viewRecord.weldType || '-'}</p></div>
              <div><p className="text-slate-500">Thickness</p><p className="font-medium text-slate-900">{viewRecord.thickness || '-'}</p></div>
              <div><p className="text-slate-500">Fillet Size</p><p className="font-medium text-slate-900">{viewRecord.filletSize || '-'}</p></div>
              <div><p className="text-slate-500">Weld Length</p><p className="font-medium text-slate-900">{viewRecord.weldLength || '-'}</p></div>
              <div><p className="text-slate-500">Created At</p><p className="font-medium text-slate-900">{viewRecord.createdAt ? new Date(viewRecord.createdAt).toLocaleString() : '-'}</p></div>
              <div><p className="text-slate-500">Updated At</p><p className="font-medium text-slate-900">{viewRecord.updatedAt ? new Date(viewRecord.updatedAt).toLocaleString() : '-'}</p></div>
              <div className="col-span-2"><p className="text-slate-500">Remarks / Notes</p><p className="font-medium text-slate-900">{viewRecord.notes || 'None'}</p></div>
            </div>
            <div className="mt-8 flex justify-end">
              <button type="button" onClick={() => setViewRecord(null)} className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
