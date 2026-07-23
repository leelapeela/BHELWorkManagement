import { useEffect, useState } from 'react'
import api from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'

export default function Profile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(user)
  const [loading, setLoading] = useState(!user)
  const [error, setError] = useState(null)
  
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [pwStatus, setPwStatus] = useState({ loading: false, error: '', success: '' })

  useEffect(() => {
    const load = async () => {
      if (user) return
      setLoading(true)
      try {
        const res = await api.get('/auth/me')
        setProfile(res.data.data)
      } catch (err) {
        setError('Unable to load profile')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [user])

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    setPwStatus({ loading: true, error: '', success: '' })
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPwStatus({ loading: false, error: 'New passwords do not match', success: '' })
      return
    }

    try {
      await api.put('/auth/change-password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      })
      setPwStatus({ loading: false, error: '', success: 'Password successfully changed' })
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      setPwStatus({ loading: false, error: err.response?.data?.message || 'Failed to change password', success: '' })
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-[1.75rem] bg-white p-8 shadow-sm">
        {loading && <div className="text-sm text-slate-500">Loading...</div>}
        {error && <div className="text-sm text-rose-600">{error}</div>}
        {!loading && profile && (
          <>
            <div className="flex items-center gap-6">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 text-4xl font-semibold text-slate-700">{(profile.name || 'U').substring(0,2).toUpperCase()}</div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">{profile.name}</h2>
                <p className="text-sm text-slate-600">{profile.department || ''}</p>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-600">Employee ID</p>
                <p className="mt-2 font-medium text-slate-900">{profile.employeeId}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-600">Designation</p>
                <p className="mt-2 font-medium text-slate-900">{profile.designation || ''}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-600">Phone</p>
                <p className="mt-2 font-medium text-slate-900">{profile.phone || ''}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-600">Email</p>
                <p className="mt-2 font-medium text-slate-900">{profile.email}</p>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="rounded-[1.75rem] bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Security</h2>
        <p className="mt-3 text-sm text-slate-600">Update your account password.</p>
        
        {pwStatus.error && <div className="mt-4 rounded-xl bg-rose-50 p-4 text-sm text-rose-600">{pwStatus.error}</div>}
        {pwStatus.success && <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-600">{pwStatus.success}</div>}
        
        <form onSubmit={handlePasswordChange} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700">Current Password</label>
            <input required type="password" value={passwordForm.currentPassword} onChange={e => setPasswordForm({...passwordForm, currentPassword: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">New Password</label>
            <input required type="password" value={passwordForm.newPassword} onChange={e => setPasswordForm({...passwordForm, newPassword: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Confirm New Password</label>
            <input required type="password" value={passwordForm.confirmPassword} onChange={e => setPasswordForm({...passwordForm, confirmPassword: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
          </div>
          <button type="submit" disabled={pwStatus.loading} className="mt-4 w-full rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 disabled:opacity-50">
            {pwStatus.loading ? 'Updating...' : 'Change Password'}
          </button>
        </form>
      </div>
    </div>
  )
}
