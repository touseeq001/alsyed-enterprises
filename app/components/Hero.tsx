export default function Hero() {
  return (
    <section id="home" className="bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-2 pb-12 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-5 lg:space-y-8">
            <div className="flex w-full items-center justify-center gap-3 rounded-full bg-sky-500/10 px-4 py-2 text-center text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">
              Trusted Solar, Networking & IT
            </div>

            <div className="space-y-6">
             <div className="bg-black py-6 text-4xl md:text-6xl font-extrabold tracking-widest uppercase">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-widest uppercase">
                  <span className="text-yellow-400">ALSYED</span>
                  <span className="text-white"> ENTERPRISES</span>
                </h1>
              </div>
              <p className="text-gray-300 tracking-[3px] mt-2 uppercase text-sm">
                Solar • Networking • IT Solutions
              </p>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                Sustainable solar solutions, secure networking, advanced CCTV systems, and reliable IT services for modern enterprises.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Book a Free Consultation
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 px-7 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:text-sky-300"
              >
                Explore Services
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: 'Solar Power', value: 'Industrial & commercial' },
                { label: 'Network Design', value: 'Secure wired/wireless' },
                { label: 'CCTV Installation', value: '24/7 surveillance' },
                { label: 'IT Support', value: 'Managed services' },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-slate-800 bg-slate-900/80 px-5 py-4 text-sm">
                  <p className="text-slate-400">{item.label}</p>
                  <p className="mt-2 font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/90 p-8 shadow-2xl ring-1 ring-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.25),_transparent_32%),radial-gradient(circle_at_bottom_left,_rgba(59,130,246,0.18),_transparent_24%)]" />
            <div className="relative grid gap-6 text-white">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Performance</p>
                <h2 className="mt-4 text-3xl font-semibold">98%</h2>
                <p className="mt-2 text-slate-300">Customer satisfaction across smart deployments.</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
                  <p className="text-sm text-slate-400">Project Delivery</p>
                  <p className="mt-3 text-2xl font-semibold">Fast & reliable</p>
                </div>
                <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
                  <p className="text-sm text-slate-400">Support</p>
                  <p className="mt-3 text-2xl font-semibold">24/7 response</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
