
import { Link } from "react-router-dom";
import { Heart, ArrowLeft } from "lucide-react";

function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-[#f4f8f4] flex flex-col">

      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <Link to="/" className="flex items-center gap-2 w-fit">
            <div className="bg-green-800 p-2 rounded-xl">
              <Heart size={22} className="text-white" />
            </div>
            <span className="text-xl font-bold text-green-950">
              PregnantCare.
            </span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12">

        <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl shadow-green-950/[0.06] border border-gray-100 p-6 sm:p-10">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-800 mb-8"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-green-950">
              {title}
            </h1>

            <p className="text-gray-500 mt-2 leading-7">
              {subtitle}
            </p>
          </div>

          {children}

        </div>

      </main>

      <footer className="text-center py-6 text-sm text-gray-500">
        © 2026 Pregnant Care. All rights reserved.
      </footer>

    </div>
  );
}

export default AuthLayout;