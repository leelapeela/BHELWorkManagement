import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import logo from '../../assets/bhel_logo.png'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [employeeLogin, setEmployeeLogin] = useState({ id: '', password: '', remember: false })
  const [adminLogin, setAdminLogin] = useState({ id: '', password: '', remember: false })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (id, password) => {
    setError('')
    setLoading(true)

    try {
      const user = await login(id, password)
      const role = (user?.role || user?.data?.role || user?.user?.role || '').toLowerCase()
      if (role === 'admin') {
        navigate('/admin/dashboard')
      } else {
        navigate('/user/dashboard')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleEmployeeSubmit = (e) => {
    e.preventDefault()
    if (!employeeLogin.id || !employeeLogin.password) {
      setError('Employee ID and password are required.')
      return
    }
    handleLogin(employeeLogin.id, employeeLogin.password)
  }

  const handleAdminSubmit = (e) => {
    e.preventDefault()
    if (!adminLogin.id || !adminLogin.password) {
      setError('Admin ID and password are required.')
      return
    }
    handleLogin(adminLogin.id, adminLogin.password)
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative overflow-hidden bg-slate-900 px-8 py-16 text-white md:px-16 lg:px-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.25),_transparent_25%),linear-gradient(180deg,rgba(15,23,42,0.9),rgba(15,23,42,0.95))]" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="space-y-6">
              <img src={logo} alt="BHEL HPVP" className="h-12 w-12 object-contain" />
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.35em] text-sky-300">BHEL HPVP</p>
                <h1 className="text-4xl font-semibold tracking-tight text-white">Heavy Plates & Vessels Plant</h1>
                <p className="max-w-md text-slate-300">Digital Work Management System</p>
              </div>
            </div>
            <p className="text-sm text-slate-400">© 2026 BHEL HPVP. All Rights Reserved.</p>
          </div>
        </div>
        <div className="flex items-center justify-center bg-slate-100 px-6 py-16 md:px-12">
          <div className="w-full max-w-xl space-y-10">
            {error && (
              <div className="rounded-[1.75rem] border border-rose-200 bg-rose-50 p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100">
                    <svg className="h-5 w-5 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-rose-900">Authentication Failed</h3>
                    <p className="mt-1 text-sm text-rose-700">{error}</p>
                  </div>
                </div>
              </div>
            )}
            <div className="rounded-[1.75rem] bg-white p-8 shadow-lg shadow-slate-200/60">
              <h2 className="text-2xl font-semibold text-slate-900">Employee Login</h2>
              <form onSubmit={handleEmployeeSubmit} className="mt-6 space-y-5">
                <div>
                  <label className="text-sm font-medium text-slate-700">Employee ID</label>
                  <input
                    value={employeeLogin.id}
                    onChange={(e) => setEmployeeLogin({ ...employeeLogin, id: e.target.value })}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                    placeholder="Enter Employee ID"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Password</label>
                  <input
                    type="password"
                    value={employeeLogin.password}
                    onChange={(e) => setEmployeeLogin({ ...employeeLogin, password: e.target.value })}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                    placeholder="Enter Password"
                  />
                </div>
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={employeeLogin.remember}
                      onChange={(e) => setEmployeeLogin({ ...employeeLogin, remember: e.target.checked })}
                      className="h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-500"
                    />
                    Remember Me
                  </label>
                  <button type="button" className="font-semibold text-sky-700">Forgot Password?</button>
                </div>
                <button type="submit" className="w-full rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">Login</button>
              </form>
            </div>
            <div className="rounded-[1.75rem] bg-white p-8 shadow-lg shadow-slate-200/60">
              <h2 className="text-2xl font-semibold text-slate-900">Admin Login</h2>
              <form onSubmit={handleAdminSubmit} className="mt-6 space-y-5">
                <div>
                  <label className="text-sm font-medium text-slate-700">Admin ID</label>
                  <input
                    value={adminLogin.id}
                    onChange={(e) => setAdminLogin({ ...adminLogin, id: e.target.value })}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                    placeholder="Enter Admin ID"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Password</label>
                  <input
                    type="password"
                    value={adminLogin.password}
                    onChange={(e) => setAdminLogin({ ...adminLogin, password: e.target.value })}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                    placeholder="Enter Password"
                  />
                </div>
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={adminLogin.remember}
                      onChange={(e) => setAdminLogin({ ...adminLogin, remember: e.target.checked })}
                      className="h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-500"
                    />
                    Remember Me
                  </label>
                  <button type="button" className="font-semibold text-sky-700">Forgot Password?</button>
                </div>
                <button type="submit" className="w-full rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">Login</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
