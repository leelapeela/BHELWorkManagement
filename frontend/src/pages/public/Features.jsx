export default function Features() {
  const features = [
    { title: 'Process tracking', description: 'Full lifecycle visibility for every work entry from initiation to completion.' },
    { title: 'Approval workflows', description: 'Designed for approvals, corrections and supervisor review in a single application.' },
    { title: 'Worker mobility', description: 'Responsive portal access for teams on the shop floor and management desks.' },
  ]

  return (
    <div className="space-y-10">
      <div className="rounded-[2rem] bg-white p-10 shadow-lg shadow-slate-200/50">
        <span className="text-sm uppercase tracking-[0.3em] text-sky-700">Features</span>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900">Built for industrial operations and production teams.</h2>
        <p className="mt-4 text-slate-600">A robust portal with the essential tools for record accuracy, approvals and shop floor coordination.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-3 text-slate-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
