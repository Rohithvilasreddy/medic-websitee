"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Activity, Database, Cpu, Server } from "lucide-react";
import { toast } from "sonner";

export default function HeroSection() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-10">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-[#00d2ff]/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-[#3a506b]/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1c2541]/50 border border-[#3a506b] backdrop-blur-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-[#00d2ff] animate-ping"></span>
            <span className="text-sm font-medium text-[#00d2ff]">Platform v2.0 Live</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Real-Time PLC & SCADA Intelligence for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-[#3a506b] glow-text">Pharma Water Systems</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            Automatically collect machine-layer data, monitor utilities, and predict future consumption using AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <button
              onClick={() => toast.success("Scheduling your custom demo...")}
              className="w-full sm:w-auto px-8 py-4 bg-[#00d2ff] text-[#050a15] rounded-md font-bold text-lg hover:bg-white transition-all shadow-[0_0_20px_rgba(0,210,255,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] flex items-center justify-center gap-2 group"
            >
              Request Demo
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-4 bg-[#0b132b] text-white border border-[#3a506b] rounded-md font-bold text-lg hover:border-[#00d2ff] transition-all flex items-center justify-center gap-2 group glass-panel"
            >
              View Dashboard
              <Activity className="text-[#00d2ff] group-hover:animate-pulse" />
            </Link>
          </div>
        </motion.div>

        {/* 3D-like Dashboard/Industrial Visualization mockup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-20 relative mx-auto max-w-5xl perspective-1000"
        >
          <div className="relative rounded-xl border border-[#3a506b]/50 bg-[#050a15]/80 backdrop-blur-xl shadow-2xl overflow-hidden glass-panel transform rotate-x-12 hover:rotate-x-0 transition-transform duration-700 ease-out">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#3a506b]/50 bg-[#0b132b]">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-[#00d2ff]"></div>
              <div className="ml-4 text-xs text-gray-500 font-mono">medic-ai-gateway // active</div>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Mock Architecture Flow inside Dashboard */}
              <div className="col-span-1 md:col-span-3 flex justify-between items-center text-gray-400 p-4 border border-[#3a506b]/30 rounded-lg bg-[#0b132b]/50">
                <div className="flex flex-col items-center gap-2">
                  <div className="p-3 bg-[#1c2541] rounded-full border border-[#3a506b]"><Cpu size={24} className="text-[#00d2ff]"/></div>
                  <span className="text-xs font-mono">PLC S7-1500</span>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-[#3a506b] to-[#00d2ff] mx-4 relative overflow-hidden">
                  <div className="absolute top-0 bottom-0 left-0 w-1/4 bg-white/50 blur-sm animate-pulse" style={{ animationDuration: '2s', animationIterationCount: 'infinite' }}></div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="p-3 bg-[#1c2541] rounded-full border border-[#3a506b] glow-border"><Server size={24} className="text-[#00d2ff]"/></div>
                  <span className="text-xs font-mono text-[#00d2ff]">OPC UA / MQTT</span>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-[#00d2ff] to-[#3a506b] mx-4"></div>
                <div className="flex flex-col items-center gap-2">
                  <div className="p-3 bg-[#1c2541] rounded-full border border-[#3a506b]"><Database size={24} className="text-[#00d2ff]"/></div>
                  <span className="text-xs font-mono">InfluxDB</span>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-[#3a506b] to-[#00d2ff] mx-4"></div>
                <div className="flex flex-col items-center gap-2">
                  <div className="p-3 bg-[#1c2541] rounded-full border border-[#3a506b]"><Activity size={24} className="text-[#00d2ff]"/></div>
                  <span className="text-xs font-mono">AI Engine</span>
                </div>
              </div>
            </div>
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050a15] via-transparent to-transparent pointer-events-none"></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
