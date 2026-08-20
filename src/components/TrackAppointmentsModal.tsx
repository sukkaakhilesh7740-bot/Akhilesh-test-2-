import React, { useState, useEffect } from 'react';
import { 
  X, 
  Search, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  Printer,
  Sparkles
} from 'lucide-react';
import { Appointment } from '../types';
import { CLINIC_INFO } from '../data/dentalData';

interface TrackAppointmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAppointmentToPrint: (apt: Appointment) => void;
  onOpenBooking: () => void;
}

export const TrackAppointmentsModal: React.FC<TrackAppointmentsModalProps> = ({
  isOpen,
  onClose,
  onSelectAppointmentToPrint,
  onOpenBooking,
}) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadAppointments();
    }
  }, [isOpen]);

  const loadAppointments = () => {
    try {
      const stored = localStorage.getItem('kamareddy_dental_appointments');
      if (stored) {
        setAppointments(JSON.parse(stored));
      } else {
        setAppointments([]);
      }
    } catch {
      setAppointments([]);
    }
  };

  const handleDelete = (id: string) => {
    const updated = appointments.filter((a) => a.id !== id);
    setAppointments(updated);
    localStorage.setItem('kamareddy_dental_appointments', JSON.stringify(updated));
  };

  if (!isOpen) return null;

  const filteredAppointments = appointments.filter((a) =>
    a.tokenNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.phoneNumber.includes(searchQuery)
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 relative shrink-0 border-b border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 p-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Track My Dental Token</h3>
              <p className="text-xs text-slate-300">
                View your confirmed appointment tokens at Kamareddy Dental Hospital.
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 shrink-0">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Token (e.g. KMR-DENT-8492) or Mobile..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Appointments List */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {filteredAppointments.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Calendar className="w-6 h-6" />
              </div>
              <p className="text-slate-600 text-sm font-medium">No appointment tokens found.</p>
              <button
                onClick={() => {
                  onClose();
                  onOpenBooking();
                }}
                className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer shadow-sm"
              >
                Book New Appointment Now
              </button>
            </div>
          ) : (
            filteredAppointments.map((apt) => (
              <div
                key={apt.id}
                className="bg-slate-50 rounded-xl p-4 border border-slate-200 hover:border-blue-300 transition-all space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="bg-blue-100 text-blue-900 text-xs font-black px-2.5 py-1 rounded-md tracking-wider">
                    {apt.tokenNumber}
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>{apt.status}</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-400 block font-medium">Patient</span>
                    <strong className="text-slate-800">{apt.patientName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Phone</span>
                    <strong className="text-slate-800">{apt.phoneNumber}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Date & Slot</span>
                    <span className="text-slate-800 font-semibold">{apt.appointmentDate} • {apt.timeSlot}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Treatment</span>
                    <span className="text-blue-900 font-semibold truncate block">{apt.serviceCategory}</span>
                  </div>
                </div>

                {apt.notes && (
                  <p className="text-[11px] text-slate-500 bg-white p-2 rounded-lg border border-slate-100">
                    <strong className="text-slate-700">Problem note:</strong> {apt.notes}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-200/60">
                  <button
                    onClick={() => {
                      onSelectAppointmentToPrint(apt);
                      onClose();
                    }}
                    className="flex items-center gap-1 text-xs text-blue-700 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>View Digital Pass</span>
                  </button>

                  <button
                    onClick={() => handleDelete(apt.id)}
                    className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg transition-colors cursor-pointer"
                    title="Remove token from this device"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-100 text-center text-xs text-slate-500 shrink-0 border-t border-slate-200">
          Present your token number at reception: <strong className="text-slate-800">{CLINIC_INFO.address.split(',')[1]}</strong>
        </div>
      </div>
    </div>
  );
};
