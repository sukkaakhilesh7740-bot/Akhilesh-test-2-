import React, { useState } from 'react';
import { 
  Calendar, 
  User, 
  Phone, 
  Clock, 
  Stethoscope, 
  FileText, 
  ShieldCheck, 
  AlertCircle, 
  Sparkles, 
  CheckCircle2,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Appointment } from '../types';
import { DENTAL_SERVICES_DATA, DOCTORS_DATA, TIME_SLOTS, CLINIC_INFO } from '../data/dentalData';

interface AppointmentFormProps {
  initialServiceId?: string;
  sourcePage?: 'Home Page' | 'Services Page' | 'Modal';
  onBookingSuccess: (appointment: Appointment) => void;
  className?: string;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  initialServiceId = '',
  sourcePage = 'Home Page',
  onBookingSuccess,
  className = '',
}) => {
  // Form State
  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [appointmentDate, setAppointmentDate] = useState(() => {
    // Default to tomorrow or today
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]); // Default 10:00 AM
  const [serviceCategory, setServiceCategory] = useState(
    initialServiceId || DENTAL_SERVICES_DATA[0].title
  );
  const [doctorName, setDoctorName] = useState('Any Available Specialist Doctor');
  const [notes, setNotes] = useState('');
  const [isEmergency, setIsEmergency] = useState(false);
  
  // Validation State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Today's date for date-picker min constraint
  const todayStr = new Date().toISOString().split('T')[0];
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 45);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!patientName.trim()) {
      newErrors.patientName = 'Please enter patient full name';
    } else if (patientName.trim().length < 3) {
      newErrors.patientName = 'Name must be at least 3 characters';
    }

    const cleanPhone = phoneNumber.replace(/\D/g, '');
    if (!cleanPhone) {
      newErrors.phoneNumber = 'Please enter mobile / WhatsApp number';
    } else if (cleanPhone.length < 10) {
      newErrors.phoneNumber = 'Please enter a valid 10-digit mobile number';
    }

    if (!appointmentDate) {
      newErrors.appointmentDate = 'Please select an appointment date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Generate clean token number like KMR-DENT-7294
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const tokenNumber = `KMR-DENT-${randomDigits}`;

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}-${randomDigits}`,
      tokenNumber,
      patientName: patientName.trim(),
      phoneNumber: phoneNumber.trim(),
      appointmentDate,
      timeSlot,
      serviceCategory,
      doctorName,
      notes: notes.trim(),
      isEmergency,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    // Save to LocalStorage
    try {
      const existing = localStorage.getItem('kamareddy_dental_appointments');
      const list: Appointment[] = existing ? JSON.parse(existing) : [];
      list.unshift(newAppointment);
      localStorage.setItem('kamareddy_dental_appointments', JSON.stringify(list));
    } catch (err) {
      console.warn('LocalStorage error:', err);
    }

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0d9488', '#0891b2', '#0f766e', '#f59e0b'],
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsSubmitting(false);
      onBookingSuccess(newAppointment);
      // Reset form
      setPatientName('');
      setPhoneNumber('');
      setNotes('');
      setIsEmergency(false);
    }, 450);
  };

  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8 ${className}`}>
      {/* Header of Form */}
      <div className="mb-6 pb-4 border-b border-slate-100 flex items-start justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Instant Digital Token & Priority OPD</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Book Appointment
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Secure your slot at the top dental hospital in Kamareddy.
          </p>
        </div>
        <div className="hidden sm:block text-right">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Consultation Fee</span>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200 inline-block mt-0.5">
            Free Checkup / ₹100
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Row 1: Patient Name & Mobile Number */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Patient Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Patient Full Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                id={`patient-name-input-${sourcePage.replace(/\s+/g, '-').toLowerCase()}`}
                value={patientName}
                onChange={(e) => {
                  setPatientName(e.target.value);
                  if (errors.patientName) setErrors((prev) => ({ ...prev, patientName: '' }));
                }}
                placeholder="e.g. Ramesh Reddy / Akhilesh"
                className={`w-full pl-10 pr-3 py-3 bg-slate-50 border rounded-lg text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.patientName
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500'
                }`}
              />
            </div>
            {errors.patientName && (
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" /> {errors.patientName}
              </p>
            )}
          </div>

          {/* Mobile / WhatsApp Number */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Phone Number <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                id={`patient-phone-input-${sourcePage.replace(/\s+/g, '-').toLowerCase()}`}
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                  if (errors.phoneNumber) setErrors((prev) => ({ ...prev, phoneNumber: '' }));
                }}
                placeholder="+91 98XXXXXX10"
                maxLength={14}
                className={`w-full pl-10 pr-3 py-3 bg-slate-50 border rounded-lg text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.phoneNumber
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500'
                }`}
              />
            </div>
            {errors.phoneNumber && (
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" /> {errors.phoneNumber}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Appointment Date & Time Slot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Appointment Date */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Preferred Date <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Calendar className="w-4 h-4" />
              </div>
              <input
                type="date"
                id={`appointment-date-input-${sourcePage.replace(/\s+/g, '-').toLowerCase()}`}
                min={todayStr}
                max={maxDateStr}
                value={appointmentDate}
                onChange={(e) => {
                  setAppointmentDate(e.target.value);
                  if (errors.appointmentDate) setErrors((prev) => ({ ...prev, appointmentDate: '' }));
                }}
                className={`w-full pl-10 pr-3 py-3 bg-slate-50 border rounded-lg text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                  errors.appointmentDate
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500'
                }`}
              />
            </div>
            {errors.appointmentDate && (
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" /> {errors.appointmentDate}
              </p>
            )}
          </div>

          {/* Preferred Time Slot */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Preferred Time Slot
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Clock className="w-4 h-4" />
              </div>
              <select
                id={`appointment-timeslot-input-${sourcePage.replace(/\s+/g, '-').toLowerCase()}`}
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:border-blue-500 focus:ring-blue-500 transition-all"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Row 3: Service Selection & Preferred Doctor */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Dental Service Category */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Service Required
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Stethoscope className="w-4 h-4" />
              </div>
              <select
                id={`service-select-input-${sourcePage.replace(/\s+/g, '-').toLowerCase()}`}
                value={serviceCategory}
                onChange={(e) => setServiceCategory(e.target.value)}
                className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:border-blue-500 focus:ring-blue-500 transition-all"
              >
                <option value="Comprehensive Dental Checkup & Consultation">
                  🩺 General Checkup & Digital X-Ray (₹100)
                </option>
                {DENTAL_SERVICES_DATA.map((srv) => (
                  <option key={srv.id} value={srv.title}>
                    🦷 {srv.title}
                  </option>
                ))}
                <option value="Emergency Toothache & Broken Tooth Relief">
                  🚨 Emergency Toothache & Severe Pain
                </option>
              </select>
            </div>
          </div>

          {/* Doctor Selection */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Consulting MDS Doctor
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <select
                id={`doctor-select-input-${sourcePage.replace(/\s+/g, '-').toLowerCase()}`}
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:border-blue-500 focus:ring-blue-500 transition-all"
              >
                <option value="Any Available Specialist Doctor">
                  ✨ Any Available MDS Specialist (Fastest)
                </option>
                {DOCTORS_DATA.map((doc) => (
                  <option key={doc.id} value={doc.name}>
                    👨‍⚕️ {doc.name} ({doc.specialization})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Symptoms / Notes */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Describe Tooth Problem / Notes (Optional)
          </label>
          <div className="relative">
            <div className="absolute top-3 left-3.5 text-slate-400">
              <FileText className="w-4 h-4" />
            </div>
            <textarea
              id={`notes-input-${sourcePage.replace(/\s+/g, '-').toLowerCase()}`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="e.g. Pain in lower molar when drinking cold water, bleeding while brushing, or wanting teeth alignment."
              className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:border-blue-500 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Emergency Option */}
        <div className="flex items-center justify-between gap-3 pt-1 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isEmergency}
              onChange={(e) => setIsEmergency(e.target.checked)}
              className="w-4 h-4 text-red-600 rounded border-slate-300 focus:ring-red-500 cursor-pointer"
            />
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span className="text-rose-600 font-extrabold">🚨 Severe Emergency Pain</span>
              <span className="text-slate-500 font-normal">(Instant Priority Token)</span>
            </span>
          </label>

          <span className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            ✓ Free Cancellation
          </span>
        </div>

        {/* Submission Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            id={`submit-appointment-btn-${sourcePage.replace(/\s+/g, '-').toLowerCase()}`}
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider cursor-pointer disabled:opacity-75"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Generating Token...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Confirm Appointment</span>
              </>
            )}
          </button>
        </div>

        {/* Trust Badges below form */}
        <div className="flex items-center justify-center gap-4 text-xs text-slate-500 pt-1">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>German Sterilization</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Instant SMS / WhatsApp Alert</span>
          </span>
          <span>•</span>
          <span>Kamareddy District</span>
        </div>
      </form>
    </div>
  );
};
