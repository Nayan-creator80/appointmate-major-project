import React from 'react';
import { Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 group mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                AppointMate
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              The modern, frictionless way to manage appointments and turn every lead into a loyal customer.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Features</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Pricing</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Security</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">About Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} AppointMate Inc. All rights reserved.
          </p>
          <p>Made by Nayan Singh</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-500 hover:text-white text-sm font-medium transition-colors">Twitter</a>
            <a href="#" className="text-slate-500 hover:text-white text-sm font-medium transition-colors">Instagram</a>
            <a href="#" className="text-slate-500 hover:text-white text-sm font-medium transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
