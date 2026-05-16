"use client";

import { motion } from "framer-motion";
import { Server, Cpu, Database, BrainCircuit, Activity, LineChart, ShieldCheck, Zap } from "lucide-react";
import { toast } from "sonner";

const solutions = [
  {
    title: "SCADA Integration",
    icon: <Activity className="text-[#00d2ff]" size={40} />,
    description: "Extract real-time data from existing SCADA systems (Wonderware, WinCC, Ignition) without disrupting critical plant operations.",
    features: ["Bi-directional communication", "Tag-level filtering", "Low latency streaming"]
  },
  {
    title: "PLC Connectivity",
    icon: <Cpu className="text-[#00d2ff]" size={40} />,
    description: "Direct connectivity to industrial PLCs including Siemens S7, Allen Bradley Logix, and Modbus-compatible controllers.",
    features: ["S7 Protocol support", "Ethernet/IP integration", "Modbus TCP/RTU gateway"]
  },
  {
    title: "Historian Setup",
    icon: <Database className="text-[#00d2ff]" size={40} />,
    description: "Implement high-performance time-series databases for long-term storage and sub-second querying of industrial telemetry.",
    features: ["InfluxDB & TimescaleDB", "Data retention policies", "High availability clusters"]
  },
  {
    title: "AI Analytics",
    icon: <BrainCircuit className="text-[#00d2ff]" size={40} />,
    description: "Custom machine learning models trained on your historical data to identify patterns and optimize production yields.",
    features: ["Anomaly detection", "Root cause analysis", "Automated labeling"]
  },
  {
    title: "Predictive Maintenance",
    icon: <ShieldCheck className="text-[#00d2ff]" size={40} />,
    description: "Predict equipment failures like pump cavitation or motor overheating before they cause costly downtime.",
    features: ["Vibration analysis", "Temperature forecasting", "Remaining Useful Life (RUL)"]
  },
  {
    title: "Utility Consumption Forecasting",
    icon: <Zap className="text-[#00d2ff]" size={40} />,
    description: "Optimize water and energy usage in pharma utilities (RO, EDI, WFI) with precise demand forecasting.",
    features: ["Load profiling", "Peak shaving alerts", "Cost optimization"]
  }
];

export default function SolutionsPage() {
  return (
    <div className="bg-[#050a15] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden border-b border-[#3a506b]/20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#00d2ff]/5 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6"
          >
            Industrial <span className="text-[#00d2ff]">Intelligence Solutions</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-3xl mx-auto text-xl"
          >
            Tailored technology stacks for the pharmaceutical and water treatment industries. From edge to AI.
          </motion.p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#0b132b] p-8 rounded-2xl border border-[#3a506b]/40 glass-panel hover:border-[#00d2ff]/50 transition-all group"
              >
                <div className="mb-6 bg-[#1c2541] w-16 h-16 rounded-xl flex items-center justify-center border border-[#3a506b] group-hover:scale-110 transition-transform">
                  {solution.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{solution.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {solution.description}
                </p>
                <ul className="space-y-3">
                  {solution.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00d2ff]"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-[#0b132b] border-t border-[#3a506b]/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Ready to transform your factory floor?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => toast.success("Workshop request sent! We'll coordinate a date.")}
              className="px-8 py-4 bg-[#00d2ff] text-[#050a15] rounded-lg font-bold hover:bg-white transition-all shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            >
              Schedule a Technical Workshop
            </button>
            <button 
              onClick={() => toast.promise(new Promise(res => setTimeout(res, 800)), { loading: 'Fetching latest whitepaper...', success: 'Download started!', error: 'Download failed' })}
              className="px-8 py-4 bg-transparent text-white border border-[#3a506b] rounded-lg font-bold hover:border-[#00d2ff] transition-all"
            >
              Download Architecture Whitepaper
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
