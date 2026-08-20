import React from 'react';
import { Phone, Clock, MapPin, Sparkles } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';

interface TopBannerProps {
  onOpenBooking: () => void;
}

export const TopBanner: React.FC<TopBannerProps> = ({ onOpenBooking }) => {
  return (
    <div id="top-announcement-banner" className="bg-slate-900 text-slate-300 text-xs sm:text-sm py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Left: 24/7 Emergency & Location */}
        <div className="flex items-center flex-wrap justify-center sm:justify-start gap-3 sm:gap-6">
          <div className="flex items-center gap-1.5 text-blue-400 font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span>24/7 Emergency Dental Trauma Line</span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span>Opp. Old Bus Stand, Ashok Nagar, Kamareddy</span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
            <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span>OPD: 8:30 AM – 9:00 PM (Sun: 9 AM – 2 PM)</span>
          </div>
        </div>

        {/* Right: Direct Call & Fast Token */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${CLINIC_INFO.emergencyPhone.replace(/\s+/g, '')}`}
            className="flex items-center gap-1.5 text-white font-semibold hover:text-blue-400 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span>Call: {CLINIC_INFO.phonePrimary}</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1 rounded-md text-xs transition-all shadow-sm cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span>Instant Token</span>
          </button>
        </div>
      </div>
    </div>
  );
};
