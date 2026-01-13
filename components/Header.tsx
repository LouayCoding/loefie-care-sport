import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white">
      <nav className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            Loefie Care & Sport
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/#diensten" className="text-gray-700 hover:text-primary transition-colors">
              Diensten
            </Link>
            <Link href="/over-ons" className="text-gray-700 hover:text-primary transition-colors">
              Over ons
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          <Link 
            href="/contact" 
            className="bg-primary text-white px-6 py-3 hover:bg-opacity-90 transition-all"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
