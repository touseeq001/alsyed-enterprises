import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-black text-white px-3 lg:px-8 py-3 lg:py-8 flex items-center justify-between">
      <Link href="/" className="text-base lg:text-2xl font-bold tracking-[1px] lg:tracking-[4px]">
        ALSYED ENTERPRISES
      </Link>
      <ul className="flex flex-nowrap gap-2 lg:gap-8 text-sm lg:text-lg font-medium whitespace-nowrap">
        <li><Link href="/" className="hover:text-gray-12px">Home</Link></li>
<li><Link href="/about" className="hover:text-gray-400">About</Link></li>
<li><Link href="/services" className="hover:text-gray-400">Services</Link></li>
<li><Link href="/contact" className="hover:text-gray-400">Contact</Link></li>
      </ul>
    </nav>
  );
}