import React from 'react';
import { X, AlertTriangle, Clock, MapPin, CheckCircle2, ShieldAlert } from 'lucide-react';
import { ConstructionHelmetIcon } from './ConstructionHelmetIcon';
import { CURRENT_SCHEDULED_NOTICES } from '../data/nawasaKnowledge';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReportOutage: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  onOpenReportOutage,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header with Construction Helmet Icon (#0678ff) */}
        <div className="bg-gradient-to-r from-[#0678ff] to-[#4a8ae0] p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-white border border-white/30">
              <ConstructionHelmetIcon size={24} color="#FFFFFF" />
            </div>
            <div>
              <h3 className="font-subhead font-bold text-lg text-white">
                Maintenance & Water Supply Alerts
              </h3>
              <p className="text-xs text-blue-100">
                Scheduled works & active pipe repairs across Grenada
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of active notices */}
        <div className="p-6 space-y-4 max-h-[480px] overflow-y-auto">
          {CURRENT_SCHEDULED_NOTICES.map((notice) => (
            <div
              key={notice.id}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative"
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  notice.status === 'Active'
                    ? 'bg-amber-100 text-[#fe8b02] border border-amber-300'
                    : 'bg-blue-100 text-[#0678ff] border border-blue-200'
                }`}>
                  {notice.status} • {notice.type.replace('_', ' ')}
                </span>
                <span className="text-xs font-bold text-slate-700">{notice.parish}</span>
              </div>

              <h4 className="font-bold text-slate-900 text-sm">
                {notice.title}
              </h4>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                <span className="flex items-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {notice.area}
                </span>
                <span className="flex items-center gap-1 font-semibold text-[#0678ff]">
                  <Clock className="w-3.5 h-3.5 text-[#0678ff]" />
                  {notice.date} ({notice.time})
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">
            Experiencing an unlisted burst pipe?
          </span>
          <button
            onClick={() => {
              onClose();
              onOpenReportOutage();
            }}
            className="px-4 py-2 rounded-xl bg-[#fe8b02] text-white font-bold text-xs shadow-xs hover:bg-[#e07a00] cursor-pointer"
          >
            Report Incident
          </button>
        </div>

      </div>
    </div>
  );
};
