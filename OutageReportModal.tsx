import React, { useState } from 'react';
import { X, AlertTriangle, Send, MapPin, Phone, User, CheckCircle2, FileText, Camera } from 'lucide-react';

interface OutageReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReportSubmitted: (ticket: any) => void;
}

export const OutageReportModal: React.FC<OutageReportModalProps> = ({
  isOpen,
  onClose,
  onReportSubmitted,
}) => {
  const [type, setType] = useState<'burst_pipe' | 'water_outage' | 'low_pressure' | 'water_quality' | 'meter_issue'>('burst_pipe');
  const [parish, setParish] = useState('St. George');
  const [address, setAddress] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [description, setDescription] = useState('');
  const [isEmergency, setIsEmergency] = useState(true);

  const [loading, setLoading] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<any>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address || !contactPhone) return;

    setLoading(true);
    try {
      const res = await fetch('/api/outages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          parish,
          address,
          contactName,
          contactPhone,
          description,
          isEmergency,
        }),
      });

      const data = await res.json();
      if (data.ticket) {
        setSubmittedTicket(data.ticket);
        onReportSubmitted(data.ticket);
      }
    } catch (err) {
      console.error('Submit outage error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmittedTicket(null);
    setAddress('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#fe8b02] to-amber-600 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-white border border-white/30">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-subhead font-bold text-lg text-white">
                Report Burst Pipe or Water Outage
              </h3>
              <p className="text-xs text-amber-100">
                Direct dispatch to NAWASA Emergency Water Crew
              </p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedTicket ? (
          /* Confirmation State */
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Ticket Dispatched
              </span>
              <h4 className="font-subhead font-extrabold text-2xl text-slate-900 mt-2">
                Report Logged Successfully
              </h4>
              <p className="text-slate-600 text-sm mt-1">
                We sincerely apologize for the water disruption or burst pipe. NAWASA rapid response crew has been notified.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Reference Code:</span>
                <span className="font-bold text-[#0678ff] text-sm">{submittedTicket.referenceCode}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Parish & Address:</span>
                <span className="font-semibold text-slate-800">{submittedTicket.parish}, {submittedTicket.address}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Estimated Response:</span>
                <span className="font-bold text-[#fe8b02]">{submittedTicket.estimatedResponse}</span>
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="w-full py-3.5 rounded-2xl bg-[#0678ff] text-white font-bold text-sm shadow-md cursor-pointer hover:bg-[#0560cc]"
            >
              Done & Return to Portal
            </button>
          </div>
        ) : (
          /* Report Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Incident Type Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Issue Category
              </label>
              <select
                value={type}
                onChange={(e: any) => setType(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm font-semibold text-slate-800 outline-none focus:border-[#fe8b02]"
              >
                <option value="burst_pipe">🚨 Burst Pipe / Major Water Leak</option>
                <option value="water_outage">🚰 Total Water Supply Outage</option>
                <option value="low_pressure">📉 Severely Low Water Pressure</option>
                <option value="meter_issue">⏲️ Damaged / Leaking Water Meter</option>
                <option value="water_quality">🧪 Discolored / Water Quality Issue</option>
              </select>
            </div>

            {/* Parish Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Parish / Region
                </label>
                <select
                  value={parish}
                  onChange={(e) => setParish(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm font-medium text-slate-800 outline-none focus:border-[#0678ff]"
                >
                  <option value="St. George">St. George (Main)</option>
                  <option value="St. Andrew">St. Andrew (Grenville)</option>
                  <option value="St. David">St. David</option>
                  <option value="St. John">St. John (Gouyave)</option>
                  <option value="St. Mark">St. Mark (Victoria)</option>
                  <option value="St. Patrick">St. Patrick (Sauteurs)</option>
                  <option value="Carriacou & PM">Carriacou & Petite Martinique</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Contact Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 473 405-1234"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm text-slate-800 outline-none focus:border-[#0678ff]"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Exact Street Address / Landmark
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Near Grand Anse Commercial Centre, Main Road"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm text-slate-800 outline-none focus:border-[#0678ff]"
              />
            </div>

            {/* Reporter Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Your Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm text-slate-800 outline-none focus:border-[#0678ff]"
              />
            </div>

            {/* Description / Additional details */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Additional Details
              </label>
              <textarea
                rows={2}
                placeholder="Provide location specifics, severity, water gushing onto roadway, etc."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm text-slate-800 outline-none focus:border-[#0678ff]"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || !address || !contactPhone}
                className="w-full py-4 rounded-2xl bg-[#fe8b02] hover:bg-[#e07a00] disabled:bg-slate-300 text-white font-bold text-sm shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{loading ? 'Dispatching Ticket...' : 'Submit Emergency Outage Report'}</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
