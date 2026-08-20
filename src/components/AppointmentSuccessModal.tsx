import React from 'react';
import { 
  CheckCircle2, 
  X, 
  Calendar, 
  Clock, 
  MapPin, 
  Printer, 
  Phone, 
  Share2, 
  MessageCircle, 
  Sparkles,
  QrCode,
  ShieldAlert
} from 'lucide-react';
import { Appointment } from '../types';
import { CLINIC_INFO } from '../data/dentalData';

interface AppointmentSuccessModalProps {
  appointment: Appointment | null;
  onClose: () => void;
}

export const AppointmentSuccessModal: React.FC<AppointmentSuccessModalProps> = ({
  appointment,
  onClose,
}) => {
  if (!appointment) return null;

  const handlePrint = () => {
    window.print();
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Sri Sai Balaji Dental Hospital Kamareddy, I booked an appointment.\n` +
    `*Token No:* ${appointment.tokenNumber}\n` +
    `*Patient:* ${appointment.patientName}\n` +
    `*Phone:* ${appointment.phoneNumber}\n` +
    `*Date:* ${appointment.appointmentDate}\n` +
    `*Time:* ${appointment.timeSlot}\n` +
    `*Treatment:* ${appointment.serviceCategory}\n` +
    `*Doctor:* ${appointment.doctorName || 'Specialist'}\n` +
    `Please confirm my token. Thank you!`
  );

  const whatsappLink = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        id="appointment-success-modal-card"
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200"
      >
        {/* Header Ribbon */}
        <div className="bg-blue-600 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-blue-200 hover:text-white bg-blue-700/50 hover:bg-blue-700 p-1.5 rounded-lg transition-colors cursor-pointer no-print"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white border border-white/30 shadow-xs">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Appointment Confirmed
              </span>
              <h3 className="text-xl font-bold text-white mt-1">
                Digital OPD Pass Generated
              </h3>
            </div>
          </div>
        </div>

        {/* Pass Content */}
        <div className="p-6 space-y-5">
          {/* Token Card */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 text-center relative overflow-hidden">
            <div className="text-xs font-bold text-blue-700 uppercase tracking-widest">
              OPD Token Number
            </div>
            <div className="text-3xl font-extrabold text-blue-900 tracking-wider my-1">
              {appointment.tokenNumber}
            </div>
            <p className="text-xs text-blue-700 font-medium">
              Please present this digital token at the reception desk in Ashok Nagar, Kamareddy.
            </p>
            {appointment.isEmergency && (
              <div className="mt-2 inline-flex items-center gap-1 bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full border border-red-200">
                <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                <span>Priority Emergency Queue Assigned</span>
              </div>
            )}
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 font-bold text-[11px] uppercase tracking-wider block">Patient Name</span>
              <span className="font-bold text-slate-800 text-sm sm:text-base">{appointment.patientName}</span>
            </div>

            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 font-bold text-[11px] uppercase tracking-wider block">Phone Number</span>
              <span className="font-bold text-slate-800 text-sm sm:text-base">{appointment.phoneNumber}</span>
            </div>

            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 font-bold text-[11px] uppercase tracking-wider block flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600" /> Date
              </span>
              <span className="font-bold text-slate-800">{appointment.appointmentDate}</span>
            </div>

            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 font-bold text-[11px] uppercase tracking-wider block flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-600" /> Time Slot
              </span>
              <span className="font-bold text-slate-800">{appointment.timeSlot}</span>
            </div>

            <div className="col-span-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 font-bold text-[11px] uppercase tracking-wider block">Selected Treatment</span>
              <span className="font-bold text-blue-900">{appointment.serviceCategory}</span>
            </div>

            <div className="col-span-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 font-bold text-[11px] uppercase tracking-wider block">Doctor / Department</span>
              <span className="font-semibold text-slate-800">{appointment.doctorName}</span>
            </div>
          </div>

          {/* Hospital Address Reminder */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700 flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold block text-slate-900">Hospital Location:</strong>
              <span>{CLINIC_INFO.address}</span>
              <span className="block mt-1 font-medium text-slate-600">
                Landmark: Beside Union Bank, Opp. Old Bus Stand, Kamareddy
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-2 no-print">
            {/* WhatsApp Direct Connect */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold py-3.5 px-4 rounded-lg transition-all shadow-md text-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Token to Hospital WhatsApp</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 px-3 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer border border-slate-200"
              >
                <Printer className="w-4 h-4 text-slate-600" />
                <span>Print OPD Pass</span>
              </button>

              <button
                onClick={onClose}
                className="flex items-center justify-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold py-2.5 px-3 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer border border-blue-200"
              >
                <span>Done / Close</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
