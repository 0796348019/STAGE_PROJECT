import React from 'react';

function Footer() {
  return (
    <footer className="bg-black text-white py-12 mt-10 border-t border-zinc-900">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Section */}
          <div>
            <h2 className="text-2xl font-black mb-4">HANGA<span className="text-orange-500">.</span></h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Empowering the next generation of professionals through expert-led internship stages.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-orange-500 font-bold uppercase text-xs tracking-widest mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer transition">Browse Stages</li>
              <li className="hover:text-white cursor-pointer transition">Mentorship</li>
              <li className="hover:text-white cursor-pointer transition">Privacy Policy</li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-orange-500 font-bold uppercase text-xs tracking-widest mb-4">Contact</h3>
            <p className="text-sm text-gray-400">Kigali, Rwanda</p>
            <p className="text-sm text-gray-400 mt-1 font-bold">support@hanga.rw</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-900 text-center text-xs text-gray-600 uppercase tracking-widest">
          © {new Date().getFullYear()} Hanga Internship. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
