"use client";

import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, AlertTriangle, Droplet, ArrowUpRight, ArrowDownRight } from "lucide-react";

const mockData = [
  { time: '00:00', flow: 120, pressure: 4.2 },
  { time: '04:00', flow: 132, pressure: 4.5 },
  { time: '08:00', flow: 180, pressure: 5.1 },
  { time: '12:00', flow: 210, pressure: 5.8 },
  { time: '16:00', flow: 190, pressure: 5.4 },
  { time: '20:00', flow: 145, pressure: 4.8 },
  { time: '24:00', flow: 125, pressure: 4.3 },
];

export default function DashboardPreviewSection() {
  return (
    <section className="py-24 bg-[#0b132b] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#00d2ff]/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c2541] border border-[#3a506b] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#00d2ff] animate-pulse"></span>
              <span className="text-xs font-medium text-[#00d2ff] uppercase tracking-wider">Live Demo</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
              AI-Powered <span className="text-[#00d2ff]">Industrial Forecasting</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Experience the power of real-time monitoring combined with predictive machine learning. Anticipate failures before they happen and optimize utility usage dynamically.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                "Water usage prediction algorithms",
                "Pump failure anomaly detection",
                "Automated compliance reporting",
                "Real-time OPC UA tag streaming"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <div className="bg-[#1c2541] p-1 rounded border border-[#3a506b]">
                    <svg className="w-4 h-4 text-[#00d2ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            
            <a href="/dashboard" className="inline-flex items-center gap-2 text-white bg-[#00d2ff]/20 hover:bg-[#00d2ff]/30 border border-[#00d2ff]/50 px-6 py-3 rounded-lg font-medium transition-all group">
              Explore Live Dashboard
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
            </a>
          </motion.div>

          {/* Dashboard UI Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-2/3 w-full"
          >
            <div className="bg-[#050a15] border border-[#3a506b]/50 rounded-2xl shadow-2xl overflow-hidden glass-panel">
              {/* Header */}
              <div className="flex justify-between items-center px-6 py-4 border-b border-[#3a506b]/50 bg-[#0b132b]">
                <div className="flex items-center gap-3">
                  <Activity className="text-[#00d2ff]" size={20} />
                  <span className="font-semibold text-white">Main RO Plant Overview</span>
                </div>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs font-mono border border-green-500/30">System Normal</span>
                </div>
              </div>

              <div className="p-6">
                {/* KPI Cards */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-[#0b132b] p-4 rounded-xl border border-[#3a506b]/30">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-gray-400 text-xs uppercase tracking-wider">Feed Flow</span>
                      <Droplet size={14} className="text-[#00d2ff]" />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">145.2 <span className="text-sm font-normal text-gray-500">m³/h</span></div>
                    <div className="flex items-center text-xs text-green-400 gap-1">
                      <ArrowUpRight size={12} /> +2.4% vs avg
                    </div>
                  </div>
                  
                  <div className="bg-[#0b132b] p-4 rounded-xl border border-[#3a506b]/30">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-gray-400 text-xs uppercase tracking-wider">Pressure</span>
                      <Activity size={14} className="text-[#00d2ff]" />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">4.8 <span className="text-sm font-normal text-gray-500">bar</span></div>
                    <div className="flex items-center text-xs text-red-400 gap-1">
                      <ArrowDownRight size={12} /> -0.5% vs avg
                    </div>
                  </div>

                  <div className="bg-[#1c2541] p-4 rounded-xl border border-red-500/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-red-500/5 animate-pulse"></div>
                    <div className="flex justify-between items-start mb-2 relative z-10">
                      <span className="text-gray-300 text-xs uppercase tracking-wider">AI Alert</span>
                      <AlertTriangle size={14} className="text-red-400" />
                    </div>
                    <div className="text-sm font-bold text-white mb-1 relative z-10">Pump P-102</div>
                    <div className="text-xs text-red-400 relative z-10">
                      Vibration anomaly detected
                    </div>
                  </div>
                </div>

                {/* Chart */}
                <div className="bg-[#0b132b] p-4 rounded-xl border border-[#3a506b]/30">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-sm font-semibold text-white">Flow vs Pressure Prediction</h3>
                    <div className="flex gap-2">
                      <span className="text-xs text-gray-400 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#00d2ff]"></div> Actual Flow</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#3a506b]"></div> AI Forecast</span>
                    </div>
                  </div>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={mockData}>
                        <defs>
                          <linearGradient id="colorFlow" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#00d2ff" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#00d2ff" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1c2541" vertical={false} />
                        <XAxis dataKey="time" stroke="#3a506b" fontSize={10} tickMargin={10} />
                        <YAxis yAxisId="left" stroke="#3a506b" fontSize={10} />
                        <YAxis yAxisId="right" orientation="right" stroke="#3a506b" fontSize={10} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0b132b', borderColor: '#3a506b', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff' }}
                        />
                        <Area yAxisId="left" type="monotone" dataKey="flow" stroke="#00d2ff" strokeWidth={2} fillOpacity={1} fill="url(#colorFlow)" />
                        <Line yAxisId="right" type="monotone" dataKey="pressure" stroke="#8884d8" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
