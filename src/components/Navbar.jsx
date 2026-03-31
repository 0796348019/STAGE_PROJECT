import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-black text-white p-5 sticky top-0 z-50 border-b border-zinc-900">
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-black tracking-tighter">
          HANGA<span className="text-orange-500">.</span>
        </Link>

        {/* Links */}
        <ul className="hidden md:flex space-x-8 items-center font-bold uppercase text-xs tracking-widest">
          <li>
            <Link to="/" className="hover:text-orange-500 transition">Home</Link>
          </li>
          <li>
            <Link to="/dashboard" className="hover:text-orange-500 transition">Stages</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-orange-500 transition">Contact</Link>
          </li>
          <li>
            <Link to="/login" className="hover:text-orange-500 transition">Login</Link>
          </li>
          <li>
            <Link to="/register" className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition">
              Register
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
