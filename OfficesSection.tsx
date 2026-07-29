import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, MessageSquare, Building2, Search, ExternalLink } from 'lucide-react';
import { OFFICE_LOCATIONS, NAWASA_CONTACTS } from '../data/nawasaKnowledge';

export const OfficesSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedParish, setSelectedParish] = useState<string>('All');

  const filteredOffices = OFFICE_LOCATIONS.filter((office) => {
    const matchesSearch =
      office.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      office.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      office.parish.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesParish = selectedParish === 'All' || office.parish === selectedParish;
    return matchesSearch && matchesParish;
  });

  return (
    <section id="offices" className="py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0678ff] text-xs font-semibold mb-3">
            <Building2 className="w-3.5 h-3.5 text-[#0678ff]" />
            <span>Island-Wide Office Directory</span>
          </div>
          <h2 className="font-subhead text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            NAWASA Offices & Operating Hours
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Find cash counter operating hours, customer service centers, and direct contact numbers across Grenada.
          </p>
        </div>

        {/* Global Contacts Bar */}
        <div className="mb-8 p-6 rounded-3xl bg-gradient-to-r from-[#0678ff] to-[#4a8ae0] text-white shadow-lg shadow-blue-500/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xs text-blue-100 uppercase tracking-wider font-semibold block">Official Email</span>
                <a
                  href={`mailto:${NAWASA_CONTACTS.email}`}
                  className="text-sm font-bold text-white hover:underline"
                >
                  {NAWASA_CONTACTS.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30">
                <MessageSquare className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <span className="text-xs text-blue-100 uppercase tracking-wider font-semibold block">WhatsApp Support</span>
                <p className="text-xs font-bold text-white">
                  {NAWASA_CONTACTS.whatsapp.join(' / ')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xs text-blue-100 uppercase tracking-wider font-semibold block">Main Switchboard</span>
                <a
                  href={`tel:${NAWASA_CONTACTS.mainOfficePhone}`}
                  className="text-sm font-bold text-white hover:underline"
                >
                  {NAWASA_CONTACTS.mainOfficePhone}
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Directory Search & Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search office or parish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#0678ff] focus:bg-white rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-800 outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1">
            {['All', 'St. George', 'St. Andrew', 'St. John', 'St. Patrick', 'St. David'].map((p) => (
              <button
                key={p}
                onClick={() => setSelectedParish(p)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
                  selectedParish === p
                    ? 'bg-[#0678ff] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Office Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOffices.map((office, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-6 border transition-all hover:shadow-lg ${
                office.isMainOffice
                  ? 'bg-gradient-to-b from-blue-50/60 to-white border-blue-200 shadow-md shadow-blue-500/5'
                  : 'bg-white border-slate-200 hover:border-blue-200'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-100 text-[#0678ff] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                {office.isMainOffice && (
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#0678ff] text-white px-2.5 py-0.5 rounded-full shadow-2xs">
                    Main Head Office
                  </span>
                )}
              </div>

              <h3 className="font-subhead font-bold text-slate-900 text-base mb-1">
                {office.name}
              </h3>
              <p className="text-xs text-slate-500 mb-4 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{office.address}</span>
              </p>

              <div className="space-y-2.5 pt-3 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 text-[11px] uppercase font-bold block mb-0.5">
                    Cashier / Payment Counter
                  </span>
                  <span className="font-bold text-[#0678ff] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0678ff]" />
                    {office.cashOfficeHours}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 text-[11px] uppercase font-bold block mb-0.5">
                    General Office Operations
                  </span>
                  <span className="font-medium text-slate-700 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {office.generalHours}
                  </span>
                </div>

                {office.phone && (
                  <div className="pt-2">
                    <a
                      href={`tel:${office.phone}`}
                      className="inline-flex items-center gap-1.5 font-bold text-slate-800 hover:text-[#0678ff] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#fe8b02]" />
                      <span>{office.phone}</span>
                    </a>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
