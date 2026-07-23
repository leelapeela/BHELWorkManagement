export default function About() {
  return (
    <div className="space-y-10">
      <div className="rounded-[2rem] bg-white p-10 shadow-lg shadow-slate-200/50">
        <span className="text-sm uppercase tracking-[0.3em] text-sky-700">About BHEL HPVP</span>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900">A modern industrial portal for heavy fabrication management.</h2>
        <p className="mt-4 text-slate-600">
          BHEL Heavy Plates & Vessels Plant delivers precision engineering across multiple manufacturing disciplines. This digital work management platform brings governance, quality, and streamlined production to shop floor teams.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-[1.75rem] bg-slate-950 p-10 text-white shadow-xl">
          <h3 className="text-xl font-semibold">Our Mission</h3>
          <p className="mt-4 text-slate-200">To provide a reliable digital experience for work planning, approval and records tracking across BHEL HPVP operations.</p>
        </div>
        <div className="grid gap-6">
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">Vision</h3>
            <p className="mt-3 text-slate-600">Digitally enable every team to maintain compliance, traceability and productivity.</p>
          </div>
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">Values</h3>
            <p className="mt-3 text-slate-600">Safety, quality, collaboration and continuous improvement.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
