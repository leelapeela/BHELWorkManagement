import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import PortalSidebar from '../components/PortalSidebar.jsx'
import PortalTopbar from '../components/PortalTopbar.jsx'
import { Grid, Users, FileText, Search, Layers, Briefcase, BarChart3, Bell, User, Settings2, ClipboardCheck, LogOut } from 'lucide-react'
import Footer from '../components/Footer.jsx'

const sidebarItems = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: <Grid size={18} /> },
  { label: 'Users', path: '/admin/users', icon: <Users size={18} /> },
  { label: 'Work Records', path: '/admin/work-records', icon: <FileText size={18} /> },
  { label: 'Search Records', path: '/admin/search-records', icon: <Search size={18} /> },
  { label: 'Departments', path: '/admin/departments', icon: <Layers size={18} /> },
  { label: 'Vendors', path: '/admin/vendors', icon: <Briefcase size={18} /> },
  { label: 'Reports', path: '/admin/reports', icon: <BarChart3 size={18} /> },
  { label: 'Analytics', path: '/admin/analytics', icon: <BarChart3 size={18} /> },
  { label: 'Notifications', path: '/admin/notifications', icon: <Bell size={18} /> },
  { label: 'Profile', path: '/admin/profile', icon: <User size={18} /> },
  { label: 'Settings', path: '/admin/settings', icon: <Settings2 size={18} /> },
  { label: 'Audit Logs', path: '/admin/audit-logs', icon: <ClipboardCheck size={18} /> },
  { label: 'Logout', path: '/admin/logout', icon: <LogOut size={18} /> },
]

export default function AdminLayout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="lg:flex">
        <PortalSidebar items={sidebarItems} title="Admin Portal" open={open} onClose={() => setOpen(false)} />
        <div className="flex-1 lg:ml-80">
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-4 shadow-sm lg:px-6">
            <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-slate-700 shadow-sm lg:hidden">
              Menu
            </button>
            <div className="text-sm text-slate-600">BHEL HPVP Admin Portal</div>
          </div>
          <div className="px-4 py-6 sm:px-6 lg:px-8">
            <PortalTopbar title="Dashboard" />
            <div className="mt-6">
              <Outlet />
            </div>
            <div className="mt-8">
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
