export default function Help() {
  return (
    <div className="space-y-6 rounded-[1.75rem] bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Help & Support</h2>
      <p className="text-sm text-slate-600">Find answers and guidance for using the BHEL HPVP portal.</p>
      <div className="grid gap-6 lg:grid-cols-2">
        {[
          { title: 'How to submit a work entry', description: 'Use the New Work Entry page, fill the required fields and submit for review.' },
          { title: 'Track approvals', description: 'View your record status under My Records and Notifications.' },
          { title: 'Update profile details', description: 'Visit the Profile page to manage your contact information.' },
          { title: 'Contact support', description: 'Use the Contact Us page for portal-related inquiries.' },
        ].map((item) => (
          <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
