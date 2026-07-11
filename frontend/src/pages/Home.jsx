import React, { useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Shield, Zap, RefreshCw, BarChart, ChevronRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
};

const Home = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);
  return (
    <div className="gradient-bg min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-6">
            Introducing ResolveFlow 1.0
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 max-w-4xl mx-auto"
        >
          Fast, Transparent & Intelligent <br />
          <span className="gradient-text">Complaint Resolution</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10"
        >
          Submit issues, track real-time resolution pipelines, and experience streamlined support workflows with our premium ticketing pipeline.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center space-x-4 mb-20"
        >
          <Link
            to="/register"
            className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3.5 rounded-xl font-semibold shadow-lg shadow-indigo-600/35 hover:shadow-indigo-600/50 transition-all duration-300"
          >
            Get Started Free
            <ChevronRight className="w-4 h-4 ml-2" />
          </Link>
          <Link
            to="/about"
            className="bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 px-6 py-3.5 rounded-xl font-semibold border border-slate-800 transition duration-300"
          >
            Learn More
          </Link>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Engineered for Seamless Support</h2>
          <p className="text-slate-500 mt-2">Everything you need to track and resolve tickets in one dashboard</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 border border-indigo-500/20 group-hover:scale-110 transition duration-300">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-200 mb-2">Real-Time Updates</h3>
            <p className="text-sm text-slate-400">
              Monitor the exact phase of your complaint as Admins update tickets in real time. No guessing or status latency.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 mb-6 border border-teal-500/20 group-hover:scale-110 transition duration-300">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-200 mb-2">Role-Based Access</h3>
            <p className="text-sm text-slate-400">
              Separate viewports and dashboards for clients and system admins, keeping interfaces personalized.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 border border-indigo-500/20 group-hover:scale-110 transition duration-300">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-200 mb-2">Detailed Status Pipelines</h3>
            <p className="text-sm text-slate-400">
              Complaints flow seamlessly from Pending, to In-Progress, and finally to Resolved with complete tracking.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Social Proof */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center border-t border-slate-900/60">
        <h3 className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-8">Trusted by Modern Operations Teams</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center opacity-60">
          <div className="text-xl font-bold text-slate-400">StripeFlow</div>
          <div className="text-xl font-bold text-slate-400">Vertex Cloud</div>
          <div className="text-xl font-bold text-slate-400">AeroLogic</div>
          <div className="text-xl font-bold text-slate-400">NextGen</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
