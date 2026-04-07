import React, { useState, useEffect } from 'react';
import { Calendar, Users, Phone, Search, Bell, Menu, Activity, Plus, Clock, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);

  // Compute unread/pending notifications
  const upcomingNotifications = appointments.filter(a => a.status === 'Pending');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/appointments');
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.patch(`http://localhost:5000/api/appointments/${id}`, { status: newStatus });
      fetchData(); // Reload data to show updated status
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      try {
        await axios.delete(`http://localhost:5000/api/appointments/${id}`);
        fetchData(); // Reload data
      } catch (err) {
        console.error("Failed to delete", err);
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const renderTabContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center py-20 text-slate-500">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
            Loading data...
          </div>
        </div>
      );
    }

    if (activeTab === 'dashboard') {
      return (
        <motion.div variants={itemVariants} className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/80 border-b border-white/5 text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-6 py-5 font-semibold">Client Details</th>
                  <th className="px-6 py-5 font-semibold">Service Type</th>
                  <th className="px-6 py-5 font-semibold">Schedule</th>
                  <th className="px-6 py-5 font-semibold">Status</th>
                  <th className="px-6 py-5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <AnimatePresence>
                  {appointments.length > 0 ? (
                    appointments.map((apt) => (
                      <motion.tr key={apt.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hover:bg-slate-800/40 transition-colors group">
                        <td className="px-6 py-5">
                          <div className="font-semibold text-white group-hover:text-indigo-300 transition-colors">{apt.name}</div>
                          <div className="text-sm text-slate-500 mt-0.5">{apt.email || apt.phone || 'No contact info'}</div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 capitalize">
                            {apt.service}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <div className="text-white font-medium">{apt.date}</div>
                          <div className="text-sm text-slate-500 flex items-center gap-1.5 mt-0.5">
                            <Clock className="w-3.5 h-3.5" />
                            {apt.time}
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border ${apt.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${apt.status === 'Confirmed' ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                            {apt.status}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex justify-end gap-2">
                            {apt.status === 'Pending' && (
                              <button onClick={() => handleStatusChange(apt.id, 'Confirmed')} className="text-emerald-400 hover:text-emerald-300 text-xs font-semibold px-2 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors">Confirm</button>
                            )}
                            {apt.status === 'Confirmed' && (
                              <button onClick={() => handleStatusChange(apt.id, 'Pending')} className="text-amber-400 hover:text-amber-300 text-xs font-semibold px-2 py-1 rounded bg-amber-500/10 hover:bg-amber-500/20 transition-colors">Mark Pending</button>
                            )}
                            <button onClick={() => handleDelete(apt.id)} className="text-red-400 hover:text-red-300 text-xs font-semibold px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20 transition-colors">Delete</button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-6 py-16 text-center text-slate-500">
                        <Calendar className="w-12 h-12 text-slate-700 mb-3 mx-auto" />
                        <span className="text-lg font-medium text-slate-400 block">No appointments yet</span>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>
      );
    }

    if (activeTab === 'leads') {
      const pendingLeads = appointments.filter(a => a.status !== 'Confirmed');
      return (
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pendingLeads.length > 0 ? pendingLeads.map(lead => (
            <div key={lead.id} className="bg-slate-900/50 backdrop-blur-md border border-amber-500/20 p-6 rounded-2xl hover:border-amber-500/50 transition-colors shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-amber-400 font-bold">
                  {lead.name.charAt(0)}
                </div>
                <span className="px-2 py-1 bg-amber-500/10 text-amber-400 text-xs font-bold rounded-lg border border-amber-500/20">Action Needed</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{lead.name}</h3>
              <p className="text-sm text-slate-400 mb-4 capitalize">Interested in: {lead.service}</p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-300"><Mail className="w-4 h-4 text-slate-500" /> {lead.email}</div>
                <div className="flex items-center gap-2 text-sm text-slate-300"><Phone className="w-4 h-4 text-slate-500" /> {lead.phone}</div>
              </div>
              <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors">
                Contact Lead
              </button>
            </div>
          )) : (
            <div className="col-span-full text-center py-20 text-slate-500">
              <Users className="w-12 h-12 text-slate-700 mb-3 mx-auto" />
              <p>No active leads remaining. Great job!</p>
            </div>
          )}
        </motion.div>
      );
    }

    if (activeTab === 'directory') {
      // Group by distinct email
      const uniqueCustomers = Array.from(new Map(appointments.map(item => [item.email, item])).values());
      return (
        <motion.div variants={itemVariants} className="bg-slate-900/50 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {uniqueCustomers.map(cust => (
              <div key={cust.id} className="p-4 border border-white/5 rounded-xl bg-slate-950/50 hover:bg-slate-800/50 transition-colors flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">
                  {cust.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-white font-bold truncate w-32">{cust.name}</div>
                  <div className="text-xs text-slate-400 truncate w-32">{cust.phone || cust.email}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col md:flex-row font-sans selection:bg-indigo-500/30">

      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-slate-900/40 border-r border-white/5 backdrop-blur-xl flex-shrink-0 relative overflow-hidden hidden md:flex md:flex-col">
        <div className="absolute top-0 left-0 w-full h-32 bg-indigo-500/10 blur-[50px] pointer-events-none"></div>
        <div className="p-8 relative">
          <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 flex items-center gap-3 tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Activity className="w-5 h-5 text-white" />
            </div>
            AppointMate
          </h2>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4 relative z-10">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-xl font-medium transition-all group ${activeTab === 'dashboard' ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400' : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'}`}>
            <Calendar className={`w-5 h-5 transition-transform ${activeTab === 'dashboard' ? 'scale-110' : 'group-hover:scale-110'}`} />
            Dashboard Overview
          </button>
          <button onClick={() => setActiveTab('leads')} className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-xl font-medium transition-all group ${activeTab === 'leads' ? 'bg-purple-500/10 border border-purple-500/20 text-purple-400' : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'}`}>
            <Users className={`w-5 h-5 transition-colors ${activeTab === 'leads' ? '' : 'group-hover:text-purple-400'}`} />
            Lead Management
          </button>
          <button onClick={() => setActiveTab('directory')} className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-xl font-medium transition-all group ${activeTab === 'directory' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'}`}>
            <Phone className={`w-5 h-5 transition-colors ${activeTab === 'directory' ? '' : 'group-hover:text-emerald-400'}`} />
            Customer Directory
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Topbar */}
        <header className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-lg border-b border-white/5 px-8 py-5 flex justify-between items-center">
          <div className="flex items-center gap-4 md:hidden">
            <button className="text-slate-400 hover:text-white transition-colors">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">AppointMate</h1>
          </div>

          <div className="hidden md:flex items-center text-sm font-medium text-slate-400">
            Welcome back, <span className="text-white ml-1">Nayan</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input type="text" placeholder="Quick search..." className="pl-11 pr-4 py-2.5 bg-slate-900 border border-white/10 rounded-full text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all placeholder-slate-600 text-white w-64" />
            </div>

            <button
              onClick={() => {
                localStorage.removeItem('admin_token');
                window.location.reload();
              }}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 border border-white/10 text-slate-300 hover:text-white hover:bg-red-500/20 hover:border-red-500/20 transition-all opacity-80 hover:opacity-100"
            >
              Sign Out
            </button>
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                onBlur={() => setTimeout(() => setShowNotifications(false), 200)}
                className="relative text-slate-400 hover:text-white transition-colors"
              >
                <Bell className="w-5 h-5" />
                {upcomingNotifications.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-indigo-500 rounded-full flex items-center justify-center text-[9px] font-bold text-white ring-4 ring-slate-950">
                    {upcomingNotifications.length}
                  </span>
                )}
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-4 w-80 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden py-2 z-50 origin-top-right"
                  >
                    <div className="px-4 py-3 border-b border-white/10 flex justify-between items-center bg-slate-900/50">
                       <h3 className="text-sm font-bold text-white">Notifications</h3>
                       <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full font-bold">{upcomingNotifications.length} New</span>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto">
                      {upcomingNotifications.length > 0 ? (
                        upcomingNotifications.map((notif, idx) => (
                          <div key={idx} className="px-4 py-3 hover:bg-slate-800/50 transition-colors border-b border-white/5 last:border-0 cursor-pointer">
                            <div className="text-sm text-slate-200">
                              <span className="font-bold text-white capitalize">{notif.name}</span> has requested a <span className="text-indigo-400">{notif.service}</span>.
                            </div>
                            <div className="text-xs text-slate-500 mt-1 flex items-center gap-1"><Activity className="w-3 h-3"/> Pending action required.</div>
                          </div>
                        ))
                      ) : (
                        <div className="px-4 py-8 text-center text-sm text-slate-500">
                           <Bell className="w-8 h-8 mx-auto mb-2 opacity-20" />
                           You're all caught up!
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-fuchsia-500 p-0.5 shadow-lg shadow-indigo-500/20 cursor-pointer hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-white">NS</span>
              </div>
            </div>
          </div>
        </header>

        <motion.div className="p-8" initial="hidden" animate="visible" variants={containerVariants}>
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
            <div>
              <motion.h1 variants={itemVariants} className="text-3xl font-bold text-white tracking-tight capitalize">
                {activeTab === 'dashboard' && 'Recent Appointments'}
                {activeTab === 'leads' && 'Lead Management Workflow'}
                {activeTab === 'directory' && 'Customer Directory'}
              </motion.h1>
              <motion.p variants={itemVariants} className="text-slate-400 mt-1">
                {activeTab === 'dashboard' && 'Review and manage your latest bookings.'}
                {activeTab === 'leads' && 'Convert pending inquiries into confirmed bookings.'}
                {activeTab === 'directory' && 'View your unique client database.'}
              </motion.p>
            </div>
            <motion.div variants={itemVariants}>
              <Link to="/book">
                <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2 text-sm hover:scale-105">
                  <Plus className="w-4 h-4" />
                  New Booking
                </button>
              </Link>
            </motion.div>
          </div>

          {/* Dynamic Tab Content */}
          {renderTabContent()}
        </motion.div>
      </main>
    </div>
  );
}
