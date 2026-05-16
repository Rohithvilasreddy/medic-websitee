"use client";

import { motion } from "framer-motion";
import { XCircle, AlertCircle, FileWarning, Database, Clock, Link2Off, Share2 } from "lucide-react";

const challenges = [
  {
    icon: <Link2Off className="text-red-400" />,
    title: "Siloed Protocols",
    desc: "Proprietary PLC protocols (S7, Ethernet/IP) make it nearly impossible to centralize data without expensive gateways."
  },
  {
    icon: <FileWarning className="text-red-400" />,
    title: "Manual Entry Errors",
    desc: "Reliance on operator logbooks and manual Excel entry leads to data integrity gaps in pharma compliance."
  },
  {
    icon: <Clock className="text-red-400" />,
    title: "Extraction Latency",
    desc: "Legacy SCADA systems often lack real-time APIs, causing significant delays in data-driven decision making."
  },
  {
    icon: <Database className="text-red-400" />,
    title: "No Unified Historian",
    desc: "Fragmented databases across different plant sections prevent a holistic view of utility consumption."
  },
  {
    icon: <AlertCircle className="text-red-400" />,
    title: "Maintenance Gaps",
    desc: "Without predictive analytics, maintenance is either reactive or based on static timers, wasting resources."
  },
  {
    icon: <Share2 className="text-red-400" />,
    title: "Data Fragmentation",
    desc: "Machine data trapped in local HMIs cannot be leveraged for enterprise-level AI forecasting."
  }
];

const protocols = [
  "Siemens S7", "OPC UA", "Modbus TCP", "Ethernet/IP", "MQTT", "Profinet", "BACnet"
];

export default function ChallengesSection() {
  return (
    <section className="py-24 bg-[#050a15] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">
              Why Industrial Data Collection <br />
              <span className="text-red-400 italic">Is Difficult</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              Traditional manufacturing environments are filled with "dark data" trapped inside legacy PLCs and isolated SCADA networks. Medic removes these barriers.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {protocols.map((p, i) => (
                <div key={i} className="px-4 py-2 rounded-full bg-[#1c2541] border border-[#3a506b] text-xs font-mono text-gray-300">
                  {p}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {challenges.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-[#0b132b] border border-red-900/20 hover:border-red-500/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
