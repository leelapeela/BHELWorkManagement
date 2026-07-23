import { useEffect, useState } from 'react'
import api from '../../services/api.js'

export default function Notifications() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  const [modalOpen, setModalOpen] = useState(false)
  const [formData, setFormData] = useState({ title: '', message: '', type: 'Message', userRole: 'all' })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get('/notifications')
      setNotes(res.data.data || [])
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setNotes([])
      } else {
        setError('Unable to load notifications')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')
    try {
      await api.post('/notifications', formData)
      setModalOpen(false)
      load()
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Failed to create notification. Backend API might not be configured.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Notifications</h2>
          <p className="text-sm text-slate-600">Recent admin alerts and system messages.</p>
        </div>
        <button type="button" onClick={() => { setFormData({title: '', message: '', type: 'Message', userRole: 'all'}); setModalOpen(true); }} className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">New Notification</button>
      </div>
      <div className="space-y-4">
        {loading && <div className="text-sm text-slate-500">Loading...</div>}
        {error && <div className="text-sm text-rose-600">{error}</div>}
        {!loading && notes.length === 0 && <div className="text-sm text-slate-500">No notifications</div>}
        {!loading && notes.map((note) => (
          <div key={note._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">{note.title}</p>
                {note.message && <p className="mt-1 text-sm text-slate-600">{note.message}</p>}
                <div className="mt-2 flex gap-2">
                  <span className="inline-block rounded-full bg-slate-200 px-2 py-0.5 text-xs text-slate-700">{note.type}</span>
                  <span className="inline-block rounded-full bg-sky-100 px-2 py-0.5 text-xs text-sky-700">To: {note.userRole}</span>
                </div>
              </div>
              <span className="text-xs text-slate-500">{new Date(note.createdAt).toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
      
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-[1.75rem] bg-white p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-slate-900">Create Notification</h2>
            {submitError && <div className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{submitError}</div>}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Title</label>
                <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Message (Optional)</label>
                <textarea value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" rows="2"></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700">Type</label>
                  <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none">
                    <option>Message</option>
                    <option>Alert</option>
                    <option>Reminder</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Target Audience</label>
                  <select value={formData.userRole} onChange={e => setFormData({...formData, userRole: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none">
                    <option value="all">All Users</option>
                    <option value="user">Users Only</option>
                    <option value="admin">Admins Only</option>
                  </select>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Cancel</button>
                <button type="submit" disabled={submitting} className="rounded-full bg-sky-900 px-6 py-2 text-sm font-semibold text-white transition hover:bg-sky-800 disabled:opacity-50">
                  {submitting ? 'Sending...' : 'Send'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
