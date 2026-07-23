import { useState } from 'react'
import api from '../../services/api.js'

function getDateRange(type) {
  const now = new Date()
  let from, to

  if (type === 'Daily') {
    from = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0)
    to = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59)
  } else if (type === 'Weekly') {
    const dayOfWeek = now.getDay() // 0=Sun, 1=Mon...
    const diffToMonday = (dayOfWeek === 0 ? -6 : 1 - dayOfWeek)
    from = new Date(now)
    from.setDate(now.getDate() + diffToMonday)
    from.setHours(0, 0, 0, 0)
    to = new Date(from)
    to.setDate(from.getDate() + 6)
    to.setHours(23, 59, 59, 999)
  } else if (type === 'Monthly') {
    from = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0)
    to = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)
  }

  return { from, to }
}

function toCSV(records) {
  if (!records.length) return ''
  const headers = ['Record ID', 'Employee ID', 'Employee Name', 'Department', 'Vendor', 'Date', 'Work Status', 'Approval Status', 'Sales Order', 'Shift']
  const rows = records.map(r => [
    r.recordId,
    r.employeeId,
    `"${r.employeeName || ''}"`,
    `"${r.department || ''}"`,
    `"${r.vendor || ''}"`,
    r.date ? new Date(r.date).toLocaleDateString() : '',
    r.status || '',
    r.approvalStatus || 'Pending',
    r.order || '',
    r.shift || '',
  ])
  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
}

export default function Reports() {
  const [exporting, setExporting] = useState(null)
  const [error, setError] = useState('')
  const [lastExport, setLastExport] = useState({})

  const handleExport = async (type) => {
    setExporting(type)
    setError('')
    try {
      const { from, to } = getDateRange(type)
      const res = await api.get('/work-records', {
        params: {
          from: from.toISOString(),
          to: to.toISOString(),
        }
      })
      const records = res.data.data || []
      
      if (records.length === 0) {
        setError(`No records found for ${type} report (${from.toLocaleDateString()} – ${to.toLocaleDateString()}).`)
        return
      }

      const csvContent = toCSV(records)
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.setAttribute('href', url)
      link.setAttribute('download', `bhel_${type.toLowerCase()}_report_${new Date().toISOString().slice(0,10)}.csv`)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      
      setLastExport({ ...lastExport, [type]: `${records.length} records exported (${from.toLocaleDateString()} – ${to.toLocaleDateString()})` })
    } catch (err) {
      setError(`Failed to generate ${type} report: ${err.response?.data?.message || err.message}`)
    } finally {
      setExporting(null)
    }
  }

  return (
    <div className="space-y-8 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Reports</h2>
        <p className="text-sm text-slate-600">Generate date-filtered CSV exports of work records.</p>
        {error && <p className="mt-4 text-sm text-rose-600">{error}</p>}
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {['Daily', 'Weekly', 'Monthly'].map((item) => {
          const { from, to } = getDateRange(item)
          return (
            <div key={item} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-900">{item} Report</h3>
              <p className="mt-2 text-xs text-slate-500">
                {from.toLocaleDateString()} – {to.toLocaleDateString()}
              </p>
              {lastExport[item] && (
                <p className="mt-2 text-xs text-emerald-600">✓ {lastExport[item]}</p>
              )}
              <button
                type="button"
                onClick={() => handleExport(item)}
                disabled={!!exporting}
                className="mt-4 rounded-full bg-sky-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 disabled:opacity-50"
              >
                {exporting === item ? 'Exporting...' : 'Export CSV'}
              </button>
            </div>
          )
        })}
      </div>
      <div className="rounded-2xl bg-amber-50 p-4 border border-amber-100">
        <p className="text-sm text-amber-700 font-medium">
          Note: Email delivery of reports is not implemented. Automated email requires backend SMTP configuration.
        </p>
      </div>
    </div>
  )
}
