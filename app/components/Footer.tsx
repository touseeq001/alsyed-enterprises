export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
              <span className="flex items-center whitespace-nowrap text-xl font-semibold text-white"><img src="/logo.webp" alt="logo" className="-ml-3 -mr-4 h-16 w-16 mix-blend-screen object-cover" />ALSYED ENTERPRISES</span>
              <span className="inline-block rounded-full bg-white/6 px-3 py-1 text-xs font-medium text-sky-300">Full Services</span>
            </div>
            <p className="max-w-md text-sm text-slate-400">Solar installation, networking solutions, CCTV systems, and comprehensive IT services for modern enterprises.</p>
          </div>

          <div className="flex flex-col items-start gap-6 sm:items-end">
            <div className="flex gap-4">
              <a href="#" aria-label="Twitter" className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/6 text-slate-200 transition hover:bg-sky-500/90">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M22 5.92c-.7.31-1.45.52-2.24.61a3.93 3.93 0 0 0 1.72-2.17 7.86 7.86 0 0 1-2.5.95 3.92 3.92 0 0 0-6.69 3.57A11.13 11.13 0 0 1 3.15 4.6a3.92 3.92 0 0 0 1.21 5.23c-.58-.02-1.13-.18-1.61-.44v.04a3.92 3.92 0 0 0 3.14 3.85c-.48.13-.98.16-1.49.06a3.93 3.93 0 0 0 3.66 2.72A7.86 7.86 0 0 1 2 19.54a11.12 11.12 0 0 0 6.03 1.77c7.24 0 11.2-6 11.2-11.2v-.51A7.98 7.98 0 0 0 22 5.92z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/6 text-slate-200 transition hover:bg-sky-500/90">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 0 4.98 8.5 2.5 2.5 0 0 0 4.98 3.5zM3 9h4v12H3zM9 9h3.79v1.71h.05c.53-1 1.82-2.06 3.75-2.06C20.58 8.65 21 11 21 14.23V21h-4v-6.2c0-1.48-.03-3.38-2.06-3.38-2.06 0-2.38 1.6-2.38 3.28V21H9z"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/6 text-slate-200 transition hover:bg-sky-500/90">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M22 12A10 10 0 1 0 12 22V14.7h-2.3V12H12V9.8c0-2.3 1.37-3.6 3.47-3.6.99 0 1.84.07 2.09.1v2.42h-1.44c-1.13 0-1.35.54-1.35 1.33V12h2.3l-.37 2.7h-1.93V22A10 10 0 0 0 22 12z"/></svg>
              </a>
            </div>

            <p className="text-sm text-slate-500">© 2026 ALSYED ENTERPRISES. All rights reserved.</p>
                        <p className="text-sm text-slate-500">CEO - SYED TOUSEEQ SHAH</p>


          </div>
        </div>
      </div>
    </footer>
  );
}
