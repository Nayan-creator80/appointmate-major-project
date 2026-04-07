import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { Sparkles, Calendar, Clock, User, Mail, Phone, CheckCircle2 } from 'lucide-react';

export default function PublicBooking() {
  const { register, handleSubmit, reset } = useForm();
  const [status, setStatus] = useState('idle');

  const onSubmit = async (data) => {
    setStatus('loading');
    try {
      await axios.post('/api/appointments', data);
      setStatus('success');
      reset();
      setTimeout(() => setStatus('idle'), 4000);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const formVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <div className="relative min-h-[100dvh] bg-darknavy flex items-center justify-center px-4 pt-24 pb-12 overflow-x-hidden overflow-y-auto font-sans">
      
      {/* Animated Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-indigo-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-fuchsia-600/20 rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <motion.div 
        initial="hidden"
        animate="visible"
        variants={formVariants}
        className="relative z-10 w-full max-w-lg glass-card rounded-3xl p-8 sm:p-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-mutedblue to-lightblue mb-4 shadow-lg shadow-lightblue/30">
            <Sparkles className="w-8 h-8 text-cream" />
          </div>
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight">
            Book Appointment
          </h1>
          <p className="text-lightblue mt-2 text-sm">Experience premium service. Secure your spot today.</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {status === 'success' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-8 p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex flex-col items-center justify-center text-center"
            >
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-2" />
              <div className="text-emerald-300 font-medium">Booking Confirmed!</div>
              <div className="text-emerald-400/70 text-sm mt-1">We've received your request and will see you soon.</div>
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm flex items-center justify-center"
            >
              An error occurred. Please try again later.
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <motion.div variants={itemVariants} className="relative">
             <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lightblue" />
            <input 
              {...register("name", { required: true })}
              type="text" 
              className="w-full pl-12 pr-4 py-3.5 rounded-xl glass-input"
              placeholder="Full Name" 
            />
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lightblue" />
              <input 
                {...register("email", { required: true })}
                type="email" 
                className="w-full pl-12 pr-4 py-3.5 rounded-xl glass-input" 
                placeholder="Email Address" 
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lightblue" />
              <input 
                {...register("phone")}
                type="tel" 
                className="w-full pl-12 pr-4 py-3.5 rounded-xl glass-input" 
                placeholder="Phone Number" 
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <select 
              {...register("service", { required: true })}
              className="w-full px-4 py-3.5 rounded-xl glass-input appearance-none text-cream/80"
            >
              <option value="" className="bg-darknavy text-lightblue">Select Service Required...</option>
              <option value="consultation" className="bg-darknavy text-cream">Initial Consultation</option>
              <option value="followup" className="bg-darknavy text-cream">Follow-up Session</option>
              <option value="coaching" className="bg-darknavy text-cream">1-on-1 Coaching</option>
            </select>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-5">
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lightblue" />
              <input 
                {...register("date", { required: true })}
                type="date" 
                className="w-full pl-12 pr-4 py-3.5 rounded-xl glass-input text-cream/80" 
              />
            </div>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lightblue" />
              <input 
                {...register("time", { required: true })}
                type="time" 
                className="w-full pl-12 pr-4 py-3.5 rounded-xl glass-input text-cream/80" 
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="pt-4">
            <button 
              type="submit" 
              disabled={status === 'loading'}
              className="group relative w-full flex justify-center py-4 px-4 border border-transparent rounded-xl text-sm font-bold text-cream bg-indigo-600 hover:bg-indigo-500 overflow-hidden transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] disabled:opacity-70"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              {status === 'loading' ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Processing...
                </span>
              ) : 'Confirm Appointment'}
            </button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
}
