import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import PortalSidebar from '../components/PortalSidebar.jsx'
import PortalTopbar from '../components/PortalTopbar.jsx'
import { Activity, FileText, Search, Bell, User, HelpCircle, Phone, LogOut } from 'lucide-react'
import Footer from '../components/Footer.jsx'

const sidebarItems = [
  { label: 'Dashboard', path: '/user/dashboard', icon: <Activity size={18} /> },
  { label: 'New Work Entry', path: '/user/new-entry', icon: <FileText size={18} /> },
  { label: 'My Records', path: '/user/records', icon: <Search size={18} /> },
  { label: 'Search Records', path: '/user/search', icon: <Search size={18} /> },
  { label: 'Notifications', path: '/user/notifications', icon: <Bell size={18} /> },
  { label: 'Profile', path: '/user/profile', icon: <User size={18} /> },
  { label: 'Help', path: '/user/help', icon: <HelpCircle size={18} /> },
  { label: 'Contact Us', path: '/user/contact', icon: <Phone size={18} /> },
  { label: 'Logout', path: '/user/logout', icon: <LogOut size={18} /> },
]

export default function UserLayout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="lg:flex">
        <PortalSidebar items={sidebarItems} title="User Portal" open={open} onClose={() => setOpen(false)} />
        <div className="flex-1 lg:ml-80">
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-4 shadow-sm lg:px-6">
            <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-slate-700 shadow-sm lg:hidden">
              Menu
            </button>
            <div className="text-sm text-slate-600">BHEL HPVP User Portal</div>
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
