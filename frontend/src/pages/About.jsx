import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, Heart, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="gradient-bg min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-extrabold mb-4">Our Mission</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We are dedicated to building transparent, accessible, and fast resolution systems to bridge the communication gap between users and administrations.
          </p>
        </motion.div>

        {/* Narrative Flow */}
        <div className="space-y-12">
          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0 border border-indigo-500/20">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-200 mb-2">1. Secure Lodging</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Users can lodge issues within seconds, specifying urgency levels and clear categories. Tickets are stored with end-to-end auditability.
              </p>
            </div>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 shrink-0 border border-teal-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-200 mb-2">2. Immediate Admin Routing</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Admins receive new issues on their centralized dashboards immediately. They analyze requirements and transition status phases transparently.
              </p>
            </div>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0 border border-indigo-500/20">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-200 mb-2">3. Collaborative Resolution</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Resolution remarks are appended directly to the ticket record. Clients can see exactly how their issue was addressed.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
