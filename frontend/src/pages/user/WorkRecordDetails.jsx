import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../../services/api.js'

export default function WorkRecordDetails() {
  const { id } = useParams()
  const [record, setRecord] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await api.get(`/work-records/${id}`)
        setRecord(res.data.data)
      } catch (err) {
        setError('Unable to load record')
      } finally {
        setLoading(false)
      }
    }

    if (id) load()
  }, [id])

  if (loading) return <div className="min-h-[200px] flex items-center justify-center">Loading...</div>
  if (error) return <div className="min-h-[200px] text-rose-600">{error}</div>
  if (!record) return <div className="min-h-[200px] text-slate-600">No record found</div>

  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Work Record Details</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <div><strong>Record ID:</strong> {record.recordId}</div>
          <div><strong>Employee ID:</strong> {record.employeeId}</div>
          <div><strong>Employee Name:</strong> {record.employeeName}</div>
          <div><strong>Date:</strong> {new Date(record.date).toLocaleDateString()}</div>
          <div><strong>Department:</strong> {record.department}</div>
          <div><strong>Vendor:</strong> {record.vendor}</div>
          <div><strong>Order / Sale Order:</strong> {record.order}</div>
          <div><strong>PGMA:</strong> {record.pgma}</div>
          <div><strong>Item:</strong> {record.item}</div>
        </div>
        <div className="space-y-2">
          <div><strong>Shift:</strong> {record.shift}</div>
          <div><strong>Weld Type:</strong> {record.weldType}</div>
          <div><strong>Thickness:</strong> {record.thickness}</div>
          <div><strong>Fillet Size:</strong> {record.filletSize}</div>
          <div><strong>Weld Length:</strong> {record.weldLength}</div>
          <div><strong>Status:</strong> {record.status}</div>
          <div><strong>Notes:</strong><div className="whitespace-pre-wrap mt-2 text-sm text-slate-700">{record.notes}</div></div>
          <div><strong>Created At:</strong> {new Date(record.createdAt).toLocaleString()}</div>
          <div><strong>Updated At:</strong> {new Date(record.updatedAt).toLocaleString()}</div>
        </div>
      </div>
    </div>
  )
}
