export const publicNavLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Departments', path: '/departments' },
  { label: 'Features', path: '/features' },
  { label: 'Contact', path: '/contact' },
  { label: 'Login', path: '/login' },
]

export const heroHighlights = [
  'Heavy Plates & Vessels Plant',
  'Digital Work Management System',
  'Industry-grade supervision and work tracking',
]

export const publicFeatures = [
  { title: 'Manufacturing Excellence', description: 'Precision welding workflows and strict quality controls designed for heavy engineering applications.' },
  { title: 'Real-time Visibility', description: 'Monitor work progress, approvals, and compliance for shop floor operations across teams.' },
  { title: 'Integrated Control', description: 'A single portal for workers, supervisors, and administrators to manage records with confidence.' },
]

export const publicDepartments = [
  'Fabrication',
  'Inspection',
  'Heat Treatment',
  'Assembly',
  'Quality',
  'Maintenance',
]

export const userSummaryCards = [
  { title: "Today's Entries", value: 5, status: 'Submitted', color: 'text-emerald-600', path: '/user/records' },
  { title: 'Pending Entries', value: 2, status: 'Pending', color: 'text-amber-600', path: '/user/records' },
  { title: 'Completed Entries', value: 3, status: 'Completed', color: 'text-slate-800', path: '/user/records' },
  { title: 'Rejected Entries', value: 0, status: 'Rejected', color: 'text-red-600', path: '/user/records' },
]

export const userActivities = [
  { label: 'Work Entry #10023 submitted', time: '10:30 AM', type: 'success' },
  { label: 'Work Entry #10022 approved', time: '08:45 AM', type: 'success' },
  { label: 'Work Entry #10021 rejected', time: 'Yesterday', type: 'danger' },
]

export const userRecords = [
  { id: 'WR-10023', date: '07-07-2026', department: 'Fabrication', vendor: 'ABC Engineering Pvt Ltd', order: 'SO12345 / PGMA6789', item: 'ITEM-001', status: 'Submitted' },
  { id: 'WR-10022', date: '06-07-2026', department: 'Fabrication', vendor: 'ABC Engineering Pvt Ltd', order: 'SO12344 / PGMA6788', item: 'ITEM-002', status: 'Approved' },
  { id: 'WR-10021', date: '05-07-2026', department: 'Inspection', vendor: 'XYZ Fabricators', order: 'SO12343 / PGMA6787', item: 'ITEM-003', status: 'Rejected' },
]

export const userNotifications = [
  { id: 'n1', title: 'Work entry #10025 has been approved.', time: '10:30 AM', category: 'Approval', important: false },
  { id: 'n2', title: 'Work entry #10021 has been rejected.', time: 'Yesterday', category: 'Rejected', important: true },
  { id: 'n3', title: 'New safety message from BHEL HPVP.', time: '2 days ago', category: 'Message', important: false },
]

export const adminSummaryCards = [
  { title: 'Total Users', value: 250, info: 'Active', color: 'text-emerald-600', path: '/admin/users' },
  { title: "Today's Entries", value: 95, info: 'Submitted', color: 'text-slate-800', path: '/admin/work-records' },
  { title: 'Pending Entries', value: 12, info: 'Pending', color: 'text-amber-600', path: '/admin/work-records' },
  { title: 'Approved Entries', value: 78, info: 'Approved', color: 'text-emerald-600', path: '/admin/work-records' },
]

export const adminUsers = [
  { id: 'HPV001', name: 'Ravi Kumar', department: 'Fabrication', role: 'User', status: 'Active' },
  { id: 'HPV002', name: 'Suresh Des', department: 'Assembly', role: 'User', status: 'Active' },
  { id: 'HPV003', name: 'Ajay Singh', department: 'Machine Shop', role: 'User', status: 'Active' },
  { id: 'HPV004', name: 'Mahesh Patil', department: 'Inspection', role: 'User', status: 'Inactive' },
]

export const adminWorkRecords = [
  { id: 'WR-10023', employee: 'Rajesh Kumar', date: '07-07-2026', department: 'Fabrication', vendor: 'ABC Engineering Pvt Ltd', status: 'Pending' },
  { id: 'WR-10022', employee: 'Suresh Des', date: '06-07-2026', department: 'Fabrication', vendor: 'ABC Engineering Pvt Ltd', status: 'Approved' },
  { id: 'WR-10021', employee: 'Ajay Singh', date: '05-07-2026', department: 'Inspection', vendor: 'XYZ Fabricators', status: 'Rejected' },
]

export const adminDepartments = [
  { name: 'Fabrication', status: 'Active' },
  { name: 'Assembly', status: 'Active' },
  { name: 'Inspection', status: 'Active' },
  { name: 'Quality', status: 'Active' },
  { name: 'Maintenance', status: 'Active' },
]

export const adminVendors = [
  { name: 'ABC Engineering Pvt Ltd', approved: 2120, rejected: 120 },
  { name: 'XYZ Fabricators', approved: 540, rejected: 22 },
  { name: 'LNM Works', approved: 430, rejected: 18 },
]

export const adminNotifications = [
  { id: 'a1', title: 'Work entry #10025 has been submitted by Rajesh Kumar.', time: '09:40 AM', type: 'System' },
  { id: 'a2', title: 'Monthly safety review scheduled for 12 July 2026.', time: 'Yesterday', type: 'Important' },
  { id: 'a3', title: 'Admin profile has been updated.', time: '2 days ago', type: 'Message' },
]

export const departmentsList = [
  'Fabrication',
  'Inspection',
  'Assembly',
  'Quality',
  'Maintenance',
  'Painting',
]

export const vendorsList = [
  'ABC Engineering Pvt Ltd',
  'XYZ Fabricators',
  'LNM Works',
  'PQR Industries',
]
