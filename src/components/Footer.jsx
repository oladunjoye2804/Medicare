
import { Heart, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#102f25] text-white">

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">

        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4">

          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <Heart size={26} />
              <span className="text-xl font-bold">
                PregnantCare.
              </span>
            </div>

            <p className="mt-4 max-w-xs text-sm leading-6 text-gray-300 sm:mt-5 sm:leading-7">
              Supporting mothers through connected and organised
              maternal healthcare.
            </p>

            <div className="mt-5 flex gap-3 sm:mt-7 sm:gap-4">
              <Link to="/contact" aria-label="Facebook" className="w-9 h-9 rounded-full border border-white/20 inline-flex items-center justify-center text-xs font-bold hover:bg-white/10 transition">f</Link>
              <Link to="/contact" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/20 inline-flex items-center justify-center text-xs font-bold hover:bg-white/10 transition">ig</Link>
              <Link to="/contact" aria-label="LinkedIn" className="w-9 h-9 rounded-full border border-white/20 inline-flex items-center justify-center text-xs font-bold hover:bg-white/10 transition">in</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold sm:mb-6 sm:text-lg">
              Quick Links
            </h3>

            <ul className="space-y-3 text-xs text-gray-300 sm:space-y-4 sm:text-sm">
              <li><Link to="/#home" className="hover:text-white">Home</Link></li>
              <li><Link to="/#about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/#services" className="hover:text-white">Our Services</Link></li>
              <li><Link to="/#doctors" className="hover:text-white">Our Doctors</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold sm:mb-6 sm:text-lg">
              Account
            </h3>

            <ul className="space-y-3 text-xs text-gray-300 sm:space-y-4 sm:text-sm">
              <li><a href="/mother/login" className="hover:text-white">Mother Login</a></li>
              <li><a href="/mother/register" className="hover:text-white">Mother Registration</a></li>
              <li><a href="/doctor/login" className="hover:text-white">Doctor Login</a></li>
              <li><a href="/doctor/signup" className="hover:text-white">Join as Doctor</a></li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-4 text-sm font-bold sm:mb-6 sm:text-lg">
              Contact Us
            </h3>

            <p className="text-xs leading-6 text-gray-300 sm:text-sm sm:leading-7">
              Email: support@pregnantcare.com
            </p>

            <Link
              to="/contact"
              className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-green-300 sm:mt-5"
            >
              Send us an email <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/15 pt-5 text-xs text-gray-400 sm:mt-14 sm:flex-row sm:gap-4 sm:pt-7 sm:text-sm">
          <p>© 2026 Pregnant Care. All rights reserved.</p>
          <p>Designed for better maternal healthcare.</p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;