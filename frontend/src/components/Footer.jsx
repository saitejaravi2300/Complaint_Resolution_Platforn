import React from 'react';
import { Link } from 'react-router-dom';
import { LifeBuoy, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-900 bg-slate-950/80 backdrop-blur py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and About */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <LifeBuoy className="w-6 h-6 text-indigo-500" />
              <span className="font-extrabold text-lg bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                Resolve<span className="text-indigo-500">Flow</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm">
              Empowering organizations with real-time complaint routing, secure resolution tracking, and transparent ticketing systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-slate-200 text-sm mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* Connected note */}
          <div>
            <h4 className="font-semibold text-slate-200 text-sm mb-4">Connect</h4>
            <p className="text-xs text-slate-400">
              Join us in building modern workspaces.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ResolveFlow. All rights reserved.</p>
          <p className="flex items-center mt-2 md:mt-0">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 mx-1 fill-current" /> for a better experience.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
