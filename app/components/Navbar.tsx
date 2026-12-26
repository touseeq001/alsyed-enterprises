import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-black text-white px-4 lg:px-8 py-4 lg:py-8 flex flex-col lg:flex-row items-start lg:items-center justify-center lg:justify-between gap-3 lg:gap-0 ">
      <Link href="/" className="flex items-center gap-0 text-2xl lg:text-2xl font-bold tracking--[2px] text-center whitespace-nowrap lg:tracking-[4px]">
       <img src="/logo.webp" alt="logo" className=" -ml-3 -mr-4 h-20 w-20 lg:h-25 lg:w-25 rounded-full object-cover" /> ALSYED ENTERPRISES
      </Link>
      <ul className="flex self-center lg:self-auto flex-nowrap gap-6 lg:gap-8 text-base lg:text-lg font-medium whitespace-nowrap">
        <li><Link href="/" className="hover:text-gray-12px">Home</Link></li>
<li><Link href="/about" className="hover:text-gray-400">About</Link></li>
<li><Link href="/services" className="hover:text-gray-400">Services</Link></li>
<li><Link href="/contact" className="hover:text-gray-400">Contact</Link></li>
      </ul>
    </nav>
  );

}
