export default function About() {
  return (
    <section id="about" className="bg-white text-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-500">About ALSYED</p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Integrated Solutions for Modern Enterprises
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              ALSYED Enterprises is a trusted partner for businesses seeking sustainable energy solutions, secure networks, advanced surveillance, and comprehensive IT services. We combine expertise, reliability, and innovation to transform your operations.
            </p>
            <div className="flex gap-4">
              <div>
                <h3 className="font-semibold text-slate-950">25+</h3>
                <p className="text-sm text-slate-600">Projects Completed</p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-950">150+</h3>
                <p className="text-sm text-slate-600">Satisfied Clients</p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-950">24/7</h3>
                <p className="text-sm text-slate-600">Support Available</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            <article className="flex flex-col items-start gap-4 rounded-2xl border border-slate-100/60 bg-slate-50 p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-2xl">
                ☀️
              </div>
              <h3 className="text-base font-semibold">Solar Installation</h3>
              <p className="text-sm text-slate-600">Design, install, and maintain solar arrays for residential and commercial properties.</p>
            </article>

            <article className="flex flex-col items-start gap-4 rounded-2xl border border-slate-100/60 bg-slate-50 p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-sky-100 text-2xl">
                🌐
              </div>
              <h3 className="text-base font-semibold">Networking Solutions</h3>
              <p className="text-sm text-slate-600">Enterprise-grade networks with robust security and optimal performance.</p>
            </article>

            <article className="flex flex-col items-start gap-4 rounded-2xl border border-slate-100/60 bg-slate-50 p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-100 text-2xl">
                📹
              </div>
              <h3 className="text-base font-semibold">CCTV Systems</h3>
              <p className="text-sm text-slate-600">Advanced surveillance systems with AI detection and 24/7 monitoring.</p>
            </article>

            <article className="flex flex-col items-start gap-4 rounded-2xl border border-slate-100/60 bg-slate-50 p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-2xl">
                💻
              </div>
              <h3 className="text-base font-semibold">IT Services</h3>
              <p className="text-sm text-slate-600">Comprehensive IT support, cloud solutions, and cybersecurity services.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
