import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-teal-600 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">
          🏥 Clinic Appointment
        </h1>

        {/* Navigation Menu */}
        <ul className="flex gap-8 text-white font-medium">
          <li>
            <Link to="/" className="hover:text-yellow-300">
              Home
            </Link>
          </li>

          <li>
            <Link to="/doctors" className="hover:text-yellow-300">
              Doctors
            </Link>
          </li>

          <li>
            <Link to="/contact" className="hover:text-yellow-300">
              Contact
            </Link>
          </li>

          <li>
            <Link to="/admin-login" className="hover:text-yellow-300">
              Admin
            </Link>
          </li>
        </ul>

        {/* Buttons */}
        <div className="flex gap-3">
          <Link
            to="/register"
            className="bg-white text-teal-600 px-5 py-2 rounded-lg font-semibold hover:bg-gray-200"
          >
            Register
          </Link>

          <Link
            to="/login"
            className="bg-white text-teal-600 px-5 py-2 rounded-lg font-semibold hover:bg-gray-200"
          >
            Login
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;