import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          EcoDev
        </h1>
        <div className="hidden md:flex space-x-8 text-white font-medium">
          <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-emerald-400 transition-colors">Economic Note</Link>
          <Link href="/contact" className="hover:text-emerald-400 transition-colors">Contact</Link>
        </div>
        {/* Mobile Menu Icon (Simplified) */}
        <div className="md:hidden text-white text-2xl">☰</div>
      </div>
    </nav>
  );
}