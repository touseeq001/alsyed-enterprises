"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative flex items-center justify-center bg-black px-6 py-4 text-white">
      <Link href="/">
        <img src="/logo.webp" alt="logo" className="h-30 w-30 rounded-full object-cover" /> 
      </Link><div className="flex flex-col leading-tight">
  <a href="tel:03468175535" className="text-base font-bold">0346-8175535</a>
  <a href="mailto:alsyedenterprises32@gmail.com" className="text-xs text-gray-300">alsyedenterprises32@gmail.com</a>
</div>

      <ul className="hidden lg:flex gap-8 text-lg font-medium">
        <li><Link href="/" className="hover:text-gray-400">Home</Link></li>
        <li><Link href="/about" className="hover:text-gray-400">About</Link></li>
        <li><Link href="/services" className="hover:text-gray-400">Services</Link></li>
        <li><Link href="/contact" className="hover:text-gray-400">Contact</Link></li>
      </ul>

     <button onClick={() => setOpen(!open)} className="absolute right-6 top-1/2 flex -translate-y-1/2 flex-col gap-1 lg:hidden">
  <span className="block h-1.5 w-9 rounded bg-white"></span>
  <span className="block h-1.5 w-9 rounded bg-white"></span>
  <span className="block h-1.5 w-9 rounded bg-white"></span>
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
  );
}