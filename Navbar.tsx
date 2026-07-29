import React, { useState } from 'react';
import { Droplet, Phone, MessageSquare, AlertTriangle, Menu, X, Clock, HelpCircle, MapPin, Calculator } from 'lucide-react';
import { ConstructionHelmetIcon } from './ConstructionHelmetIcon';
import { NAWASA_MOTTO, NAWASA_CONTACTS } from '../data/nawasaKnowledge';

interface NavbarProps {
  onOpenNotifications: () => void;
  onOpenReportOutage: () => void;
  onOpenSchedule: () => void;
  onScrollToSection: (sectionId: string) => void;
  notificationCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenNotifications,
  onOpenReportOutage,
  onOpenSchedule,
  onScrollToSection,
  notificationCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-xs">
      {/* Top Bar with Emergency Contacts and Motto */}
      <div className="bg-gradient-to-r from-[#0678ff] to-[#4a8ae0] text-white py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Motto in small text */}
          <div className="flex items-center gap-2 font-medium tracking-wide">
            <span className="inline-block w-2 h-2 rounded-full bg-[#fe8b02] animate-pulse"></span>
            <span className="text-white/90 italic">"{NAWASA_MOTTO}"</span>
          </div>

          <div className="flex items-center gap-4 text-white/90">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-200" />
              Cash Offices: 7:30 AM – 3:00 PM (Main) | 8:00 AM – 3:00 PM (Sub)
            </span>
            <a
              href={`https://wa.me/14734055245`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-amber-200 transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#fe8b02]" />
              WhatsApp: {NAWASA_CONTACTS.whatsapp[0]}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          {/* Logo & Branding */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onScrollToSection('hero')}
          >
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0678ff] to-[#4a8ae0] flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Droplet className="w-6 h-6 fill-white text-white animate-wave" />
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-[#fe8b02] rounded-full border-2 border-white"></div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-subhead text-xl font-extrabold text-slate-900 tracking-tight">
                  NAWASA
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-[#0678ff] px-2 py-0.5 rounded-full border border-blue-200">
                  Grenada
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                National Water & Sewerage Authority
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
            <button
              onClick={() => onScrollToSection('chat')}
              className="hover:text-[#0678ff] transition-colors flex items-center gap-1.5 py-1"
            >
              <MessageSquare className="w-4 h-4 text-[#0678ff]" />
              AI Assistant
            </button>
            <button
              onClick={() => onScrollToSection('estimator')}
              className="hover:text-[#0678ff] transition-colors flex items-center gap-1.5 py-1"
            >
              <Calculator className="w-4 h-4 text-[#4a8ae0]" />
              Bill Estimator
            </button>
            <button
              onClick={() => onScrollToSection('meter-guide')}
              className="hover:text-[#0678ff] transition-colors flex items-center gap-1.5 py-1"
            >
              <Droplet className="w-4 h-4 text-[#0678ff]" />
              Meter & Leaks
            </button>
            <button
              onClick={() => onScrollToSection('offices')}
              className="hover:text-[#0678ff] transition-colors flex items-center gap-1.5 py-1"
            >
              <MapPin className="w-4 h-4 text-[#4a8ae0]" />
              Offices & Hours
            </button>
            <button
              onClick={() => onScrollToSection('core-values')}
              className="hover:text-[#0678ff] transition-colors flex items-center gap-1.5 py-1"
            >
              <HelpCircle className="w-4 h-4 text-slate-400" />
              Core Values
            </button>
          </nav>

          {/* CTA Buttons & Helmet Notification Icon */}
          <div className="flex items-center gap-3">
            {/* Construction Safety Helmet Notification Icon (#0678ff) */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#0678ff] border border-blue-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0678ff]/40"
              title="Active Maintenance & Outage Alerts"
              aria-label="Maintenance Alerts"
            >
              <ConstructionHelmetIcon size={22} color="#0678ff" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 bg-[#fe8b02] text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-xs border-2 border-white animate-pulse">
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Report Outage CTA Button in #fe8b02 accent */}
            <button
              onClick={onOpenReportOutage}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#fe8b02] hover:bg-[#e07a00] text-white font-semibold text-xs shadow-md shadow-orange-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Report Outage</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-slate-100 flex flex-col gap-2 pb-2">
            <button
              onClick={() => {
                onScrollToSection('chat');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 text-slate-700 font-medium text-sm text-left"
            >
              <MessageSquare className="w-4 h-4 text-[#0678ff]" />
              AI Customer Assistant
            </button>
            <button
              onClick={() => {
                onScrollToSection('estimator');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 text-slate-700 font-medium text-sm text-left"
            >
              <Calculator className="w-4 h-4 text-[#4a8ae0]" />
              Bill Estimator Tool
            </button>
            <button
              onClick={() => {
                onScrollToSection('meter-guide');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 text-slate-700 font-medium text-sm text-left"
            >
              <Droplet className="w-4 h-4 text-[#0678ff]" />
              Meter Dial & Leak Test
            </button>
            <button
              onClick={() => {
                onScrollToSection('offices');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 text-slate-700 font-medium text-sm text-left"
            >
              <MapPin className="w-4 h-4 text-[#4a8ae0]" />
              Offices & Hours Directory
            </button>
            <button
              onClick={() => {
                onScrollToSection('core-values');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 text-slate-700 font-medium text-sm text-left"
            >
              <HelpCircle className="w-4 h-4 text-slate-400" />
              Core Values & Mission
            </button>

            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenReportOutage();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#fe8b02] text-white font-semibold text-xs shadow-xs"
              >
                <AlertTriangle className="w-4 h-4" />
                Report Burst Pipe / Water Outage
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
