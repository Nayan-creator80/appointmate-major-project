import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Close menu when route changes
  React.useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-darknavy/80 backdrop-blur-xl border-b border-lightblue/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-mutedblue to-lightblue flex items-center justify-center shadow-lg shadow-lightblue/20 group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6 text-cream" />
            </div>
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-lightblue to-mutedblue tracking-tight">
              AppointMate
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className={`text-sm font-medium transition-colors hover:text-cream ${location.pathname === '/' ? 'text-cream' : 'text-lightblue'}`}>Home</Link>
            <a href="#features" className="text-sm font-medium text-lightblue hover:text-cream transition-colors">Features</a>
            <a href="#testimonials" className="text-sm font-medium text-lightblue hover:text-cream transition-colors">Testimonials</a>
            
            <div className="w-px h-6 bg-white/10"></div>
            
            <Link to="/admin" className="text-sm font-medium text-lightblue hover:text-cream transition-colors">Admin Login</Link>
            <Link to="/book">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-darknavy px-6 py-2.5 rounded-full font-bold text-sm shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-shadow"
              >
                Book Now
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-lightblue hover:text-cream p-2 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-darknavy border-b border-lightblue/20 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col space-y-4">
              <Link to="/" className={`text-sm font-medium block px-3 py-2 rounded-md ${location.pathname === '/' ? 'bg-mutedblue/50 text-cream' : 'text-lightblue hover:bg-mutedblue/30'} transition-colors`}>Home</Link>
              <a href="#features" className="text-sm font-medium text-lightblue block px-3 py-2 rounded-md hover:bg-mutedblue/30 transition-colors">Features</a>
              <a href="#testimonials" className="text-sm font-medium text-lightblue block px-3 py-2 rounded-md hover:bg-mutedblue/30 transition-colors">Testimonials</a>
              <Link to="/admin" className="text-sm font-medium text-lightblue block px-3 py-2 rounded-md hover:bg-mutedblue/30 transition-colors">Admin Login</Link>
              <Link to="/book" className="pt-2">
                <button className="w-full bg-cream text-darknavy px-6 py-3 rounded-full font-bold text-sm shadow-[0_0_15px_rgba(234,224,207,0.3)]">
                  Book Now
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
