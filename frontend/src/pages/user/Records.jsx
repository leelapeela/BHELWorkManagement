import { useEffect, useState } from 'react'
import { StatusBadge } from '../../components/StatusBadge.jsx'
import { Pagination } from '../../components/Pagination.jsx'
import api from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function Records() {
  const { user } = useAuth()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [selectedRecord, setSelectedRecord] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await api.get('/work-records', { params: { employeeId: user?.employeeId } })
        setRecords(res.data.data || [])
      } catch (err) {
        setError('Unable to load records')
      } finally {
        setLoading(false)
      }
    }

    if (user) load()
  }, [user])

  if (selectedRecord) {
    return (
      <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Work Report Details</h2>
          <button onClick={() => setSelectedRecord(null)} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200">
            Back to Records
          </button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4 rounded-2xl bg-slate-50 p-6">
            <h3 className="font-medium text-slate-900">General Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-slate-500">Record ID</div><div className="font-medium text-slate-900">{selectedRecord.recordId}</div>
              <div className="text-slate-500">Employee</div><div className="font-medium text-slate-900">{selectedRecord.employeeName} ({selectedRecord.employeeId})</div>
              <div className="text-slate-500">Date</div><div className="font-medium text-slate-900">{new Date(selectedRecord.date).toLocaleDateString()}</div>
              <div className="text-slate-500">Shift</div><div className="font-medium text-slate-900">{selectedRecord.shift || '-'}</div>
              <div className="text-slate-500">Status</div><div><StatusBadge status={selectedRecord.status} /></div>
              <div className="text-slate-500">Approval Status</div>
              <div>
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  (selectedRecord.approvalStatus || 'Pending') === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                  (selectedRecord.approvalStatus || 'Pending') === 'Rejected' ? 'bg-rose-100 text-rose-700' :
                  'bg-amber-100 text-amber-700'
                }`}>{selectedRecord.approvalStatus || 'Pending'}</span>
              </div>
              <div className="text-slate-500">Created At</div><div className="font-medium text-slate-900">{selectedRecord.createdAt ? new Date(selectedRecord.createdAt).toLocaleString() : '-'}</div>
            </div>
          </div>
          <div className="space-y-4 rounded-2xl bg-slate-50 p-6">
            <h3 className="font-medium text-slate-900">Work Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-slate-500">Department</div><div className="font-medium text-slate-900">{selectedRecord.department}</div>
              <div className="text-slate-500">Vendor</div><div className="font-medium text-slate-900">{selectedRecord.vendor}</div>
              <div className="text-slate-500">Order No</div><div className="font-medium text-slate-900">{selectedRecord.order || '-'}</div>
              <div className="text-slate-500">PGMA No</div><div className="font-medium text-slate-900">{selectedRecord.pgma || '-'}</div>
              <div className="text-slate-500">Item No</div><div className="font-medium text-slate-900">{selectedRecord.item || '-'}</div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-6">
          <h3 className="font-medium text-slate-900 mb-4">Technical Details</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-slate-500">Weld Type</div><div className="font-medium text-slate-900">{selectedRecord.weldType || selectedRecord.notes || '-'}</div>
            <div className="text-slate-500">Thickness</div><div className="font-medium text-slate-900">{selectedRecord.thickness || '-'}</div>
            <div className="text-slate-500">Fillet Size</div><div className="font-medium text-slate-900">{selectedRecord.filletSize || '-'}</div>
            <div className="text-slate-500">Weld Length</div><div className="font-medium text-slate-900">{selectedRecord.weldLength || '-'}</div>
          </div>
          {selectedRecord.notes && (
            <div className="mt-6 border-t border-slate-200 pt-4">
              <h4 className="text-sm font-medium text-slate-700">Remarks / Notes</h4>
              <p className="mt-2 text-sm text-slate-600">{selectedRecord.notes}</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">My Records</h2>
          <p className="text-sm text-slate-600">Search and manage your work entries.</p>
        </div>
      </div>
      <div className="overflow-hidden rounded-[1.5rem] border border-slate-200">
        {loading && <div className="p-6 text-sm text-slate-500">Loading...</div>}
        {error && <div className="p-6 text-sm text-rose-600">{error}</div>}
        {!loading && !error && records.length === 0 && <div className="p-6 text-sm text-slate-500">No records found</div>}
        {!loading && !error && records.length > 0 && (
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Order / PGMA</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Vendor</th>
                <th className="px-6 py-4">Work Status</th>
                <th className="px-6 py-4">Approval</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {records.slice((page - 1) * 10, page * 10).map((record) => (
                <tr key={record._id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{new Date(record.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4">{record.order}</td>
                  <td className="px-6 py-4">{record.department}</td>
                  <td className="px-6 py-4">{record.vendor}</td>
                  <td className="px-6 py-4"><StatusBadge status={record.status} /></td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      (record.approvalStatus || 'Pending') === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                      (record.approvalStatus || 'Pending') === 'Rejected' ? 'bg-rose-100 text-rose-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>{record.approvalStatus || 'Pending'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => setSelectedRecord(record)} type="button" className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Pagination page={page} total={Math.max(1, Math.ceil(records.length / 10))} onChange={setPage} />
    </div>
  )
}
