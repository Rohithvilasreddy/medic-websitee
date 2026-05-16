"use client";

import { motion } from "framer-motion";
import { FlaskConical, Droplets, Factory, Coffee, Zap, ShieldPlus } from "lucide-react";

const industries = [
  {
    icon: <FlaskConical size={32} />,
    title: "Pharmaceutical Plants",
    desc: "Monitor WFI and purified water systems with 21 CFR Part 11 compliant data integrity."
  },
  {
    icon: <Droplets size={32} />,
    title: "RO & EDI Systems",
    desc: "Track membrane health, differential pressure, and predict filter replacements automatically."
  },
  {
    icon: <ShieldPlus size={32} />,
    title: "Water Treatment",
    desc: "Analyze pH, conductivity, and ORP trends in real-time across municipal and industrial sites."
  },
  {
    icon: <Factory size={32} />,
    title: "Manufacturing",
    desc: "Centralize data from disparate machines and legacy PLCs into one unified dashboard."
  },
  {
    icon: <Coffee size={32} />,
    title: "Food & Beverage",
    desc: "Ensure CIP (Clean-In-Place) compliance with automated reporting and anomaly detection."
  },
  {
    icon: <Zap size={32} />,
    title: "Industrial Utilities",
    desc: "Optimize boiler, chiller, and compressor energy consumption using AI forecasting."
  }
];

export default function IndustriesSection() {
  return (
    <section className="py-24 bg-[#050a15] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-6 text-white"
            >
              Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-[#3a506b]">Critical Industries</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 text-lg"
            >
              Medic is engineered for environments where downtime is not an option and water quality is paramount.
            </motion.p>
          </div>
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="mt-6 md:mt-0"
          >
            <a href="/solutions" className="text-[#00d2ff] hover:text-white flex items-center gap-2 font-medium transition-colors">
              Explore All Solutions <span className="text-xl">→</span>
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0b132b] p-8 rounded-2xl border border-[#3a506b]/40 hover:border-[#00d2ff]/50 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-all text-[#00d2ff]">
                {ind.icon}
              </div>
              <div className="w-12 h-12 bg-[#1c2541] rounded-lg flex items-center justify-center text-[#00d2ff] mb-6 shadow-lg border border-[#3a506b]">
                {ind.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{ind.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{ind.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
