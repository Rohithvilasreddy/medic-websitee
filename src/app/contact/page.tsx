"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  return (
    <div className="bg-[#050a15] min-h-screen">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-extrabold text-white mb-6"
            >
              Get in <span className="text-[#00d2ff]">Touch</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 max-w-2xl mx-auto text-xl"
            >
              Schedule a demo or request a custom integration plan for your industrial facility.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div>
                <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-[#1c2541] rounded-2xl flex items-center justify-center text-[#00d2ff] border border-[#3a506b]">
                      <Mail size={24} />
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm uppercase font-bold tracking-wider">Email Us</div>
                      <div className="text-white text-lg">info@medic-ai.com</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-[#1c2541] rounded-2xl flex items-center justify-center text-[#00d2ff] border border-[#3a506b]">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm uppercase font-bold tracking-wider">Call Us</div>
                      <div className="text-white text-lg">+1 (234) 567-890</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-[#1c2541] rounded-2xl flex items-center justify-center text-[#00d2ff] border border-[#3a506b]">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm uppercase font-bold tracking-wider">Visit Us</div>
                      <div className="text-white text-lg">123 Industrial Way, Tech Park, CA</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-[#0b132b] border border-[#3a506b]/40 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 text-[#00d2ff] group-hover:rotate-12 transition-transform">
                  <MessageSquare size={120} />
                </div>
                <h4 className="text-xl font-bold text-white mb-4">Support Available 24/7</h4>
                <p className="text-gray-400 mb-6">Our technical engineers are always ready to help with your SCADA or PLC integration challenges.</p>
                <button className="px-6 py-2 bg-[#1c2541] text-[#00d2ff] rounded-lg border border-[#00d2ff]/30 font-bold hover:bg-[#00d2ff]/10 transition-all">
                  Open Support Ticket
                </button>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#0b132b] p-8 md:p-12 rounded-3xl border border-[#3a506b]/40 glass-panel"
            >
              <form 
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success("Message sent successfully! We'll be in touch.");
                  (e.target as HTMLFormElement).reset();
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-[#050a15] border border-[#3a506b] rounded-xl px-4 py-4 text-white focus:border-[#00d2ff] outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Company</label>
                    <input type="text" placeholder="Pharma Corp" className="w-full bg-[#050a15] border border-[#3a506b] rounded-xl px-4 py-4 text-white focus:border-[#00d2ff] outline-none transition-all" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                    <input type="email" placeholder="john@company.com" className="w-full bg-[#050a15] border border-[#3a506b] rounded-xl px-4 py-4 text-white focus:border-[#00d2ff] outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Phone Number</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-[#050a15] border border-[#3a506b] rounded-xl px-4 py-4 text-white focus:border-[#00d2ff] outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Your Requirement</label>
                  <textarea rows={4} placeholder="Tell us about your project..." className="w-full bg-[#050a15] border border-[#3a506b] rounded-xl px-4 py-4 text-white focus:border-[#00d2ff] outline-none transition-all resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-5 bg-[#00d2ff] text-[#050a15] rounded-xl font-extrabold text-lg flex items-center justify-center gap-2 hover:bg-white transition-all shadow-[0_0_20px_rgba(0,210,255,0.4)]">
                  Schedule Demo <Send size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
