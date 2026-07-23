import { useEffect, useState } from 'react'
import api from '../../services/api.js'
import { Pagination } from '../../components/Pagination.jsx'

export default function Users() {
  const [page, setPage] = useState(1)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  const [searchQuery, setSearchQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [formData, setFormData] = useState({ employeeId: '', name: '', email: '', password: '', department: 'Fabrication', role: 'user' })
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const limit = 10

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get('/users')
      setUsers(res.data.data || [])
    } catch (err) {
      setError('Unable to load users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.employeeId.toLowerCase().includes(searchQuery.toLowerCase())
  )
  const totalPages = Math.ceil(filteredUsers.length / limit) || 1
  const paginatedUsers = filteredUsers.slice((page - 1) * limit, page * limit)

  const handleOpenModal = (user = null) => {
    setSubmitError('')
    setEditingUser(user)
    if (user) {
      setFormData({ employeeId: user.employeeId, name: user.name, email: user.email, password: '', department: user.department, role: user.role })
    } else {
      setFormData({ employeeId: '', name: '', email: '', password: '', department: 'Fabrication', role: 'user' })
    }
    setModalOpen(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    setSubmitting(true)
    try {
      if (editingUser) {
        // Only send password if it was changed
        const updateData = { ...formData }
        if (!updateData.password) delete updateData.password
        await api.put(`/users/${editingUser._id}`, updateData)
      } else {
        await api.post('/auth/register', formData)
      }
      setModalOpen(false)
      load()
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Failed to save user')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Users Management</h2>
          <p className="text-sm text-slate-600">Manage employee accounts and access status.</p>
        </div>
        <button type="button" onClick={() => handleOpenModal()} className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">Add User</button>
      </div>
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <input type="search" placeholder="Search by name or employee ID" value={searchQuery} onChange={(e) => {setSearchQuery(e.target.value); setPage(1);}} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none xl:w-72" />
        <div className="flex flex-wrap gap-3">
          <select className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none">
            <option>Department</option>
          </select>
          <select className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none">
            <option>Role</option>
          </select>
          <select className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none">
            <option>Status</option>
          </select>
        </div>
      </div>
      <div className="overflow-hidden rounded-[1.5rem] border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-6 py-4">Employee ID</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {loading && <tr><td className="p-6" colSpan={6}>Loading...</td></tr>}
            {error && <tr><td className="p-6 text-rose-600" colSpan={6}>{error}</td></tr>}
            {!loading && !error && paginatedUsers.length === 0 && <tr><td className="p-6 text-slate-500" colSpan={6}>No users found</td></tr>}
            {!loading && paginatedUsers.map((user) => (
              <tr key={user._id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{user.employeeId}</td>
                <td className="px-6 py-4">{user.name}</td>
                <td className="px-6 py-4">{user.department}</td>
                <td className="px-6 py-4">{user.role}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${user.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'}`}>{user.status}</span>
                </td>
                <td className="px-6 py-4">
                  <button type="button" onClick={() => handleOpenModal(user)} className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} total={totalPages} onChange={setPage} />
      
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-[1.75rem] bg-white p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-slate-900">{editingUser ? 'Edit User' : 'Add New User'}</h2>
            {submitError && <div className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{submitError}</div>}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Employee ID</label>
                <input required value={formData.employeeId} onChange={e => setFormData({...formData, employeeId: e.target.value})} disabled={!!editingUser} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none disabled:opacity-50" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Name</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Email</label>
                <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Password {editingUser && '(leave blank to keep)'}</label>
                <input type="password" required={!editingUser} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700">Role</label>
                  <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none">
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Department</label>
                  <select value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-sky-500 focus:outline-none">
                    <option>Fabrication</option>
                    <option>Assembly</option>
                    <option>Inspection</option>
                  </select>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Cancel</button>
                <button type="submit" disabled={submitting} className="rounded-full bg-sky-900 px-6 py-2 text-sm font-semibold text-white transition hover:bg-sky-800 disabled:opacity-50">
                  {submitting ? 'Saving...' : 'Save User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
