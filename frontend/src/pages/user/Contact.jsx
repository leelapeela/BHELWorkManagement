export default function Contact() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-[1.75rem] bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Contact Us</h2>
        <p className="mt-3 text-sm text-slate-600">For any portal issues or support requests, reach out to our team.</p>
        <div className="mt-8 space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm text-slate-600">Email</p>
            <p className="mt-2 font-medium text-slate-900">support@bhelhpvp.in</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm text-slate-600">Phone</p>
            <p className="mt-2 font-medium text-slate-900">+91 755-1234567</p>
          </div>
        </div>
      </div>
      <div className="rounded-[1.75rem] bg-slate-50 p-8 shadow-sm">
        <form className="space-y-6">
          <div>
            <label className="text-sm font-medium text-slate-700">Name</label>
            <input className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" placeholder="Name" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Email</label>
            <input className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" placeholder="Email" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Message</label>
            <textarea className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" rows="5" placeholder="Message" />
          </div>
          <button type="button" className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">Send Message</button>
        </form>
      </div>
    </div>
  )
}
