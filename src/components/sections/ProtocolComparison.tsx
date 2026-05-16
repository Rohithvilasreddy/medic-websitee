"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Network, LayoutGrid } from "lucide-react";

const protocols = [
  {
    title: "MQTT",
    icon: <Zap className="text-[#00d2ff]" />,
    features: ["Lightweight & Efficient", "Pub/Sub Architecture", "Sub-100ms Latency", "Built-in Encryption"],
    desc: "The gold standard for IoT streaming. Perfect for high-frequency sensor data and cloud synchronization."
  },
  {
    title: "OPC UA",
    icon: <Shield className="text-[#00d2ff]" />,
    features: ["Secure machine access", "Standard Interoperability", "Object-oriented models", "Firewall friendly"],
    desc: "Enterprise-grade protocol for secure communication between disparate machines and server layers."
  },
  {
    title: "Modbus TCP",
    icon: <Network className="text-[#00d2ff]" />,
    features: ["Legacy compatibility", "Simple register mapping", "Industry universal", "Reliable polling"],
    desc: "Essential for connecting with older PLC hardware and instrumentation that lacks modern APIs."
  }
];

export default function ProtocolComparison() {
  return (
    <section className="py-24 bg-[#0b132b] relative border-y border-[#3a506b]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Why <span className="text-[#00d2ff]">MQTT + OPC UA?</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Modern industrial intelligence requires a combination of protocols to ensure security, speed, and legacy compatibility.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {protocols.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#050a15] p-8 rounded-3xl border border-[#3a506b]/40 glass-panel hover:border-[#00d2ff]/50 transition-all group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#1c2541] rounded-xl flex items-center justify-center border border-[#3a506b] group-hover:scale-110 transition-transform">
                  {p.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">{p.title}</h3>
              </div>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                {p.desc}
              </p>
              <ul className="space-y-4">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00d2ff]"></div>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
