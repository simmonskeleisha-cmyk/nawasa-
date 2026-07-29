import React from 'react';
import { MessageSquare, AlertTriangle, Calendar, Calculator, ShieldCheck, Droplet, Clock, ChevronRight } from 'lucide-react';
import { NAWASA_MISSION, NAWASA_MOTTO } from '../data/nawasaKnowledge';

interface HeroProps {
  onScrollToChat: () => void;
  onOpenReportOutage: () => void;
  onOpenSchedule: () => void;
  onScrollToEstimator: () => void;
}

export const HeroSection: React.FC<HeroProps> = ({
  onScrollToChat,
  onOpenReportOutage,
  onOpenSchedule,
  onScrollToEstimator,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-sky-50/40 pt-8 pb-16 border-b border-blue-100">
      {/* Light Water Motifs & Ripple Background Effects */}
      <div className="absolute top-12 left-10 w-96 h-96 rounded-full bg-[#4a8ae0]/10 blur-3xl pointer-events-none animate-ripple"></div>
      <div className="absolute bottom-5 right-10 w-80 h-80 rounded-full bg-[#0678ff]/10 blur-3xl pointer-events-none"></div>

      {/* Floating Water Bubbles Accent */}
      <div className="bubble w-6 h-6 left-[10%] bottom-[20%] animate-pulse" style={{ animationDuration: '7s' }}></div>
      <div className="bubble w-10 h-10 left-[85%] bottom-[40%] animate-pulse" style={{ animationDuration: '9s' }}></div>
      <div className="bubble w-4 h-4 left-[45%] bottom-[10%] animate-pulse" style={{ animationDuration: '6s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Main Hero Copy Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* National Authority Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-[#0678ff] text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#0678ff]" />
              <span>Official Public Water & Sewerage Authority of Grenada</span>
            </div>

            {/* Headline using Parlour Pro subhead font styling */}
            <h1 className="font-subhead text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Clean, Safe Water & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0678ff] to-[#4a8ae0]">
                Customer Excellence
              </span>{' '}
              for Grenada
            </h1>

            {/* Subtitle / Mission */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              Welcome to NAWASA's interactive customer care portal. Chat with our smart assistant for instant answers on bills, meter readings, disconnections, or submit urgent pipe burst reports.
            </p>

            {/* Motto Badge */}
            <div className="p-3.5 rounded-2xl bg-white border border-blue-100 shadow-xs flex items-center gap-3 max-w-xl">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0678ff] flex items-center justify-center shrink-0">
                <Droplet className="w-5 h-5 fill-[#0678ff]/20 text-[#0678ff]" />
              </div>
              <p className="text-xs text-slate-700 italic font-medium">
                "{NAWASA_MOTTO}" — Serving Grenada, Carriacou, & Petite Martinique.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* Chatbot CTA */}
              <button
                onClick={onScrollToChat}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#0678ff] hover:bg-[#0560cc] text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 text-white" />
                <span>Ask NAWASA AI Assistant</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>

              {/* Report Outage CTA (#fe8b02) */}
              <button
                onClick={onOpenReportOutage}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#fe8b02] hover:bg-[#e07a00] text-white font-semibold text-sm shadow-md shadow-orange-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Report Burst Pipe / Outage</span>
              </button>

              {/* Schedule Maintenance */}
              <button
                onClick={onOpenSchedule}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-sm shadow-xs transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#0678ff]" />
                <span>Schedule Maintenance</span>
              </button>
            </div>

            {/* SLA Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-blue-100/80">
              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-100">
                <span className="block font-bold text-slate-900 text-sm text-[#0678ff]">10 Working Days</span>
                <span className="text-[11px] text-slate-500">New Service Installation SLA</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-100">
                <span className="block font-bold text-slate-900 text-sm text-[#0678ff]">30 Distribution Outlets</span>
                <span className="text-[11px] text-slate-500">Plants, Boreholes & Desalination</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-100 col-span-2 sm:col-span-1">
                <span className="block font-bold text-slate-900 text-sm text-[#0678ff]">WHO Guidelines</span>
                <span className="text-[11px] text-slate-500">Water Quality Standard</span>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Portal Action Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-white/90 p-6 shadow-xl shadow-blue-500/10 border border-blue-100 backdrop-blur-md">
              {/* Header decorative water wave accent */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-[#0678ff]"></div>
                  <h2 className="font-subhead font-bold text-slate-900 text-base">
                    Quick Customer Services
                  </h2>
                </div>
                <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                  Online 24/7
                </span>
              </div>

              {/* Service Cards Grid */}
              <div className="space-y-3">
                <div
                  onClick={onScrollToChat}
                  className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-50/80 to-sky-50/50 hover:from-blue-100/80 hover:to-sky-100/80 border border-blue-100 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0678ff] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 text-sm group-hover:text-[#0678ff] transition-colors">
                        AI Customer Support Chat
                      </h3>
                      <p className="text-xs text-slate-500">Ask about bills, change of name, hours & reconnects</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>

                <div
                  onClick={onScrollToEstimator}
                  className="p-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-100 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0678ff] flex items-center justify-center shrink-0">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 text-sm group-hover:text-[#0678ff] transition-colors">
                        Water Bill Estimator
                      </h3>
                      <p className="text-xs text-slate-500">Calculate estimated monthly residential or commercial bills</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>

                <div
                  onClick={onOpenReportOutage}
                  className="p-3.5 rounded-2xl bg-amber-50/60 hover:bg-amber-100/60 border border-amber-200/60 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#fe8b02] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 text-sm group-hover:text-[#fe8b02] transition-colors">
                        Report Burst Pipe / Outage
                      </h3>
                      <p className="text-xs text-slate-600">Immediate logging with ticket reference number</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>

                <div
                  onClick={onOpenSchedule}
                  className="p-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-100 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#4a8ae0] flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 text-sm group-hover:text-[#0678ff] transition-colors">
                        Schedule Technician Request
                      </h3>
                      <p className="text-xs text-slate-500">Book new connection inspection, meter test or repair</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Emergency Hotline Footer */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0678ff]" />
                  24/7 Water Dispatch Center
                </span>
                <span className="font-bold text-slate-800">+1 (473) 440-2155</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
