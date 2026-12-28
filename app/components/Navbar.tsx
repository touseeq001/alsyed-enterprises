"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
    <nav className="relative flex items-center justify-between bg-black pl-1 pr-4 py-4 text-white">
      <Link href="/">
        <img src="/logo.webp" alt="logo" className="h-24 w-24 -my-6 rounded-full object-cover" /> 
      </Link><div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center whitespace-nowrap leading-tight">
  <a href="tel:0313-1290795" className="text-sm font-bold tracking-wide"><span className="text-yellow-400">☎</span> 0313-1290795</a>
 <a href="mailto:alsyedenterprises32@gmail.com" className="mt-0.5 text-[11px] tracking-wide text-gray-300"><span className="text-yellow-400">✉</span> alsyedenterprises32@gmail.com</a>
</div>

      <ul className="hidden lg:flex gap-8 text-lg font-medium">
        <li><Link href="/" className="hover:text-gray-400">Home</Link></li>
        <li><Link href="/about" className="hover:text-gray-400">About</Link></li>
        <li><Link href="/services" className="hover:text-gray-400">Services</Link></li>
        <li><Link href="/contact" className="hover:text-gray-400">Contact</Link></li>
      </ul>

     <button onClick={() => setOpen(!open)} className="absolute right-6 top-1/2 flex -translate-y-1/2 flex-col gap-1 lg:hidden">
  {open ? (
  <>
    <span className="block h-[3px] w-8 translate-y-[4.5px] rotate-45 rounded bg-white"></span>
    <span className="block h-[3px] w-8 -translate-y-[4.5px] -rotate-45 rounded bg-white"></span>
  </>
) : (
  <>
    <span className="block h-[3px] w-8 rounded bg-white"></span>
    <span className="block h-[3px] w-8 rounded bg-white"></span>
    <span className="block h-[3px] w-8 rounded bg-white"></span>
  </>
)}
</button>

      {open && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-4 bg-black px-6 py-4 lg:hidden">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setOpen(false)}>About</Link>
          <Link href="/services" onClick={() => setOpen(false)}>Services</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
<div className="fixed bottom-0 left-0 z-50 flex w-full justify-around border-t border-white/10 bg-black py-3 text-white lg:hidden">
<Link href="/" className="flex flex-col items-center text-xs"><span className="text-lg">🏠</span>Home</Link>
<Link href="/services" className="flex flex-col items-center text-xs"><span className="text-lg">🔧</span>Services</Link>
<Link href="/about" className="flex flex-col items-center text-xs"><span className="text-lg">👥</span>About</Link>
<Link href="/contact" className="flex flex-col items-center text-xs"><span className="text-lg">📞</span>Contact</Link>
</div>
</>
  );
}