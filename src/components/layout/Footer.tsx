import Link from "next/link";
import { Activity, Linkedin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050a15] border-t border-[#3a506b]/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="text-[#00d2ff]">
                <Activity size={24} />
              </div>
              <span className="text-xl font-bold tracking-wider text-white glow-text">
                MEDIC
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Real-time PLC & SCADA intelligence platform for pharmaceutical water systems and industrial utilities. Transform machine-layer data into AI-powered insights.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#00d2ff] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:contact@medic-ai.com" className="text-gray-400 hover:text-[#00d2ff] transition-colors">
                <Mail size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00d2ff] transition-colors">
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Platform</h3>
            <ul className="space-y-3">
              <li><Link href="/solutions" className="text-gray-400 hover:text-[#00d2ff] text-sm transition-colors">SCADA Integration</Link></li>
              <li><Link href="/solutions" className="text-gray-400 hover:text-[#00d2ff] text-sm transition-colors">PLC Connectivity</Link></li>
              <li><Link href="/dashboard" className="text-gray-400 hover:text-[#00d2ff] text-sm transition-colors">Live Dashboard</Link></li>
              <li><Link href="/solutions" className="text-gray-400 hover:text-[#00d2ff] text-sm transition-colors">AI Analytics</Link></li>
              <li><Link href="/solutions" className="text-gray-400 hover:text-[#00d2ff] text-sm transition-colors">Historian Setup</Link></li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Industries</h3>
            <ul className="space-y-3">
              <li><Link href="/solutions" className="text-gray-400 hover:text-[#00d2ff] text-sm transition-colors">Pharmaceutical Plants</Link></li>
              <li><Link href="/solutions" className="text-gray-400 hover:text-[#00d2ff] text-sm transition-colors">Water Treatment</Link></li>
              <li><Link href="/solutions" className="text-gray-400 hover:text-[#00d2ff] text-sm transition-colors">RO/EDI/WFI Systems</Link></li>
              <li><Link href="/solutions" className="text-gray-400 hover:text-[#00d2ff] text-sm transition-colors">Manufacturing</Link></li>
              <li><Link href="/solutions" className="text-gray-400 hover:text-[#00d2ff] text-sm transition-colors">Food & Beverage</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-[#00d2ff]" />
                <a href="mailto:info@medic-ai.com" className="hover:text-white transition-colors">info@medic-ai.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-[#00d2ff]" />
                <a href="tel:+1234567890" className="hover:text-white transition-colors">+1 (234) 567-890</a>
              </li>
              <li className="mt-4">
                <Link
                  href="/contact"
                  className="inline-block px-4 py-2 rounded border border-[#3a506b] hover:border-[#00d2ff] hover:text-[#00d2ff] transition-all"
                >
                  Request a Demo
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#3a506b]/30 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Medic Industrial Intelligence. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">API Docs</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
