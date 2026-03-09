import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-100 shadow-sm fixed w-full z-10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 text-lg font-semibold">
          <span>☀️💧⚡</span>
          <span>ProInstall Services</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-8 text-gray-600 font-medium">
          <Link to="/" className="text-blue-600">
            Home
          </Link>

          <Link to="/services" className="hover:text-blue-600">
            Services
          </Link>

          <Link to="/about" className="hover:text-blue-600">
            About
          </Link>

          <Link
            to="/contact"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}