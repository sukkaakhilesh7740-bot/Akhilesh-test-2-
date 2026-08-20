import React from 'react';
import { 
  ShieldCheck, 
  Star, 
  MapPin, 
  Sparkles, 
  PhoneCall, 
  Award, 
  CheckCircle2, 
  Clock, 
  Zap, 
  Users
} from 'lucide-react';
import { Appointment } from '../types';
import { AppointmentForm } from './AppointmentForm';
import { CLINIC_INFO, HIGH_VOLUME_DENTAL_KEYWORDS } from '../data/dentalData';

interface HeroSectionProps {
  onBookingSuccess: (appointment: Appointment) => void;
  onExploreServices: () => void;
  onOpenSymptomChecker: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookingSuccess,
  onExploreServices,
  onOpenSymptomChecker,
}) => {
  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-200 text-slate-900 pt-8 pb-14 lg:pt-12 lg:pb-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Keywords / Location Bar */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6 text-xs">
          <span className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold uppercase tracking-wider text-[11px]">
            <MapPin className="w-3.5 h-3.5" />
            <span>Premier Dental Care in Kamareddy</span>
          </span>
          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>4.9 / 5 Google Rated ({CLINIC_INFO.totalReviews}+ Reviews)</span>
          </span>
          <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1 rounded-full font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>100% German Sterile Autoclave</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Hero Copy & Keywords Highlights */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="space-y-3">
              <span className="text-blue-600 text-xs sm:text-sm font-bold tracking-wide uppercase">
                Laser Implant & Multi-Speciality Dental Care • Ashok Nagar Main Road
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Advanced Oral Healthcare & <span className="text-blue-600">Smile Restoration.</span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
                Welcome to Kamareddy's most trusted dental clinic. We provide painless <strong className="text-slate-900 font-semibold">Root Canal Treatment (RCT)</strong>, high-success <strong className="text-slate-900 font-semibold">Dental Implants</strong>, <strong className="text-slate-900 font-semibold">Laser Teeth Whitening</strong>, and <strong className="text-slate-900 font-semibold">Clear Aligners</strong> by senior MDS specialists.
              </p>
            </div>

            {/* Quick Benefits Bullet Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-left shadow-xs hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-2 text-blue-900 font-bold text-sm mb-1.5">
                  <Zap className="w-4 h-4 text-blue-600" />
                  <span>Painless RCT</span>
                </div>
                <p className="text-slate-500 text-xs leading-normal">Single-sitting rotary microscope therapy with digital RVG.</p>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-left shadow-xs hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-2 text-blue-900 font-bold text-sm mb-1.5">
                  <Award className="w-4 h-4 text-blue-600" />
                  <span>Dental Implants</span>
                </div>
                <p className="text-slate-500 text-xs leading-normal">Swiss & German permanent lifetime teeth replacement.</p>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-left shadow-xs hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-2 text-blue-900 font-bold text-sm mb-1.5">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span>Zero Wait Time</span>
                </div>
                <p className="text-slate-500 text-xs leading-normal">Instant digital OPD token & WhatsApp notification alert.</p>
              </div>
            </div>

            {/* High Volume Dental Keywords Cloud */}
            <div className="pt-2">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5 justify-center lg:justify-start">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Specialized Dental Treatments in Kamareddy:</span>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
                {[
                  "Root Canal in Kamareddy",
                  "Dental Implants Specialist",
                  "Clear Aligners / Braces",
                  "Teeth Whitening 45-Mins",
                  "Wisdom Tooth Surgery",
                  "Kids Dentistry Clinic",
                  "Zirconia Dental Caps",
                  "Emergency Toothache Care",
                  "Bleeding Gums Laser Cure"
                ].map((keyword, idx) => (
                  <button
                    key={idx}
                    onClick={onExploreServices}
                    className="bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-medium px-3 py-1 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer"
                  >
                    {keyword}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs & Doctor Badge */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href={`tel:${CLINIC_INFO.emergencyPhone.replace(/\s+/g, '')}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-3.5 rounded-lg shadow-sm hover:shadow active:scale-95 transition-all text-sm"
              >
                <PhoneCall className="w-4 h-4 text-blue-400" />
                <span>Call Emergency: {CLINIC_INFO.phonePrimary}</span>
              </a>

              <button
                onClick={onOpenSymptomChecker}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold px-5 py-3.5 rounded-lg transition-all text-sm cursor-pointer shadow-xs active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Tooth Symptom Checker</span>
              </button>
            </div>
          </div>

          {/* Right Column: Home Page Embedded Appointment Booking Form */}
          <div className="lg:col-span-5" id="home-page-booking-form-container">
            <div className="bg-blue-50/70 p-3 sm:p-5 rounded-2xl border border-blue-100 shadow-sm">
              <AppointmentForm
                sourcePage="Home Page"
                onBookingSuccess={onBookingSuccess}
                className="text-slate-900 shadow-xl border-slate-200"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
