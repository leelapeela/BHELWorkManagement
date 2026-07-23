export default function Settings() {
  return (
    <div className="space-y-8 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Settings</h2>
        <p className="text-sm text-slate-600">Configure portal preferences and role settings.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { title: 'Company Settings', description: 'Update company preferences and branding details.' },
          { title: 'Notification Settings', description: 'Manage alert preferences for portal updates.' },
          { title: 'Role Settings', description: 'Configure admin roles and access scopes.' },
          { title: 'Help', description: 'View support resources and documentation.' },
        ].map((item) => (
          <div key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
