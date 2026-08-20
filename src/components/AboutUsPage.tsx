import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Users, 
  Sparkles, 
  HeartHandshake, 
  Cpu, 
  Stethoscope, 
  Clock, 
  Calendar,
  PhoneCall,
  Zap,
  MapPin
} from 'lucide-react';
import { CLINIC_INFO, DOCTORS_DATA } from '../data/dentalData';

interface AboutUsPageProps {
  onOpenBooking: () => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ onOpenBooking }) => {
  return (
    <div className="py-12 bg-slate-50 space-y-16">
      {/* Hero Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-2xl p-8 sm:p-12 text-white shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="max-w-3xl space-y-4">
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              About Our Dental Hospital in Kamareddy
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              14+ Years of Painless Dental Excellence & Patient Trust in Kamareddy
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Established in 2012 at Ashok Nagar, <strong className="text-white font-semibold">Sri Sai Balaji Multi-Speciality Dental Hospital</strong> has transformed over 45,000+ smiles across Kamareddy, Banswada, Yellareddy, Bhiknoor, and surrounding mandals.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-xl">
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">45,000+</div>
                <div className="text-xs text-slate-300 font-medium mt-1">Smiles Treated</div>
              </div>

              <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-xl">
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">14+ Years</div>
                <div className="text-xs text-slate-300 font-medium mt-1">In Kamareddy</div>
              </div>

              <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-xl">
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">4.9 ★</div>
                <div className="text-xs text-slate-300 font-medium mt-1">Google Reviews</div>
              </div>

              <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-xl">
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">6 MDS</div>
                <div className="text-xs text-slate-300 font-medium mt-1">Specialists</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sterilization & Patient Safety Standards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">
              Infection Control & Hygiene Protocol
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Hospital-Grade 100% German Class-B Sterilization
            </h2>
            <p className="text-slate-600 text-sm">
              Your safety is our highest medical priority. We maintain zero-tolerance sterilization protocols to prevent cross-contamination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Class-B Vacuum Autoclave</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Hospital surgical grade autoclave with 134°C pressurized steam eliminates 99.99% of all spores, viruses, and pathogens.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Sealed Disposable Pouches</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every single instrument kit is individually vacuum-sealed with chemical color indicators and opened strictly in front of the patient.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">UV-C Operatory Disinfection</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Treatment chairs and operatory air are sterilized between every single patient with medical UV-C air scrubbers and surface wipes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Dental Technology Equipped */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 shadow-xl border border-slate-800 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-wider">
              Diagnostic & Clinical Infrastructure
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              State-of-the-Art Dental Technology in Kamareddy
            </h2>
            <p className="text-slate-400 text-sm">
              We bring the latest international dental machinery so patients don't have to travel to Hyderabad for complex procedures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-xl space-y-2">
              <div className="text-blue-400 font-bold text-sm flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                <span>3D Intraoral Scanner</span>
              </div>
              <p className="text-xs text-slate-300">
                No messy clay impression pastes. High-precision optical 3D scanning in 60 seconds for perfect fitting caps and aligners.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-xl space-y-2">
              <div className="text-blue-400 font-bold text-sm flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>Digital RVG Sensor</span>
              </div>
              <p className="text-xs text-slate-300">
                90% lower radiation instant digital X-rays displayed on chairside HD monitors for transparent diagnosis.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-xl space-y-2">
              <div className="text-amber-400 font-bold text-sm flex items-center gap-2">
                <Stethoscope className="w-4 h-4" />
                <span>Rotary Endomotor</span>
              </div>
              <p className="text-xs text-slate-300">
                Nickel-titanium computer torque-controlled instruments for 100% painless, single-sitting Root Canal Treatments.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-xl space-y-2">
              <div className="text-emerald-400 font-bold text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Biolase Soft-Tissue Laser</span>
              </div>
              <p className="text-xs text-slate-300">
                Blade-free, painless gum surgeries, pyorrhea disinfection, and laser teeth bleaching without stitches.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Doctors Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">
            Our Medical Experts
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Meet Our Specialist MDS Dental Surgeons
          </h2>
          <p className="text-slate-600 text-sm">
            Board-certified dental specialists with post-graduate MDS degrees and dedicated clinical expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOCTORS_DATA.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="p-5 space-y-3">
                <div className="h-48 rounded-lg overflow-hidden bg-slate-100 relative">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                    {doctor.experienceYears}+ Yrs Exp
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 text-base">{doctor.name}</h3>
                  <p className="text-xs text-blue-700 font-semibold">{doctor.specialization}</p>
                  <p className="text-[11px] text-slate-400 font-medium">Reg: {doctor.regNumber}</p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{doctor.bio}</p>

                <div className="text-[11px] bg-slate-50 p-2 rounded-lg text-slate-600 border border-slate-100">
                  <strong className="block text-slate-800">OPD Timings:</strong>
                  <span>{doctor.timing}</span>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100">
                <button
                  onClick={onOpenBooking}
                  className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold py-2.5 rounded-lg text-xs transition-colors cursor-pointer"
                >
                  Book with {doctor.name.split(' ')[1]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hospital Location & Mission Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>Centrally Located in Kamareddy Town</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Convenient Access for Kamareddy & Surrounding Mandal Patients
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Located on Ashok Nagar Main Road, right opposite Old Bus Stand and 2 minutes from Kamareddy Railway Station. Direct express buses available from Banswada, Yellareddy, and Bhiknoor.
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="shrink-0 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold px-6 py-3.5 rounded-lg shadow-sm text-sm cursor-pointer"
          >
            Book Your Consultation
          </button>
        </div>
      </section>
    </div>
  );
};
