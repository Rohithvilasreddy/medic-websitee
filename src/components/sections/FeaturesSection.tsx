"use client";

import { motion } from "framer-motion";
import { Activity, Network, Database, BrainCircuit, ShieldAlert, BarChart3, Cloud, ServerCog } from "lucide-react";

const features = [
  {
    icon: <Network size={32} />,
    title: "OPC UA Integration",
    description: "Seamlessly connect with modern industrial equipment and PLCs with secure, standardized communication protocols."
  },
  {
    icon: <Activity size={32} />,
    title: "MQTT Data Streaming",
    description: "Lightweight, real-time data streaming designed for IoT edge devices and low-bandwidth remote sites."
  },
  {
    icon: <ServerCog size={32} />,
    title: "Real-Time SCADA Monitoring",
    description: "Direct integration with existing SCADA systems to extract tags without disrupting plant operations."
  },
  {
    icon: <BrainCircuit size={32} />,
    title: "AI Prediction Engine",
    description: "Forecast utility consumption, predict pump failures, and optimize system efficiency with machine learning."
  },
  {
    icon: <Database size={32} />,
    title: "Historian Database Storage",
    description: "Enterprise-grade time-series databases (InfluxDB/SQL) for fast querying of millions of data points."
  },
  {
    icon: <ShieldAlert size={32} />,
    title: "Alarm & Fault Analytics",
    description: "Intelligent alert routing and root-cause analysis to reduce downtime in critical pharma water systems."
  },
  {
    icon: <BarChart3 size={32} />,
    title: "Power BI / Grafana Integration",
    description: "Export data to your favorite visualization tools or use our built-in customized dashboards."
  },
  {
    icon: <Cloud size={32} />,
    title: "Cloud & On-Premise",
    description: "Flexible deployment options to meet strict pharmaceutical data compliance and security regulations."
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-[#050a15] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 text-white"
          >
            One Unified <span className="text-[#00d2ff]">Industrial Intelligence</span> Platform
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            From edge connectivity to cloud analytics, Medic provides the complete infrastructure to transform your industrial data into actionable AI insights.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-xl bg-[#0b132b] border border-[#3a506b]/50 hover:border-[#00d2ff]/60 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,210,255,0.1)]"
            >
              <div className="w-14 h-14 rounded-lg bg-[#1c2541] flex items-center justify-center text-[#00d2ff] mb-6 group-hover:scale-110 group-hover:bg-[#00d2ff]/10 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
