import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getComplaints, createComplaint, updateComplaintStatus, getStats } from '../services/complaintService';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus,
  Send,
  Loader2,
  Filter,
  Check,
  ChevronDown,
  User as UserIcon,
  MessageSquare
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState({ Total: 0, Pending: 0, 'In-Progress': 0, Resolved: 0 });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [form, setForm] = useState({ title: '', category: 'Technical', description: '', urgency: 'Medium' });
  const [formSuccess, setFormSuccess] = useState(false);

  // Admin Actions State
  const [updatingId, setUpdatingId] = useState(null);
  const [adminStatus, setAdminStatus] = useState('Pending');
  const [adminRemarks, setAdminRemarks] = useState('');

  // Tab State
  const [activeTab, setActiveTab] = useState('view'); // 'view' or 'submit' (for users)

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getComplaints();
      setComplaints(data);
      const statsData = await getStats();
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createComplaint(form);
      setFormSuccess(true);
      setForm({ title: '', category: 'Technical', description: '', urgency: 'Medium' });
      fetchData();
      setTimeout(() => {
        setFormSuccess(false);
        setActiveTab('view');
      }, 2000);
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusUpdate = async (id) => {
    try {
      await updateComplaintStatus(id, { status: adminStatus, remarks: adminRemarks });
      setUpdatingId(null);
      setAdminRemarks('');
      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  // Status badge style helper
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-red-500/10 text-red-400 border border-red-500/20';
      case 'In-Progress':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'Resolved':
        return 'bg-green-500/10 text-green-400 border border-green-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
    }
  };

  // Urgency badge style helper
  const getUrgencyBadge = (urgency) => {
    switch (urgency) {
      case 'Low':
        return 'bg-slate-800 text-slate-400';
      case 'Medium':
        return 'bg-indigo-950 text-indigo-400';
      case 'High':
        return 'bg-orange-950 text-orange-400';
      case 'Critical':
        return 'bg-rose-950 text-red-400 animate-pulse';
      default:
        return 'bg-slate-800 text-slate-400';
    }
  };

  return (
    <div className="gradient-bg min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Dashboard</h1>
            <p className="text-slate-400 mt-1">
              Welcome back, <span className="font-semibold text-slate-200">{user?.name}</span> ({user?.role})
            </p>
          </div>
          {user?.role === 'User' && (
            <div className="flex space-x-2 bg-slate-900/60 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('view')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  activeTab === 'view' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                My Complaints
              </button>
              <button
                onClick={() => setActiveTab('submit')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center space-x-1.5 ${
                  activeTab === 'submit' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>Submit Complaint</span>
              </button>
            </div>
          )}
        </div>

        {/* KPI Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Total Complaints', val: stats.Total, icon: FileText, color: 'text-indigo-400 bg-indigo-500/10' },
            { label: 'Pending', val: stats.Pending, icon: AlertTriangle, color: 'text-red-400 bg-red-500/10' },
            { label: 'In-Progress', val: stats['In-Progress'], icon: Clock, color: 'text-amber-400 bg-amber-500/10' },
            { label: 'Resolved', val: stats.Resolved, icon: CheckCircle, color: 'text-green-400 bg-green-500/10' },
          ].map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 rounded-2xl flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{card.label}</p>
                <h3 className="text-3xl font-extrabold text-slate-100 mt-2">{card.val}</h3>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
                <card.icon className="w-6 h-6" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Sections */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === 'submit' && user?.role === 'User' ? (
              <motion.div
                key="submit-form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="max-w-2xl mx-auto glass-panel p-8 rounded-3xl"
              >
                <h2 className="text-2xl font-bold mb-6">Lodge a New Complaint</h2>
                {formSuccess ? (
                  <div className="text-center py-10">
                    <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 flex items-center justify-center mx-auto mb-4">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100">Submitted Successfully!</h3>
                    <p className="text-slate-400 text-sm mt-1">Your routing ticket was generated successfully.</p>
                  </div>
                ) : (
                  <form onSubmit={handleCreate} className="space-y-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Complaint Title</label>
                      <input
                        type="text"
                        required
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition duration-200"
                        placeholder="e.g. Server downtime during deployment"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Category</label>
                        <select
                          value={form.category}
                          onChange={(e) => setForm({ ...form, category: e.target.value })}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition duration-200"
                        >
                          <option>Technical</option>
                          <option>Billing</option>
                          <option>Service Quality</option>
                          <option>Product Issue</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Urgency Level</label>
                        <select
                          value={form.urgency}
                          onChange={(e) => setForm({ ...form, urgency: e.target.value })}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition duration-200"
                        >
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                          <option>Critical</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</label>
                      <textarea
                        required
                        rows="5"
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition duration-200"
                        placeholder="Describe your concern in details..."
                      ></textarea>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center space-x-2 transition duration-200 disabled:opacity-50"
                    >
                      {submitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <span>Submit Ticket</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="list-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {complaints.length === 0 ? (
                  <div className="glass-panel p-12 rounded-3xl text-center">
                    <p className="text-slate-400">No complaints registered yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6">
                    {complaints.map((item, index) => (
                      <motion.div
                        key={item._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="glass-panel p-6 rounded-2xl border border-slate-800/80 flex flex-col md:flex-row justify-between gap-6"
                      >
                        <div className="space-y-3 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusBadge(item.status)}`}>
                              {item.status}
                            </span>
                            <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium uppercase tracking-wider ${getUrgencyBadge(item.urgency)}`}>
                              {item.urgency} Urgency
                            </span>
                            <span className="text-xs text-slate-500">
                              Category: <span className="font-semibold text-slate-400">{item.category}</span>
                            </span>
                          </div>

                          <h3 className="text-xl font-bold text-slate-100">{item.title}</h3>
                          <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                          
                          {/* Admin Details metadata */}
                          {user?.role === 'Admin' && item.user && (
                            <div className="pt-2 flex items-center space-x-2 text-xs text-slate-400 border-t border-slate-900 mt-2">
                              <UserIcon className="w-3.5 h-3.5" />
                              <span className="font-medium text-slate-300">{item.user.name}</span>
                              <span className="text-slate-600">|</span>
                              <span>{item.user.email}</span>
                            </div>
                          )}

                          {/* Remarks */}
                          {item.remarks && (
                            <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-4 mt-3 flex items-start space-x-3">
                              <MessageSquare className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                              <div>
                                <p className="text-xs font-semibold text-slate-500">Official Remarks</p>
                                <p className="text-sm text-slate-300 mt-1 leading-relaxed">{item.remarks}</p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Admin Action Control Area */}
                        {user?.role === 'Admin' && (
                          <div className="flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-900 pt-4 md:pt-0 md:pl-6 shrink-0 min-w-[200px]">
                            {updatingId === item._id ? (
                              <div className="space-y-4">
                                <div>
                                  <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Set Status</label>
                                  <select
                                    value={adminStatus}
                                    onChange={(e) => setAdminStatus(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none"
                                  >
                                    <option>Pending</option>
                                    <option>In-Progress</option>
                                    <option>Resolved</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Remarks</label>
                                  <textarea
                                    value={adminRemarks}
                                    onChange={(e) => setAdminRemarks(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 focus:outline-none"
                                    rows="2"
                                    placeholder="Add resolution details..."
                                  ></textarea>
                                </div>
                                <div className="flex space-x-2">
                                  <button
                                    onClick={() => handleStatusUpdate(item._id)}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-1.5 px-3 rounded-lg text-xs transition"
                                  >
                                    Save
                                  </button>
                                  <button
                                    onClick={() => setUpdatingId(null)}
                                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-1.5 px-3 rounded-lg text-xs transition"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <button
                                onClick={() => {
                                  setUpdatingId(item._id);
                                  setAdminStatus(item.status);
                                  setAdminRemarks(item.remarks || '');
                                }}
                                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-semibold py-2 px-4 rounded-xl text-xs flex items-center justify-center space-x-1.5 transition"
                              >
                                <span>Update Action</span>
                                <ChevronDown className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
