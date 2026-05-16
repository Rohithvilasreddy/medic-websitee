"use client";

import { motion } from "framer-motion";
import { Cpu, Server, Database, Activity, Wifi, ShieldCheck, Zap } from "lucide-react";

export default function ArchitectureSection() {
  return (
    <section className="py-24 bg-[#0b132b] relative border-y border-[#3a506b]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 text-white"
          >
            Industrial Data <span className="text-[#00d2ff]">Architecture Flow</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            From field sensors to AI dashboards, see how data moves securely in real-time across the Medic platform.
          </motion.p>
        </div>

        <div className="relative mt-20 max-w-5xl mx-auto">
          {/* Animated connection lines (Background) */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-[#1c2541] -translate-y-1/2 hidden md:block">
             <div className="h-full bg-gradient-to-r from-transparent via-[#00d2ff] to-transparent w-1/3 animate-[slide_3s_linear_infinite]"></div>
          </div>

          <style jsx>{`
            @keyframes slide {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(300%); }
            }
          `}</style>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {/* Step 1: Sensors */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-full bg-[#050a15] border-2 border-[#3a506b] flex items-center justify-center relative shadow-[0_0_15px_rgba(58,80,107,0.5)]">
                <Wifi size={36} className="text-gray-300" />
                <div className="absolute -bottom-2 -right-2 bg-green-500 w-4 h-4 rounded-full border-2 border-[#050a15]"></div>
              </div>
              <h3 className="mt-6 text-lg font-bold text-white">Field Sensors</h3>
              <p className="text-sm text-gray-400 text-center mt-2">Level, Pressure, Flow, Conductivity</p>
            </motion.div>

            {/* Step 2: PLC / SCADA */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center mt-8 md:mt-0"
            >
              <div className="w-24 h-24 rounded-lg bg-[#050a15] border-2 border-[#00d2ff] flex items-center justify-center relative shadow-[0_0_20px_rgba(0,210,255,0.2)]">
                <Cpu size={40} className="text-[#00d2ff]" />
                <div className="absolute -top-3 px-2 py-1 bg-[#1c2541] text-xs font-mono rounded text-[#00d2ff] border border-[#00d2ff]/30">Real-Time</div>
              </div>
              <h3 className="mt-6 text-lg font-bold text-white">PLC / SCADA</h3>
              <p className="text-sm text-gray-400 text-center mt-2">Siemens, Allen Bradley, Wonderware</p>
            </motion.div>

            {/* Step 3: Gateway */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center mt-8 md:mt-0"
            >
              <div className="w-28 h-28 rounded-xl bg-gradient-to-br from-[#00d2ff]/20 to-[#1c2541] border border-[#00d2ff] flex items-center justify-center relative shadow-[0_0_30px_rgba(0,210,255,0.3)]">
                <Server size={44} className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                <div className="absolute -right-3 -top-3 bg-[#050a15] p-1.5 rounded-full border border-[#3a506b]"><ShieldCheck size={16} className="text-green-400" /></div>
              </div>
              <h3 className="mt-6 text-lg font-bold text-white">Edge Gateway</h3>
              <p className="text-sm text-[#00d2ff] font-mono text-center mt-2">OPC UA / MQTT</p>
            </motion.div>

            {/* Step 4: Database */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex flex-col items-center mt-8 md:mt-0"
            >
              <div className="w-24 h-24 rounded-lg bg-[#050a15] border-2 border-[#3a506b] flex items-center justify-center relative shadow-[0_0_15px_rgba(58,80,107,0.5)]">
                <Database size={40} className="text-gray-300" />
                <div className="absolute -top-3 px-2 py-1 bg-[#1c2541] text-xs font-mono rounded text-gray-300 border border-[#3a506b]">Scalable</div>
              </div>
              <h3 className="mt-6 text-lg font-bold text-white">Historian DB</h3>
              <p className="text-sm text-gray-400 text-center mt-2">InfluxDB, SQL Server, Timescale</p>
            </motion.div>

            {/* Step 5: Dashboard */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="flex flex-col items-center mt-8 md:mt-0"
            >
              <div className="w-24 h-24 rounded-xl bg-[#050a15] border-2 border-[#00d2ff] flex items-center justify-center relative shadow-[0_0_25px_rgba(0,210,255,0.4)] overflow-hidden">
                <div className="absolute inset-0 bg-[#00d2ff]/10 animate-pulse"></div>
                <Activity size={40} className="text-[#00d2ff] z-10" />
                <div className="absolute -right-3 -top-3 bg-[#050a15] p-1.5 rounded-full border border-[#00d2ff]"><Zap size={16} className="text-yellow-400" /></div>
              </div>
              <h3 className="mt-6 text-lg font-bold text-white">AI Dashboard</h3>
              <p className="text-sm text-gray-400 text-center mt-2">Prediction, Alerts, Power BI</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
