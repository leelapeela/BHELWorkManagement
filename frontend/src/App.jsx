import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout.jsx'
import UserLayout from './layouts/UserLayout.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'
import Home from './pages/public/Home.jsx'
import About from './pages/public/About.jsx'
import Departments from './pages/public/Departments.jsx'
import Features from './pages/public/Features.jsx'
import Contact from './pages/public/Contact.jsx'
import Login from './pages/public/Login.jsx'
import AccessDenied from './pages/public/AccessDenied.jsx'
import NotFound from './pages/public/NotFound.jsx'
import UserDashboard from './pages/user/Dashboard.jsx'
import UserNewEntry from './pages/user/NewEntry.jsx'
import UserRecords from './pages/user/Records.jsx'
import UserSearch from './pages/user/Search.jsx'
import UserNotifications from './pages/user/Notifications.jsx'
import UserProfile from './pages/user/Profile.jsx'
import UserHelp from './pages/user/Help.jsx'
import UserContact from './pages/user/Contact.jsx'
import UserLogout from './pages/user/Logout.jsx'
import AdminDashboard from './pages/admin/Dashboard.jsx'
import AdminUsers from './pages/admin/Users.jsx'
import AdminWorkRecords from './pages/admin/WorkRecords.jsx'
import AdminSearchRecords from './pages/admin/SearchRecords.jsx'
import AdminDepartments from './pages/admin/Departments.jsx'
import AdminVendors from './pages/admin/Vendors.jsx'
import AdminReports from './pages/admin/Reports.jsx'
import AdminAnalytics from './pages/admin/Analytics.jsx'
import AdminNotifications from './pages/admin/Notifications.jsx'
import AdminProfile from './pages/admin/Profile.jsx'
import AdminSettings from './pages/admin/Settings.jsx'
import AdminAuditLogs from './pages/admin/AuditLogs.jsx'
import AdminLogout from './pages/admin/Logout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="departments" element={<Departments />} />
          <Route path="features" element={<Features />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login />} />
          <Route path="access-denied" element={<AccessDenied />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/user" element={<ProtectedRoute allowedRoles={['user']}><UserLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="new-entry" element={<UserNewEntry />} />
          <Route path="records" element={<UserRecords />} />
          <Route path="search" element={<UserSearch />} />
          <Route path="notifications" element={<UserNotifications />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="help" element={<UserHelp />} />
          <Route path="contact" element={<UserContact />} />
          <Route path="logout" element={<UserLogout />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="work-records" element={<AdminWorkRecords />} />
          <Route path="search-records" element={<AdminSearchRecords />} />
          <Route path="departments" element={<AdminDepartments />} />
          <Route path="vendors" element={<AdminVendors />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="audit-logs" element={<AdminAuditLogs />} />
          <Route path="logout" element={<AdminLogout />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
