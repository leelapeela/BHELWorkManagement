import { useEffect, useState } from 'react'
import api from '../../services/api.js'

export default function Departments() {
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({ name: '', description: '', active: true })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get('/departments')
      setDepartments(res.data.data || [])
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setDepartments([])
      } else {
        setError('Unable to load departments')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleOpenModal = (dept = null) => {
    if (dept) {
      setEditingId(dept._id)
      setFormData({ name: dept.name, description: dept.description || '', active: dept.active })
    } else {
      setEditingId(null)
      setFormData({ name: '', description: '', active: true })
    }
    setSubmitError('')
    setModalOpen(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')
    try {
      if (editingId) {
        await api.put(`/departments/${editingId}`, formData)
      } else {
        await api.post('/departments', formData)
      }
      setModalOpen(false)
      load()
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Failed to save department.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Departments</h2>
          <p className="text-sm text-slate-600">Manage the department registry and status.</p>
        </div>
        <button type="button" onClick={() => handleOpenModal()} className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">Add Department</button>
      </div>
      
      {loading && <div className="text-sm text-slate-500">Loading...</div>}
      {error && <div className="text-sm text-rose-600">{error}</div>}
      
      {!loading && !error && (
        <div className="overflow-hidden rounded-[1.5rem] border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4">Department Name</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {departments.length === 0 ? (
                <tr><td colSpan="3" className="px-6 py-4 text-center text-slate-500">No departments found</td></tr>
              ) : departments.map((dept) => (
                <tr key={dept._id || dept.name} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{dept.name}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${dept.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                      {dept.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button type="button" onClick={() => handleOpenModal(dept)} className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-[1.75rem] bg-white p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-slate-900">{editingId ? 'Edit Department' : 'Add Department'}</h2>
            {submitError && <div className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{submitError}</div>}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Department Name</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Description</label>
                <input value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
              </div>
              <div className="flex items-center gap-2 mt-4">
                <input type="checkbox" id="activeToggle" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600" />
                <label htmlFor="activeToggle" className="text-sm font-medium text-slate-700">Active</label>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Cancel</button>
                <button type="submit" disabled={submitting} className="rounded-full bg-sky-900 px-6 py-2 text-sm font-semibold text-white transition hover:bg-sky-800 disabled:opacity-50">
                  {submitting ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
