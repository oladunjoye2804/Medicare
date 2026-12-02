
import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/#home" },
    { name: "About Us", href: "/#about" },
    { name: "Services", href: "/#services" },
    { name: "Our Doctors", href: "/#doctors" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">

        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-green-800 p-2">
            <Heart className="text-white" size={20} />
          </div>
          <span className="text-lg font-bold text-green-950 sm:text-xl">
            Pregnant<span className="text-green-700">Care.</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-green-800 transition"
            >{link.name}</a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/mother/login"
            className="text-sm font-semibold text-green-900 px-4 py-3 hover:bg-green-50 rounded-lg"
          >
            Log In
          </Link>

          <Link
            to="/mother/register"
            className="bg-green-800 text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-green-900 transition"
          >
            Get Started
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl p-2.5 text-green-900 transition hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-700/30 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-gray-100 bg-white px-4 py-4 shadow-xl sm:px-6 lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-3 py-3 text-sm font-semibold text-gray-700 transition hover:bg-green-50 hover:text-green-800"
            >
              {link.name}
            </a>
          ))}

          <div className="mt-3 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
            <Link
              to="/mother/login"
              className="rounded-xl border border-green-800 px-4 py-3 text-center text-sm font-bold text-green-800"
              onClick={() => setMenuOpen(false)}
            >
              Log In
            </Link>

            <Link
              to="/mother/register"
              className="rounded-xl bg-green-800 px-4 py-3 text-center text-sm font-bold text-white"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;