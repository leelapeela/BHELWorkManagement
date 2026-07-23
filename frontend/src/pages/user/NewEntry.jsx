import { useState, useEffect } from 'react'
import api from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'

export default function NewEntry() {
  const { user } = useAuth()

  const [departments, setDepartments] = useState([])
  const [vendors, setVendors] = useState([])
  const [dropdownsLoading, setDropdownsLoading] = useState(true)
  const [dropdownError, setDropdownError] = useState(null)

  const [formData, setFormData] = useState({
    workDate: '',
    shift: 'A',
    department: '',
    vendor: '',
    saleOrder: '',
    pgma: '',
    itemNumber: '',
    description: '',
    weldType: 'ARC',
    thickness: '',
    filletSize: '',
    weldLength: '',
    remarks: '',
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)

  // Fetch active departments and vendors from MongoDB
  useEffect(() => {
    const loadDropdowns = async () => {
      setDropdownsLoading(true)
      setDropdownError(null)
      try {
        const [deptsRes, vendorsRes] = await Promise.all([
          api.get('/departments'),
          api.get('/vendors'),
        ])
        const activeDepts = (deptsRes.data.data || []).filter(d => d.active)
        const activeVendors = (vendorsRes.data.data || []).filter(v => v.active)
        setDepartments(activeDepts)
        setVendors(activeVendors)
        // Set defaults to first available option
        setFormData(prev => ({
          ...prev,
          department: activeDepts.length > 0 ? activeDepts[0].name : '',
          vendor: activeVendors.length > 0 ? activeVendors[0].name : '',
        }))
      } catch (err) {
        setDropdownError('Failed to load departments/vendors. Please refresh.')
      } finally {
        setDropdownsLoading(false)
      }
    }
    loadDropdowns()
  }, [])

  const handleChange = (field) => (e) => setFormData({ ...formData, [field]: e.target.value })

  const handleSubmit = async () => {
    setError(null)
    setMessage(null)

    if (!formData.workDate || !formData.department || !formData.vendor) {
      setError('Work Date, Department and Vendor are required.')
      return
    }

    setLoading(true)
    try {
      const payload = {
        recordId: `WR-${Date.now()}`,
        employeeId: user?.employeeId || '',
        employeeName: user?.name || '',
        date: formData.workDate,
        department: formData.department,
        vendor: formData.vendor,
        order: formData.saleOrder,
        item: formData.itemNumber,
        status: 'Submitted',
        notes: [formData.description, formData.remarks].filter(Boolean).join('\n\n'),
        shift: formData.shift,
        pgma: formData.pgma,
        weldType: formData.weldType,
        thickness: formData.thickness,
        filletSize: formData.filletSize,
        weldLength: formData.weldLength,
      }

      const res = await api.post('/work-records', payload)
      if (res && res.data && res.data.success) {
        setMessage('Work record submitted successfully.')
        setFormData({
          workDate: '',
          shift: 'A',
          department: departments.length > 0 ? departments[0].name : '',
          vendor: vendors.length > 0 ? vendors[0].name : '',
          saleOrder: '',
          pgma: '',
          itemNumber: '',
          description: '',
          weldType: 'ARC',
          thickness: '',
          filletSize: '',
          weldLength: '',
          remarks: '',
        })
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message)
      } else if (err.request) {
        setError('Network error. Please try again.')
      } else {
        setError('Unable to submit record.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">New Work Entry</h2>
          <p className="text-sm text-slate-600">Submit a new record for review and approval.</p>
        </div>
        <span className="rounded-full bg-sky-50 px-4 py-2 text-sm font-medium text-sky-800">Draft mode</span>
      </div>

      {dropdownError && (
        <div className="rounded-xl bg-rose-50 p-4 text-sm text-rose-600">{dropdownError}</div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-700">
          Work Date
          <input type="date" value={formData.workDate} onChange={handleChange('workDate')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" />
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Shift
          <select value={formData.shift} onChange={handleChange('shift')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none">
            <option>A</option>
            <option>B</option>
            <option>C</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Department
          <select value={formData.department} onChange={handleChange('department')} disabled={dropdownsLoading} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none disabled:opacity-60">
            {dropdownsLoading ? (
              <option>Loading departments...</option>
            ) : departments.length === 0 ? (
              <option value="">No active departments</option>
            ) : (
              departments.map((dept) => (
                <option key={dept._id} value={dept.name}>{dept.name}</option>
              ))
            )}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Vendor
          <select value={formData.vendor} onChange={handleChange('vendor')} disabled={dropdownsLoading} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none disabled:opacity-60">
            {dropdownsLoading ? (
              <option>Loading vendors...</option>
            ) : vendors.length === 0 ? (
              <option value="">No active vendors</option>
            ) : (
              vendors.map((vendor) => (
                <option key={vendor._id} value={vendor.name}>{vendor.name}</option>
              ))
            )}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Sale Order Number
          <input value={formData.saleOrder} onChange={handleChange('saleOrder')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" placeholder="SO12345" />
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          PGMA Number
          <input value={formData.pgma} onChange={handleChange('pgma')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" placeholder="PGMA6789" />
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Item Number
          <input value={formData.itemNumber} onChange={handleChange('itemNumber')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" placeholder="ITEM-001" />
        </label>
        <label className="space-y-2 text-sm text-slate-700 lg:col-span-2">
          Work Description
          <textarea value={formData.description} onChange={handleChange('description')} rows="4" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" placeholder="Enter work description" />
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Weld Type
          <select value={formData.weldType} onChange={handleChange('weldType')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none">
            <option>ARC</option>
            <option>MIG</option>
            <option>TIG</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Thickness
          <input value={formData.thickness} onChange={handleChange('thickness')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" placeholder="mm" />
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Fillet Size
          <input value={formData.filletSize} onChange={handleChange('filletSize')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" placeholder="mm" />
        </label>
        <label className="space-y-2 text-sm text-slate-700">
          Weld Length
          <input value={formData.weldLength} onChange={handleChange('weldLength')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" placeholder="mm" />
        </label>
        <label className="space-y-2 text-sm text-slate-700 lg:col-span-2">
          Remarks
          <textarea value={formData.remarks} onChange={handleChange('remarks')} rows="4" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" placeholder="Additional notes" />
        </label>
      </div>
      {message && <div className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">{message}</div>}
      {error && <div className="rounded-xl bg-rose-50 p-4 text-sm text-rose-600">{error}</div>}

      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">Save Draft</button>
        <button disabled={loading || dropdownsLoading} onClick={handleSubmit} type="button" className={`rounded-full px-6 py-3 text-sm font-semibold text-white transition ${(loading || dropdownsLoading) ? 'bg-slate-400' : 'bg-sky-900 hover:bg-sky-800'}`}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </div>
  )
}
