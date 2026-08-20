import React, { useState } from 'react';
import { 
  MapPin, 
  Bus, 
  Navigation, 
  Clock, 
  ExternalLink, 
  Search, 
  Sparkles, 
  PhoneCall, 
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { LOCATION_COVERAGE_DATA, CLINIC_INFO } from '../data/dentalData';

interface LocationKeywordsSectionProps {
  onOpenBooking: () => void;
}

export const LocationKeywordsSection: React.FC<LocationKeywordsSectionProps> = ({
  onOpenBooking,
}) => {
  const [selectedMandal, setSelectedMandal] = useState(LOCATION_COVERAGE_DATA[0].mandal);

  const currentArea = LOCATION_COVERAGE_DATA.find((l) => l.mandal === selectedMandal) || LOCATION_COVERAGE_DATA[0];

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Sri Sai Balaji Dental Hospital, Ashok Nagar, Kamareddy, Telangana'
  )}`;

  return (
    <section className="py-12 bg-white border-t border-b border-slate-200" id="kamareddy-locations-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-blue-600" />
            <span>Kamareddy District Regional Dental Care Network</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Serving Kamareddy Town & All Surrounding Mandals
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Direct express bus connectivity from Banswada, Yellareddy, Bhiknoor, Domakonda & Ramareddy with hospital located just 2 minutes walking distance from the Old Bus Stand.
          </p>
        </div>

        {/* Location Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {LOCATION_COVERAGE_DATA.map((loc) => (
            <button
              key={loc.mandal}
              onClick={() => setSelectedMandal(loc.mandal)}
              className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedMandal === loc.mandal
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{loc.mandal}</span>
            </button>
          ))}
        </div>

        {/* Active Location Detail Card */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Distance & Transport Route Info */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {currentArea.mandal} to Kamareddy Center
                </span>
                <span className="text-xs text-slate-300 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>{currentArea.travelTime}</span>
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white">
                Best Dental Hospital Accessible for Patients in {currentArea.mandal}
              </h3>

              <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl space-y-2 text-xs">
                <div className="flex items-center gap-2 text-amber-400 font-bold">
                  <Bus className="w-4 h-4" />
                  <span>TSRTC Bus Route & Directions:</span>
                </div>
                <p className="text-slate-200 leading-relaxed">
                  {currentArea.busRouteInfo}
                </p>
                <div className="text-slate-400 pt-1">
                  <strong>Key Nearby Landmarks:</strong> {currentArea.landmarks.join(', ')}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-900 font-bold px-4 py-2.5 rounded-lg text-xs transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-blue-600" />
                  <span>Get Google Map Directions</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <button
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold px-4 py-2.5 rounded-lg text-xs transition-colors cursor-pointer shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Early Slot for Bus Arrival</span>
                </button>
              </div>
            </div>

            {/* Right: High Volume Search Keywords in this specific area */}
            <div className="lg:col-span-6 bg-slate-800/80 border border-slate-700 p-6 rounded-xl space-y-4">
              <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                <Search className="w-4 h-4" />
                <span>Localized Search Keywords for {currentArea.mandal}:</span>
              </div>
              <p className="text-xs text-slate-300">
                Patients from {currentArea.mandal} frequently visit Sri Sai Balaji Dental Hospital for the following specialized queries:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentArea.searchKeywords.map((keyword, kIdx) => (
                  <div
                    key={kIdx}
                    className="bg-slate-900/90 border border-slate-700/80 p-2.5 rounded-lg text-xs text-slate-200 flex items-start gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span className="font-medium">{keyword}</span>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-slate-400 pt-1 flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Same-day priority treatment arranged for out-of-town rural patients.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Regional Location Keywords Grid */}
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
            📍 Complete Kamareddy District Dental Service Coverage:
          </h4>
          <div className="flex flex-wrap gap-2 text-xs text-slate-600">
            {[
              "Kamareddy Town Center",
              "Ashok Nagar",
              "Gandhi Chowk",
              "Station Road",
              "Old Bus Stand Road",
              "Vidyanagar Kamareddy",
              "Sirsilla Road Kamareddy",
              "Nizamabad Road NH-44",
              "Banswada Dental Clinic",
              "Yellareddy Teeth Doctor",
              "Bhiknoor RCT Center",
              "Domakonda Dental Hospital",
              "Ramareddy Teeth Replacement",
              "Machareddy Root Canal",
              "Tadwai Dental Care",
              "Gandhari Dental Surgery",
              "Lingampet Teeth Whitening",
              "Pitlam Clear Aligners",
              "Sadashivanagar Dental Center",
              "Nizamsagar Teeth Clinic",
              "Nasarullabad Kids Dentist"
            ].map((tag, idx) => (
              <span
                key={idx}
                className="bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-700 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
