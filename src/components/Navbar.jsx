import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md fixed z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/">
          <h1 className="text-2xl font-bold text-pink-600">Pevia</h1>
        </Link>
        <div className="hidden md:flex space-x-6">
          <Link href="#products" className="hover:text-pink-400">Products</Link>
          <Link href="#about" className="hover:text-pink-400">About</Link>
          <Link href="#contact" className="hover:text-pink-400">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
