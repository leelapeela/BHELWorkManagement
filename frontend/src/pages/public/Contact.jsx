export default function Contact() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-[2rem] bg-white p-10 shadow-lg shadow-slate-200/50">
        <span className="text-sm uppercase tracking-[0.3em] text-sky-700">Contact</span>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900">Connect with BHEL HPVP support.</h2>
        <p className="mt-4 text-slate-600">For portal inquiries, support requests or operational coordination, reach out to the HPVP digital support team.</p>
        <div className="mt-10 space-y-6">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Head Office</h3>
            <p className="mt-2 text-slate-600">BHEL Heavy Plates & Vessels Plant, Visakhapatnam, India</p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">Email</h3>
            <p className="mt-2 text-slate-600">support@bhelhpvp.in</p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">Phone</h3>
            <p className="mt-2 text-slate-600">+91 755-1234567</p>
          </div>
        </div>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-10 shadow-sm">
        <form className="space-y-6">
          <div>
            <label className="text-sm font-medium text-slate-700">Name</label>
            <input className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none" placeholder="Enter your name" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Email</label>
            <input className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none" placeholder="Enter your email" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Message</label>
            <textarea className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none" rows="6" placeholder="Write your message" />
          </div>
          <button type="button" className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-800">Submit</button>
        </form>
      </div>
    </div>
  )
}
