"use client";

import { motion } from "framer-motion";
import { Share2, ArrowRight, Server, Cpu, Database, Activity } from "lucide-react";

export default function MQTTBridgeSection() {
  return (
    <section className="py-24 bg-[#050a15] relative overflow-hidden border-t border-[#3a506b]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00d2ff]/10 border border-[#00d2ff]/30 mb-6">
              <Share2 size={14} className="text-[#00d2ff]" />
              <span className="text-xs font-bold text-[#00d2ff] uppercase tracking-widest">MQTT Architecture</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
              The <span className="text-[#00d2ff]">MQTT Bridge</span>: Retrieving Data from SCADA
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              MQTT acts as the universal translator between the factory floor and the cloud. By using a Publish/Subscribe model, we decouple data sources from consumers, ensuring scalable real-time retrieval from any PLC or SCADA system.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Edge Extraction", desc: "Our gateway polls machine tags (OPC UA/Modbus) and publishes them as MQTT topics instantly." },
                { title: "Decoupled Retrieval", desc: "SCADA systems and AI models subscribe to specific topics, receiving only the data they need." },
                { title: "State Persistence", desc: "Retained messages ensure that new subscribers immediately get the last known state of every machine." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-[#00d2ff]/20 flex items-center justify-center border border-[#00d2ff]/40">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00d2ff]"></div>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual Diagram */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative p-8 rounded-3xl bg-[#0b132b] border border-[#3a506b]/40 glass-panel">
              <div className="flex flex-col gap-12 relative">
                
                {/* Layer 1: Machines */}
                <div className="flex justify-between items-center bg-[#1c2541]/50 p-4 rounded-xl border border-[#3a506b]/30">
                  <div className="flex items-center gap-3">
                    <Cpu className="text-[#00d2ff]" size={20} />
                    <span className="text-xs font-mono text-white">PLC / MACHINE LAYER</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#00d2ff] animate-ping"></div>
                    <div className="w-2 h-2 rounded-full bg-[#00d2ff]"></div>
                  </div>
                </div>

                {/* Arrow Flow 1 */}
                <div className="flex justify-center -my-6">
                  <div className="flex flex-col items-center">
                    <div className="text-[10px] font-mono text-[#00d2ff] mb-1 px-2 py-0.5 bg-[#1c2541] rounded border border-[#00d2ff]/30">PUBLISH</div>
                    <div className="w-px h-12 bg-gradient-to-b from-[#00d2ff] to-transparent"></div>
                  </div>
                </div>

                {/* Layer 2: MQTT Broker */}
                <div className="flex flex-col items-center py-8 bg-[#050a15] rounded-2xl border-2 border-[#00d2ff]/50 shadow-[0_0_30px_rgba(0,210,255,0.2)] relative">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                  <Server className="text-white mb-2 relative z-10" size={32} />
                  <span className="text-sm font-bold text-white relative z-10 tracking-widest uppercase">MQTT Broker</span>
                  <div className="mt-3 flex gap-4 relative z-10">
                    <div className="px-2 py-1 bg-[#1c2541] text-[10px] font-mono text-gray-400 rounded">Topic: /pharma/press</div>
                    <div className="px-2 py-1 bg-[#1c2541] text-[10px] font-mono text-gray-400 rounded">Topic: /pharma/flow</div>
                  </div>
                </div>

                {/* Arrow Flow 2 */}
                <div className="flex justify-center -my-6">
                  <div className="flex flex-col items-center">
                    <div className="w-px h-12 bg-gradient-to-t from-[#00d2ff] to-transparent"></div>
                    <div className="text-[10px] font-mono text-[#00d2ff] mt-1 px-2 py-0.5 bg-[#1c2541] rounded border border-[#00d2ff]/30">SUBSCRIBE</div>
                  </div>
                </div>

                {/* Layer 3: Consumers */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#1c2541]/50 p-4 rounded-xl border border-[#3a506b]/30 flex items-center gap-3">
                    <Activity className="text-[#00d2ff]" size={16} />
                    <span className="text-[10px] font-mono text-white">SCADA SYSTEM</span>
                  </div>
                  <div className="bg-[#1c2541]/50 p-4 rounded-xl border border-[#3a506b]/30 flex items-center gap-3">
                    <Database className="text-[#00d2ff]" size={16} />
                    <span className="text-[10px] font-mono text-white">AI ANALYTICS</span>
                  </div>
                </div>

              </div>
              
              {/* Particle Decoration */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#00d2ff]/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#3a506b]/10 rounded-full blur-3xl"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
