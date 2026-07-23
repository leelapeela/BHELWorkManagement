export default function AuditLogs() {
  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Audit Logs</h2>
        <p className="text-sm text-slate-600">Track administrative actions and system events.</p>
      </div>
      <div className="overflow-hidden rounded-[1.5rem] border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-6 py-4">Time</th>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Action</th>
              <th className="px-6 py-4">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {[
              { time: '10:05 AM', user: 'Admin', action: 'Approved entry', details: 'WR-10022' },
              { time: '09:30 AM', user: 'Admin', action: 'Added user', details: 'HPV005' },
              { time: 'Yesterday', user: 'Admin', action: 'Updated department', details: 'Inspection' },
            ].map((log) => (
              <tr key={`${log.time}-${log.user}`} className="hover:bg-slate-50">
                <td className="px-6 py-4 text-slate-900">{log.time}</td>
                <td className="px-6 py-4">{log.user}</td>
                <td className="px-6 py-4">{log.action}</td>
                <td className="px-6 py-4">{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
