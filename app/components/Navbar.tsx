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

    <a href="https://wa.me/923131290795" target="_blank" className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white lg:hidden">💬 WhatsApp</a>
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