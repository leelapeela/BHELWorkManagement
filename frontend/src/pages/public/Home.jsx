import { Link } from 'react-router-dom'
import { heroHighlights, publicFeatures, publicDepartments } from '../../data/mockData.js'
import adminBlock from '../../assets/bhel_adminblock.jpg'

export default function Home() {
  return (
    <div className="space-y-20">
      <section className="relative overflow-hidden rounded-[2rem] bg-slate-900 text-white shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.3),_transparent_35%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(15,23,42,0.8))]" />
        <div className="relative grid gap-8 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-16 lg:py-24">
          <div className="space-y-8">
            <span className="inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-sky-800">
              Heavy Plates & Vessels Plant
            </span>
            <div className="space-y-4">
              <h2 className="max-w-xl text-4xl font-semibold leading-tight lg:text-5xl">
                BHEL HPVP Digital Work Management System for Industrial Excellence
              </h2>
              <p className="max-w-2xl text-base text-slate-200 sm:text-lg">
                Modern, secure and comprehensive production management for fabrication, inspection and assembly teams.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:max-w-md">
              {heroHighlights.map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
                  <p className="text-sm text-slate-100">{item}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/login" className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-800">
                Login to Portal
              </Link>
              <a href="#about" className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-slate-100 transition hover:border-slate-300/40">
                Explore More
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
            <div
              className="h-64 w-full bg-cover bg-center sm:h-80 lg:h-full"
              style={{ backgroundImage: `url(${adminBlock})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section id="about" className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5 rounded-[1.75rem] bg-white p-10 shadow-lg shadow-slate-200/50">
          <span className="text-sm uppercase tracking-[0.3em] text-sky-700">About BHEL HPVP</span>
          <h3 className="text-3xl font-semibold text-slate-900">Trusted engineering solutions for heavy fabrication and vessel production.</h3>
          <p className="text-slate-600">
            The Heavy Plates & Vessels Plant at BHEL supports complex manufacturing workflows across steel structures, pressure vessels, boilers and critical process equipment. Our digital portal streamlines work entry, approvals and production tracking for shop floor teams.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <h4 className="text-lg font-semibold text-slate-900">Industrial scale</h4>
              <p className="mt-2 text-sm text-slate-600">End-to-end support from planning to shop floor execution.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <h4 className="text-lg font-semibold text-slate-900">Digital control</h4>
              <p className="mt-2 text-sm text-slate-600">Centralized record keeping and audit-ready processes.</p>
            </div>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {publicFeatures.map((feature) => (
            <div key={feature.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-7 shadow-sm">
              <h4 className="text-xl font-semibold text-slate-900">{feature.title}</h4>
              <p className="mt-3 text-sm text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[1.75rem] bg-sky-950/95 p-10 text-white shadow-xl">
          <span className="text-sm uppercase tracking-[0.3em] text-sky-300">Manufacturing leadership</span>
          <h3 className="mt-4 text-3xl font-semibold">Trusted by shop floor and operations teams.</h3>
          <p className="mt-4 max-w-xl text-slate-200">BHEL HPVP combines domain expertise with digital workflows to ensure safe, compliant and efficient work management across pressure vessel production.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-900/80 p-5">
              <p className="text-4xl font-semibold text-white">120+</p>
              <p className="mt-2 text-sm text-slate-300">Active work streams</p>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-5">
              <p className="text-4xl font-semibold text-white">50+</p>
              <p className="mt-2 text-sm text-slate-300">Department workflows</p>
            </div>
          </div>
        </div>
        <div className="rounded-[1.75rem] bg-white p-10 shadow-lg shadow-slate-200/50">
          <span className="text-sm uppercase tracking-[0.3em] text-sky-700">Featured departments</span>
          <div className="mt-6 grid gap-4">
            {publicDepartments.map((dept) => (
              <div key={dept} className="rounded-3xl border border-slate-200 p-5">
                <h4 className="text-lg font-semibold text-slate-900">{dept}</h4>
                <p className="mt-2 text-sm text-slate-600">Operational excellence in {dept.toLowerCase()} processes and quality control.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-8 rounded-[2rem] bg-white p-10 shadow-lg shadow-slate-200/50">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-sky-700">Contact Information</span>
            <h3 className="mt-2 text-2xl font-semibold text-slate-900">Get in touch with BHEL HPVP operations.</h3>
          </div>
          <Link to="/contact" className="rounded-full bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">
            Contact Us
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-3xl bg-slate-50 p-6">
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Location</h4>
            <p className="mt-3 text-slate-700">BHEL Heavy Plates & Vessels Plant, Bhopal, India</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Email</h4>
            <p className="mt-3 text-slate-700">support@bhelhpvp.in</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Phone</h4>
            <p className="mt-3 text-slate-700">+91 755-1234567</p>
          </div>
        </div>
      </section>
    </div>
  )
}
