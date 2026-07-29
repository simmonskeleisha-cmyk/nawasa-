import React from 'react';
import { Droplet, Phone, Mail, MapPin, Heart, ShieldCheck } from 'lucide-react';
import { NAWASA_MOTTO, NAWASA_CONTACTS } from '../data/nawasaKnowledge';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenReportOutage: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onScrollToSection,
  onOpenReportOutage,
}) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Column 1: Brand & Motto */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#0678ff] flex items-center justify-center text-white shadow-md">
                <Droplet className="w-6 h-6 fill-white" />
              </div>
              <div>
                <span className="font-subhead text-xl font-extrabold text-white tracking-tight">
                  NAWASA
                </span>
                <p className="text-[11px] text-slate-400 font-medium">
                  National Water & Sewerage Authority
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 italic">
              "{NAWASA_MOTTO}"
            </p>

            <p className="text-xs text-slate-400 leading-relaxed">
              Serving Grenada, Carriacou, and Petite Martinique with safe drinking water and sustainable sewerage infrastructure under WHO standards.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-subhead font-bold text-white text-sm uppercase tracking-wider">
              Customer Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onScrollToSection('chat')}
                  className="hover:text-[#0678ff] transition-colors cursor-pointer"
                >
                  AI Virtual Assistant Chat
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('estimator')}
                  className="hover:text-[#0678ff] transition-colors cursor-pointer"
                >
                  Water Bill Estimator Tool
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('meter-guide')}
                  className="hover:text-[#0678ff] transition-colors cursor-pointer"
                >
                  Meter Dial Reading & Leak Test
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenReportOutage}
                  className="hover:text-[#fe8b02] text-[#fe8b02] font-semibold transition-colors cursor-pointer"
                >
                  Report Burst Pipe / Water Outage
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('offices')}
                  className="hover:text-[#0678ff] transition-colors cursor-pointer"
                >
                  Cash Offices & Operating Hours
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Cashier Hours */}
          <div className="space-y-3">
            <h4 className="font-subhead font-bold text-white text-sm uppercase tracking-wider">
              Main Office & Hours
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0678ff] shrink-0 mt-0.5" />
                <span>The Carenage, St. George's, Grenada</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#4a8ae0] shrink-0" />
                <a href={`mailto:${NAWASA_CONTACTS.email}`} className="hover:underline text-slate-300">
                  {NAWASA_CONTACTS.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#fe8b02] shrink-0" />
                <span>WhatsApp: {NAWASA_CONTACTS.whatsapp[0]}</span>
              </p>
              <div className="pt-2 text-[11px] text-slate-400 border-t border-slate-800">
                <span className="block font-bold text-slate-300">Main Cashier Hours:</span>
                Monday to Friday: 7:30 AM – 3:00 PM
              </div>
            </div>
          </div>

          {/* Column 4: Emergency Hotline */}
          <div className="space-y-3">
            <h4 className="font-subhead font-bold text-white text-sm uppercase tracking-wider">
              24/7 Water Emergency
            </h4>
            <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-2">
              <span className="text-[11px] text-slate-400 block font-medium">
                Dispatch & Pipe Break Reporting:
              </span>
              <a
                href={`tel:${NAWASA_CONTACTS.mainOfficePhone}`}
                className="text-base font-extrabold text-[#fe8b02] block hover:underline"
              >
                +1 (473) 440-2155
              </a>
              <p className="text-[10px] text-slate-400">
                Operated under statutory mandate Act #25 of 1990 by the Government of Grenada.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>
            © {new Date().getFullYear()} National Water & Sewerage Authority (NAWASA). All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[11px]">
            <button onClick={() => onScrollToSection('core-values')} className="hover:text-slate-300">
              Core Values
            </button>
            <button onClick={() => onScrollToSection('offices')} className="hover:text-slate-300">
              Offices
            </button>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400 font-semibold">Government of Grenada Statutory Body</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
