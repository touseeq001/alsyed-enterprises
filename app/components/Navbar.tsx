import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-black text-white px-8 py-5 flex items-center justify-between">
      <Link href="/" className="text-2xl font-bold tracking-[4px]">
        ALSYED ENTERPRISES
      </Link>

      <ul className="flex flex-wrap gap-4 lg:gap-8 text-sm lg:text-lg font-medium">
        <li><Link href="/" className="hover:text-gray-400">Home</Link></li>
<li><Link href="/about" className="hover:text-gray-400">About</Link></li>
<li><Link href="/services" className="hover:text-gray-400">Services</Link></li>
<li>
  <Link href="/categories" className="hover:text-gray-400">
    Categories
  </Link>
</li>
<li><Link href="/contact" className="hover:text-gray-400">Contact</Link></li>

      </ul>
    </nav>
  );
}