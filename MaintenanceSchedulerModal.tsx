import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle2, User, Phone, MapPin, Wrench } from 'lucide-react';

interface MaintenanceSchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAppointmentScheduled: (appt: any) => void;
}

export const MaintenanceSchedulerModal: React.FC<MaintenanceSchedulerModalProps> = ({
  isOpen,
  onClose,
  onAppointmentScheduled,
}) => {
  const [serviceType, setServiceType] = useState<'new_connection' | 'meter_test' | 'account_change' | 'disconnection_request' | 'reconnection'>('new_connection');
  const [customerName, setCustomerName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [parish, setParish] = useState('St. George');
  const [address, setAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [timeSlot, setTimeSlot] = useState<'Morning (8am - 12pm)' | 'Afternoon (12pm - 4pm)'>('Morning (8am - 12pm)');
  const [notes, setNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [scheduledResult, setScheduledResult] = useState<any>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address) return;

    setLoading(true);
    try {
      const res = await fetch('/api/maintenance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceType,
          customerName,
          accountNumber,
          phone,
          email,
          parish,
          address,
          preferredDate,
          timeSlot,
          notes,
        }),
      });

      const data = await res.json();
      if (data.appointment) {
        setScheduledResult(data.appointment);
        onAppointmentScheduled(data.appointment);
      }
    } catch (err) {
      console.error('Schedule error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setScheduledResult(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0678ff] to-[#4a8ae0] p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-white border border-white/30">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-subhead font-bold text-lg text-white">
                Schedule NAWASA Maintenance / Service
              </h3>
              <p className="text-xs text-blue-100">
                Book inspections, connection tests, or account service appointments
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

        {scheduledResult ? (
          /* Confirmation */
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-blue-100 text-[#0678ff] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold text-[#0678ff] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                Appointment Scheduled
              </span>
              <h4 className="font-subhead font-extrabold text-2xl text-slate-900 mt-2">
                Technician Request Confirmed
              </h4>
              <p className="text-slate-600 text-sm mt-1">
                A NAWASA service representative will call your phone number to confirm the appointment slot.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Booking Reference:</span>
                <span className="font-bold text-[#0678ff] text-sm">{scheduledResult.referenceCode}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Service Category:</span>
                <span className="font-semibold text-slate-800 uppercase">{scheduledResult.serviceType.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Slot & Date:</span>
                <span className="font-bold text-slate-900">{scheduledResult.timeSlot} ({scheduledResult.preferredDate})</span>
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
          /* Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Service Category */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Service Request Type
              </label>
              <select
                value={serviceType}
                onChange={(e: any) => setServiceType(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm font-semibold text-slate-800 outline-none focus:border-[#0678ff]"
              >
                <option value="new_connection">💧 New Water Connection Inspection (10-Day SLA)</option>
                <option value="meter_test">🔍 Meter Testing & Leak Inspection</option>
                <option value="reconnection">⚡ Service Reconnection Request</option>
                <option value="account_change">📝 Account Name / Billing Address Change Review</option>
                <option value="disconnection_request">🛑 Voluntary Disconnection Request</option>
              </select>
            </div>

            {/* Customer Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Customer Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Jane Smith"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm text-slate-800 outline-none focus:border-[#0678ff]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  NAWASA Account # (If applicable)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1029384"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm text-slate-800 outline-none focus:border-[#0678ff]"
                />
              </div>
            </div>

            {/* Contact Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="473 405-XXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm text-slate-800 outline-none focus:border-[#0678ff]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="customer@example.gd"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm text-slate-800 outline-none focus:border-[#0678ff]"
                />
              </div>
            </div>

            {/* Parish & Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Parish
                </label>
                <select
                  value={parish}
                  onChange={(e) => setParish(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm font-medium text-slate-800 outline-none focus:border-[#0678ff]"
                >
                  <option value="St. George">St. George</option>
                  <option value="St. Andrew">St. Andrew</option>
                  <option value="St. David">St. David</option>
                  <option value="St. John">St. John</option>
                  <option value="St. Mark">St. Mark</option>
                  <option value="St. Patrick">St. Patrick</option>
                  <option value="Carriacou & PM">Carriacou & Petite Martinique</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm text-slate-800 outline-none focus:border-[#0678ff]"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Property Address *
              </label>
              <input
                type="text"
                required
                placeholder="Street address, lot number, or landmark"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-sm text-slate-800 outline-none focus:border-[#0678ff]"
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || !customerName || !phone || !address}
                className="w-full py-4 rounded-2xl bg-[#0678ff] hover:bg-[#0560cc] disabled:bg-slate-300 text-white font-bold text-sm shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{loading ? 'Booking Request...' : 'Confirm Maintenance Appointment'}</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
