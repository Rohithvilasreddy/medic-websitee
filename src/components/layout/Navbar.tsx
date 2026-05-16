"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Activity } from "lucide-react";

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
            <Link
              href="/contact"
              className="px-5 py-2 rounded-md bg-[#0b132b] border border-[#00d2ff]/50 text-[#00d2ff] hover:bg-[#00d2ff]/10 transition-all font-medium glow-border"
            >
              Request Demo
            </Link>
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
