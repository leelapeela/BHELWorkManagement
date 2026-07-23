import { useState } from 'react'
import { ConfirmationModal } from '../../components/ConfirmationModal.jsx'
import { useNavigate } from 'react-router-dom'

import { useAuth } from '../../context/AuthContext.jsx'

export default function Logout() {
  const { logout } = useAuth()
  const [open, setOpen] = useState(true)
  const navigate = useNavigate()

  const handleConfirm = () => {
    setOpen(false)
    logout()
    navigate('/login')
  }

  return (
    <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-10 shadow-lg shadow-slate-200/50 text-center">
      <ConfirmationModal
        open={open}
        title="Confirm Logout"
        message="Are you sure you want to log out of the portal?"
        confirmLabel="Logout"
        onConfirm={handleConfirm}
        onCancel={() => setOpen(false)}
      />
      {!open && (
        <div className="space-y-6">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-sky-100 text-3xl text-sky-900">✓</div>
          <h2 className="text-2xl font-semibold text-slate-900">Logged Out Successfully</h2>
          <p className="text-slate-600">You have been logged out of the system.</p>
          <button type="button" onClick={() => navigate('/login')} className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">Login Again</button>
        </div>
      )}
    </div>
  )
}
