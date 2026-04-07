import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Lock, User, ShieldAlert } from 'lucide-react';
import axios from 'axios';

export default function AdminLogin({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post('/api/admin/login', { username, password });
      if (res.data.token) {
        localStorage.setItem('admin_token', res.data.token);
        onLoginSuccess();
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Network error. Is the server running?");
      }
    } finally {
      setLoading(false);
    }
  };

  const shakeVariants = {
    shake: {
      x: [0, -10, 10, -10, 10, 0],
      transition: { duration: 0.4 }
    }
  };

  return (
    <div className="relative min-h-[100dvh] bg-darknavy flex p-4 overflow-x-hidden overflow-y-auto font-sans">
      
      {/* Animated Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-fuchsia-600/10 rounded-full mix-blend-screen filter blur-[120px] animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md m-auto glass-card rounded-3xl p-8 sm:p-10"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-lightblue/10 mb-4 shadow-xl">
             <Activity className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-2xl font-black text-cream tracking-tight">
            Admin Portal
          </h1>
          <p className="text-lightblue mt-2 text-sm">Sign in to manage appointments & leads.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          
          <AnimatePresence>
            {error && (
              <motion.div 
                variants={shakeVariants}
                animate="shake"
                initial={{ opacity: 0, height: 0 }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3"
              >
                <ShieldAlert className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div className="text-red-400 text-sm font-medium">{error}</div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
             <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lightblue/70" />
            <input 
              type="text" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-darknavy border border-lightblue/20 text-cream placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-lightblue transition-all font-medium"
              placeholder="Username" 
            />
          </div>

          <div className="relative">
             <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lightblue/70" />
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-darknavy border border-lightblue/20 text-cream placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-lightblue transition-all font-medium"
              placeholder="Password" 
            />
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 rounded-xl text-sm font-bold text-cream bg-indigo-600 hover:bg-indigo-500 transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] disabled:opacity-70 flex justify-center items-center"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Authenticating...
                </span>
              ) : 'Secure Login'}
            </button>
          </div>
        </form>
        
        <div className="mt-8 text-center border-t border-lightblue/10 pt-6">
           <p className="text-xs text-lightblue/70 flex items-center justify-center gap-1.5 focus:outline-none">
             <Lock className="w-3 h-3" /> Encrypted Connection
           </p>
        </div>
      </motion.div>
    </div>
  );
}
