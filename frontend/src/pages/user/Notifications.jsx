import { useEffect, useState } from 'react'
import api from '../../services/api.js'

export default function Notifications() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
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

    load()
  }, [])

  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Notifications</h2>
          <p className="text-sm text-slate-600">Latest approval, rejection and system messages.</p>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100">All</button>
          <button type="button" className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100">Unread</button>
          <button type="button" className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100">Important</button>
        </div>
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
                <p className="mt-2 text-sm text-slate-600">{note.type}</p>
              </div>
              <span className="text-xs text-slate-500">{new Date(note.createdAt).toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
