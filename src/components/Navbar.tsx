import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Calendar, 
  Search, 
  PhoneCall, 
  ShieldCheck, 
  Activity, 
  MapPin, 
  Stethoscope, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';

interface NavbarProps {
  activeTab: 'home' | 'about' | 'services' | 'doctors';
  setActiveTab: (tab: 'home' | 'about' | 'services' | 'doctors') => void;
  onOpenBooking: () => void;
  onOpenSymptomChecker: () => void;
  onOpenTrackBooking: () => void;
  bookedCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenBooking,
  onOpenSymptomChecker,
  onOpenTrackBooking,
  bookedCount = 0,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: 'home' | 'about' | 'services' | 'doctors') => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleNavClick('home')}
            id="brand-logo-button"
          >
            <div className="w-11 h-11 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm group-hover:bg-blue-700 transition-colors">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-blue-900 text-lg sm:text-xl tracking-tight leading-tight group-hover:text-blue-600 transition-colors uppercase">
                  Sri Sai Balaji Dental
                </span>
                <span className="hidden sm:inline-block bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Kamareddy
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <span>Multi-Speciality Hospital & Implant Center</span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <button
              id="nav-tab-home"
              onClick={() => handleNavClick('home')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'home'
                  ? 'bg-blue-50 text-blue-700 font-bold shadow-xs border border-blue-100'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            <button
              id="nav-tab-about"
              onClick={() => handleNavClick('about')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'about'
                  ? 'bg-blue-50 text-blue-700 font-bold shadow-xs border border-blue-100'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              About Us
            </button>

            <button
              id="nav-tab-services"
              onClick={() => handleNavClick('services')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer relative ${
                activeTab === 'services'
                  ? 'bg-blue-50 text-blue-700 font-bold shadow-xs border border-blue-100'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              <span>Our Services</span>
              <span className="ml-1.5 bg-blue-100 text-blue-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                RCT & Implants
              </span>
            </button>

            <button
              id="nav-tab-doctors"
              onClick={() => handleNavClick('doctors')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'doctors'
                  ? 'bg-blue-50 text-blue-700 font-bold shadow-xs border border-blue-100'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              Doctors & Tech
            </button>
          </nav>

          {/* Desktop Right Action Area */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Symptom Checker Utility */}
            <button
              id="header-symptom-checker"
              onClick={onOpenSymptomChecker}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 bg-white hover:bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg transition-colors cursor-pointer shadow-xs"
              title="Find treatments based on your tooth symptoms"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Symptom Checker</span>
            </button>

            {/* Track appointment status */}
            <button
              id="header-track-booking"
              onClick={onOpenTrackBooking}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 bg-white hover:bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg transition-colors cursor-pointer relative shadow-xs"
              title="Track your booked token"
            >
              <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
              <span>My Token</span>
              {bookedCount > 0 && (
                <span className="bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {bookedCount}
                </span>
              )}
            </button>

            {/* Book Appointment CTA Button */}
            <button
              id="header-book-appointment-btn"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-lg shadow-sm hover:shadow active:scale-95 transition-all cursor-pointer text-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="bg-blue-600 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1.5 shadow-xs hover:bg-blue-700 active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle navigation"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
            <button
              onClick={() => {
                onOpenSymptomChecker();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold py-2 rounded-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Symptom Checker</span>
            </button>
            <button
              onClick={() => {
                onOpenTrackBooking();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 bg-blue-50 text-blue-900 border border-blue-200 text-xs font-bold py-2 rounded-lg"
            >
              <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
              <span>Track Token {bookedCount > 0 ? `(${bookedCount})` : ''}</span>
            </button>
          </div>

          <button
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold ${
              activeTab === 'home' ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => handleNavClick('about')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold ${
              activeTab === 'about' ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            About Hospital & Sterilization
          </button>

          <button
            onClick={() => handleNavClick('services')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-between ${
              activeTab === 'services' ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>All Dental Services</span>
            <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Form Available
            </span>
          </button>

          <button
            onClick={() => handleNavClick('doctors')}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold ${
              activeTab === 'doctors' ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            MDS Doctors & German Technology
          </button>

          <div className="pt-2">
            <a
              href={`tel:${CLINIC_INFO.emergencyPhone.replace(/\s+/g, '')}`}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg text-sm mb-2 shadow-xs"
            >
              <PhoneCall className="w-4 h-4 text-blue-400" />
              <span>Call Helpline: {CLINIC_INFO.phonePrimary}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
