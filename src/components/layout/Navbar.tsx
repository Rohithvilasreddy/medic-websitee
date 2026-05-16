"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Activity } from "lucide-react";
import { toast } from "sonner";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#050a15]/80 backdrop-blur-md border-b border-[#3a506b]/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
              className="text-[#00d2ff]"
            >
              <Activity size={28} />
            </motion.div>
            <span className="text-xl font-bold tracking-wider text-white glow-text">
              MEDIC
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-[#00d2ff] transition-colors text-sm font-medium">Home</Link>
            <Link href="/solutions" className="text-gray-300 hover:text-[#00d2ff] transition-colors text-sm font-medium">Solutions</Link>
            <Link href="/dashboard" className="text-gray-300 hover:text-[#00d2ff] transition-colors text-sm font-medium">Dashboard</Link>
            <Link href="/about" className="text-gray-300 hover:text-[#00d2ff] transition-colors text-sm font-medium">About</Link>
            <Link href="/contact" className="text-gray-300 hover:text-[#00d2ff] transition-colors text-sm font-medium">Contact</Link>
            <button
              onClick={() => toast.success("Request sent! Our team will contact you shortly.")}
              className="px-5 py-2 rounded-md bg-[#0b132b] border border-[#00d2ff]/50 text-[#00d2ff] hover:bg-[#00d2ff]/10 transition-all font-medium glow-border"
            >
              Request Demo
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Live Data Ticker */}
        <div className="hidden md:flex mt-3 py-1 border-t border-[#3a506b]/20 items-center overflow-hidden">
          <div className="flex items-center gap-2 px-3 border-r border-[#3a506b]/30 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-tighter">Live Feeds</span>
          </div>
          <div className="flex gap-8 px-4 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
            {[
              { tag: "RO_PUMP_1", val: "145.2 m3/h" },
              { tag: "TANK_LEVEL", val: "84.2%" },
              { tag: "COND_OUT", val: "1.12 uS/cm" },
              { tag: "PRESS_FEED", val: "4.82 bar" },
              { tag: "EDI_VOLT", val: "42.5 V" },
              { tag: "UV_INTENSITY", val: "98%" },
              { tag: "FLOW_TOTAL", val: "14502 m3" },
              { tag: "TEMP_FEED", val: "24.5 C" },
            ].map((feed, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-gray-400">{feed.tag}:</span>
                <span className="text-[10px] font-mono text-[#00d2ff] font-bold">{feed.val}</span>
              </div>
            ))}
          </div>
        </div>
        <style jsx>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-[#050a15] border-b border-[#3a506b]/30"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-[#00d2ff] hover:bg-[#0b132b] rounded-md">Home</Link>
            <Link href="/solutions" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-[#00d2ff] hover:bg-[#0b132b] rounded-md">Solutions</Link>
            <Link href="/dashboard" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-[#00d2ff] hover:bg-[#0b132b] rounded-md">Dashboard</Link>
            <Link href="/about" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-[#00d2ff] hover:bg-[#0b132b] rounded-md">About</Link>
            <Link href="/contact" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-[#00d2ff] hover:bg-[#0b132b] rounded-md">Contact</Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
