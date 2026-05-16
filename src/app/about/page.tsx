"use client";

import { motion } from "framer-motion";
import { Users, Target, Shield, Globe, Award, Rocket } from "lucide-react";

const stats = [
  { label: "PLCs Connected", value: "5,000+" },
  { label: "Data Points/Sec", value: "1.2M" },
  { label: "Countries", value: "24" },
  { label: "Pharma Clients", value: "150+" },
];

export default function AboutPage() {
  return (
    <div className="bg-[#050a15] min-h-screen">
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-7xl font-extrabold text-white mb-8"
          >
            Pioneering <span className="text-[#00d2ff]">Industry 4.0</span> for Pharma
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-3xl mx-auto text-xl leading-relaxed"
          >
            Medic was founded to bridge the gap between legacy industrial automation and modern artificial intelligence. We empower pharmaceutical manufacturers to achieve 100% water quality compliance and utility optimization.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-[#0b132b] border-y border-[#3a506b]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-5xl font-bold text-[#00d2ff] mb-2">{stat.value}</div>
                <div className="text-gray-500 uppercase tracking-widest text-xs font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Our Mission</h2>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                To provide the world's most reliable and secure industrial intelligence platform, specifically engineered for critical water treatment and pharmaceutical utility systems.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="p-2 bg-[#1c2541] rounded-lg text-[#00d2ff] h-fit"><Shield size={24} /></div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Uncompromising Security</h4>
                    <p className="text-gray-500 text-sm">Industrial-grade encryption and on-premise deployment options for complete data sovereignty.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="p-2 bg-[#1c2541] rounded-lg text-[#00d2ff] h-fit"><Target size={24} /></div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Precision Analytics</h4>
                    <p className="text-gray-500 text-sm">AI models with 99.8% accuracy in detecting anomalies and forecasting utility demand.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden border border-[#3a506b]/50 shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" 
                alt="Industrial Automation" 
                className="w-full h-full object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050a15] to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
