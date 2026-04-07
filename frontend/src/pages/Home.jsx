import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Star, Users, CalendarDays, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-darknavy min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            AppointMate 2.0 is live
          </motion.div>
          
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="text-5xl md:text-7xl font-black text-cream tracking-tight mb-8 leading-tight">
            Smarter Bookings. <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lightblue via-purple-400 to-fuchsia-400">
              Happier Customers.
            </span>
          </motion.h1>
          
          <motion.p initial="hidden" animate="visible" variants={fadeUp} className="text-lg md:text-xl text-lightblue max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop losing leads to manual processes. Automate your scheduling, manage customer relationships, and grow your revenue with our premium platform.
          </motion.p>
          
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/book">
              <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-cream font-bold text-lg shadow-[0_0_30px_rgba(79,70,229,0.4)] transition-all hover:scale-105 flex items-center justify-center gap-2">
                Book an Appointment <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-mutedblue/20 border-y border-lightblue/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">Everything you need to grow</h2>
            <p className="text-lightblue max-w-2xl mx-auto">Powerful features wrapped in an incredibly beautiful, easy-to-use interface.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { icon: <CalendarDays className="w-6 h-6 text-indigo-400"/>, title: "Frictionless Scheduling", desc: "Allow clients to book their own appointments online 24/7 without back-and-forth emails." },
              { icon: <Users className="w-6 h-6 text-purple-400"/>, title: "Lead Management", desc: "Capture leads and convert them effortlessly using our integrated dashboard tracking." },
              { icon: <BarChart3 className="w-6 h-6 text-fuchsia-400"/>, title: "Revenue Insights", desc: "Understand your growth with clear metrics on bookings, attendance, and conversion rates." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-darknavy/50 backdrop-blur-sm p-8 rounded-3xl border border-lightblue/20 hover:border-indigo-500/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-darknavy border border-lightblue/10 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-cream mb-3">{feature.title}</h3>
                <p className="text-lightblue leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-cream mb-6 leading-tight">Trusted by hundreds of professionals.</h2>
              <p className="text-lightblue text-lg mb-8">Our platform has completely transformed how clinics and centers operate, increasing attendance rates by up to 30%.</p>
              
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`w-10 h-10 rounded-full border-2 border-slate-950 bg-mutedblue flex justify-center items-center text-xs text-cream`}>P{i}</div>
                  ))}
                </div>
                <div className="text-sm text-lightblue">
                  <div className="flex text-amber-400 mb-1"><Star fill="currentColor" className="w-4 h-4"/><Star fill="currentColor" className="w-4 h-4"/><Star fill="currentColor" className="w-4 h-4"/><Star fill="currentColor" className="w-4 h-4"/><Star fill="currentColor" className="w-4 h-4"/></div>
                  4.9/5 from 500+ reviews
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-mutedblue to-lightblue blur-3xl opacity-20 rounded-full"></div>
              <div className="bg-darknavy/80 backdrop-blur-xl p-8 rounded-3xl border border-lightblue/20 relative z-10">
                <div className="flex text-amber-400 mb-6"><Star fill="currentColor" className="w-5 h-5"/><Star fill="currentColor" className="w-5 h-5"/><Star fill="currentColor" className="w-5 h-5"/><Star fill="currentColor" className="w-5 h-5"/><Star fill="currentColor" className="w-5 h-5"/></div>
                <p className="text-xl text-cream italic mb-6 leading-relaxed">"Switching to AppointMate was the best decision for my clinic. The sheer smoothness of the UI is incredible, and we've practically eliminated no-shows."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-lightblue to-mutedblue"></div>
                  <div>
                    <div className="text-cream font-bold">Dr. Emily Chen</div>
                    <div className="text-lightblue text-sm">Lead Therapist, Wellness Co.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
