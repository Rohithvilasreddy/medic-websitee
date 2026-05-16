"use client";

import { motion } from "framer-motion";
import { Terminal, Code, Cpu, Database, Share2, Activity, CheckCircle2 } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Connect PLCs",
    desc: "Configure edge gateways to communicate via S7, OPC UA, or Modbus.",
    code: `medic.connect({
  protocol: 's7',
  ip: '192.168.1.50',
  rack: 0,
  slot: 1
});`
  },
  {
    step: "02",
    title: "Collect Tags",
    desc: "Map industrial addresses to readable data points (Flow, Level, pH).",
    code: `medic.map_tags([
  'DB1.DBD0' -> 'FlowRate',
  'DB1.DBD4' -> 'TankLevel',
  'DB1.DBD8' -> 'Conductivity'
]);`
  },
  {
    step: "03",
    title: "Stream MQTT",
    desc: "Data is serialized and streamed to the broker with sub-100ms latency.",
    code: `medic.stream({
  topic: 'pharma/plant_a/ro_unit_1',
  qos: 1,
  retain: false
});`
  },
  {
    step: "04",
    title: "AI Inference",
    desc: "Run real-time anomaly detection models on the incoming stream.",
    code: `ai.predict(stream)
  .then(res => {
    if(res.anomaly > 0.85) 
      alert.trigger('pump_fail');
  });`
  }
];

export default function PipelineSection() {
  return (
    <section className="py-24 bg-[#050a15] border-t border-[#3a506b]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Technical <span className="text-[#00d2ff]">Data Pipeline</span></h2>
          <p className="text-gray-400 text-lg">Seamless integration from factory floor to cloud analytics in four steps.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          <div className="space-y-8">
            {steps.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 group"
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#1c2541] border border-[#3a506b] flex items-center justify-center text-sm font-bold text-[#00d2ff] group-hover:bg-[#00d2ff] group-hover:text-[#050a15] transition-all">
                    {item.step}
                  </div>
                  {i !== steps.length - 1 && <div className="w-px h-full bg-gradient-to-b from-[#3a506b] to-transparent mt-2"></div>}
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed max-w-md">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="sticky top-32">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-[#0b132b] border border-[#3a506b]/50 rounded-2xl overflow-hidden shadow-2xl glass-panel"
            >
              <div className="flex items-center justify-between px-6 py-3 border-b border-[#3a506b]/50 bg-[#1c2541]/50">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <Terminal size={12} /> medic_cli.log
                </div>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
                {steps.map((item, i) => (
                  <div key={i} className="mb-6 last:mb-0">
                    <div className="text-gray-500 mb-1 flex items-center gap-2 italic">
                      // Step {item.step}: {item.title}
                      <CheckCircle2 size={12} className="text-green-500/50" />
                    </div>
                    <pre className="text-[#00d2ff]">
                      <code>{item.code}</code>
                    </pre>
                  </div>
                ))}
                <div className="mt-8 pt-4 border-t border-[#3a506b]/30">
                  <span className="text-green-400">$</span> <span className="text-white animate-pulse">|</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
