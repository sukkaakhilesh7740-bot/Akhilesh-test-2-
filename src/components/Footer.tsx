import React from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  ShieldCheck, 
  Star, 
  Heart, 
  ChevronRight, 
  Sparkles,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { CLINIC_INFO, HIGH_VOLUME_DENTAL_KEYWORDS, LOCATION_COVERAGE_DATA } from '../data/dentalData';

interface FooterProps {
  onNavClick: (tab: 'home' | 'about' | 'services' | 'doctors') => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick, onOpenBooking }) => {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Sri Sai Balaji Dental Hospital, Ashok Nagar, Kamareddy, Telangana'
  )}`;

  return (
    <footer className="bg-slate-950 text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Column 1: Hospital Profile (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-sm">
                🦷
              </div>
              <div>
                <span className="font-extrabold text-white text-lg tracking-tight block">
                  Sri Sai Balaji Dental Hospital
                </span>
                <span className="text-xs text-blue-400 font-semibold block">
                  Laser Implant & Super Speciality Center
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Kamareddy’s leading dental center providing painless Root Canal Treatment (RCT), German Dental Implants, Clear Aligners, and Cosmetic Smile Design. Serving Kamareddy district since 2012.
            </p>

            <div className="flex items-center gap-2 text-xs bg-slate-900 p-3 rounded-lg border border-slate-800">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
              <span className="text-slate-300">
                <strong className="text-white">4.9 / 5.0 Rating</strong> based on 1,850+ patient reviews in Kamareddy.
              </span>
            </div>

            <div className="pt-1">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp ({CLINIC_INFO.phonePrimary})</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase border-b border-slate-800 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavClick('home')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-blue-500" />
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('about')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-blue-500" />
                  <span>About Hospital & Doctors</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('services')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-blue-500" />
                  <span>Dental Services & RCT</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('doctors')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-blue-500" />
                  <span>MDS Specialists & Tech</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenBooking}
                  className="text-blue-400 font-bold hover:underline flex items-center gap-1.5 cursor-pointer pt-1"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Book Online Token</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Specialized Dental Treatments (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase border-b border-slate-800 pb-2">
              Dental Treatments
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li className="hover:text-slate-200">• Painless Single-Sitting Root Canal (RCT)</li>
              <li className="hover:text-slate-200">• Swiss & German Dental Implants</li>
              <li className="hover:text-slate-200">• Clear Invisible Aligners & Braces</li>
              <li className="hover:text-slate-200">• Laser Teeth Whitening (45 Mins)</li>
              <li className="hover:text-slate-200">• Wisdom Tooth Surgical Removal</li>
              <li className="hover:text-slate-200">• Child & Pediatric Gentle Dentistry</li>
              <li className="hover:text-slate-200">• CAD/CAM Zirconia Crowns & Bridges</li>
              <li className="hover:text-slate-200">• Laser Gum & Pyorrhea Treatment</li>
            </ul>
          </div>

          {/* Column 4: Contact & Hospital Address (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase border-b border-slate-800 pb-2">
              Kamareddy Clinic
            </h4>
            
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  Beside Union Bank, Opp. Old Bus Stand, Ashok Nagar Main Road, Kamareddy, Telangana 503111
                </span>
              </div>

              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <div>
                  <a href={`tel:${CLINIC_INFO.phonePrimary.replace(/\s+/g, '')}`} className="hover:text-white font-bold block">
                    {CLINIC_INFO.phonePrimary}
                  </a>
                  <a href={`tel:${CLINIC_INFO.phoneSecondary.replace(/\s+/g, '')}`} className="hover:text-white text-[11px] text-slate-400 block">
                    {CLINIC_INFO.phoneSecondary} (Helpline)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium">Mon - Sat: 8:30 AM – 9:00 PM</span>
                  <span className="block text-slate-400">Sunday: 9:00 AM – 2:00 PM</span>
                  <span className="block text-amber-300 font-semibold text-[11px] mt-0.5">24/7 Emergency Available</span>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-xs font-semibold"
                >
                  <span>Open Directions on Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* High Volume Dental Keywords SEO Tag Cloud */}
        <div className="pt-8 border-t border-slate-800 space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Popular Dental Searches in Kamareddy:
          </div>
          <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-400">
            {HIGH_VOLUME_DENTAL_KEYWORDS.map((kw, i) => (
              <span key={i} className="bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800/80">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Location-Wise Keywords Cloud */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Kamareddy District Service Areas:
          </div>
          <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-400">
            {[
              "Kamareddy Main Town",
              "Ashok Nagar Dental Clinic",
              "Gandhi Chowk Dentist",
              "Station Road Teeth Hospital",
              "Banswada Dental Care",
              "Yellareddy Root Canal",
              "Bhiknoor Tooth Doctor",
              "Domakonda Dental Surgery",
              "Ramareddy Dental Clinic",
              "Machareddy Teeth Replacement",
              "Tadwai Dental Hospital",
              "Pitlam Invisible Aligners",
              "Gandhari Dental Treatment",
              "Lingampet Teeth Whitening",
              "Sadashivanagar Dental Clinic",
              "Nizamsagar Dental Doctor",
              "NH-44 Kamareddy Highway Dentist"
            ].map((loc, i) => (
              <span key={i} className="bg-slate-900/60 px-2 py-0.5 rounded text-slate-400">
                {loc}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Certification */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Sri Sai Balaji Multi-Speciality Dental Hospital & Implant Center, Kamareddy. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>ISO 9001:2015 Certified Sterilization</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
