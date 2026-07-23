import { publicDepartments } from '../../data/mockData.js'

export default function Departments() {
  return (
    <div className="space-y-10">
      <div className="rounded-[2rem] bg-white p-10 shadow-lg shadow-slate-200/50">
        <span className="text-sm uppercase tracking-[0.3em] text-sky-700">Departments</span>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900">Key departments supported by the portal.</h2>
        <p className="mt-4 text-slate-600">Explore the main functional areas at BHEL HPVP that rely on efficient work management and operational tracking.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {publicDepartments.map((department) => (
          <div key={department} className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">{department}</h3>
            <p className="mt-3 text-slate-600">Supports {department.toLowerCase()} operations with specialized tracking and approvals.</p>
          </div>
        ))}
      </div>
    </div>
  )
}
