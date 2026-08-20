import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Calendar, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  Stethoscope, 
  Clock, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Activity, 
  MessageSquare,
  ChevronRight,
  PhoneCall,
  Zap,
  Users
} from 'lucide-react';
import { Appointment } from './types';
import { CLINIC_INFO, DENTAL_SERVICES_DATA, DOCTORS_DATA, PATIENT_REVIEWS_DATA } from './data/dentalData';
import { TopBanner } from './components/TopBanner';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesPage } from './components/ServicesPage';
import { AboutUsPage } from './components/AboutUsPage';
import { LocationKeywordsSection } from './components/LocationKeywordsSection';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { AppointmentForm } from './components/AppointmentForm';
import { AppointmentSuccessModal } from './components/AppointmentSuccessModal';
import { SmileAssessmentModal } from './components/SmileAssessmentModal';
import { TrackAppointmentsModal } from './components/TrackAppointmentsModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'services' | 'doctors'>('home');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [isQuickBookingModalOpen, setIsQuickBookingModalOpen] = useState(false);
  const [isSymptomCheckerOpen, setIsSymptomCheckerOpen] = useState(false);
  const [isTrackBookingOpen, setIsTrackBookingOpen] = useState(false);
  const [bookedCount, setBookedCount] = useState(0);
  const [preselectedTreatmentForModal, setPreselectedTreatmentForModal] = useState<string | undefined>(undefined);

  // Read booked appointments count from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('kamareddy_dental_appointments');
      if (stored) {
        const list = JSON.parse(stored);
        setBookedCount(Array.isArray(list) ? list.length : 0);
      }
    } catch {
      setBookedCount(0);
    }
  }, [selectedAppointment]);

  const handleBookingSuccess = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setIsQuickBookingModalOpen(false);
    // update count
    setBookedCount((prev) => prev + 1);
  };

  const handleOpenQuickBookingWithService = (serviceTitle?: string) => {
    setPreselectedTreatmentForModal(serviceTitle);
    setIsQuickBookingModalOpen(true);
  };

  const handleTreatmentChosenFromSymptomChecker = (treatmentTitle: string) => {
    setPreselectedTreatmentForModal(treatmentTitle);
    setIsQuickBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Top Notification Bar */}
      <TopBanner onOpenBooking={() => setIsQuickBookingModalOpen(true)} />

      {/* Main Header & Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBooking={() => setIsQuickBookingModalOpen(true)}
        onOpenSymptomChecker={() => setIsSymptomCheckerOpen(true)}
        onOpenTrackBooking={() => setIsTrackBookingOpen(true)}
        bookedCount={bookedCount}
      />

      {/* Page Body based on Active Tab */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="space-y-0">
            {/* 1. Hero Section with Dental & Location Keywords + Embedded Form */}
            <HeroSection
              onBookingSuccess={handleBookingSuccess}
              onExploreServices={() => {
                setActiveTab('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenSymptomChecker={() => setIsSymptomCheckerOpen(true)}
            />

            {/* 2. Key Highlights Bar */}
            <section className="bg-white border-b border-slate-200 py-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center sm:text-left">
                  <div className="flex items-center gap-3 p-2">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-700 shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">German Class-B Sterilization</h4>
                      <p className="text-[11px] text-slate-500">100% sterile sealed instrument kits</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-700 shrink-0">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Single-Sitting RCT</h4>
                      <p className="text-[11px] text-slate-500">Painless rotary microscope therapy</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2">
                    <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-700 shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">MDS Specialist Doctors</h4>
                      <p className="text-[11px] text-slate-500">Qualified surgeons & implantologists</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Central Ashok Nagar</h4>
                      <p className="text-[11px] text-slate-500">Opp. Old Bus Stand, Kamareddy</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Popular Dental Treatments Showcase */}
            <section className="py-14 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">
                      Advanced Dental Care in Kamareddy
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                      Our Specialized Dental Treatments
                    </h2>
                    <p className="text-slate-600 text-sm mt-1 max-w-2xl">
                      Painless clinical treatments using digital intraoral scanners, laser tools, and high-precision CAD/CAM zirconia materials.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab('services');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-blue-600 font-bold text-sm hover:text-blue-700 transition-colors self-start md:self-auto cursor-pointer"
                  >
                    <span>View All Services</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {DENTAL_SERVICES_DATA.slice(0, 4).map((service) => (
                    <div
                      key={service.id}
                      className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between group"
                    >
                      <div className="space-y-3">
                        <span className="bg-blue-50 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {service.category}
                        </span>

                        <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">
                          {service.title}
                        </h3>

                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {service.shortDesc}
                        </p>

                        <div className="pt-1">
                          <span className="text-[10px] font-semibold text-slate-400 block uppercase">
                            Keywords:
                          </span>
                          <span className="text-xs font-medium text-blue-900 block truncate">
                            {service.highVolumeKeywords[0]}
                          </span>
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{service.duration}</span>
                        <button
                          onClick={() => handleOpenQuickBookingWithService(service.title)}
                          className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-colors cursor-pointer shadow-sm"
                        >
                          Book Token
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. Location-Wise Keywords & Regional Coverage */}
            <LocationKeywordsSection onOpenBooking={() => setIsQuickBookingModalOpen(true)} />

            {/* 5. Before & After Transformation Gallery */}
            <BeforeAfterGallery onOpenBooking={() => setIsQuickBookingModalOpen(true)} />

            {/* 6. Patient Reviews from Kamareddy & Mandals */}
            <section className="py-14 bg-white border-t border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">
                    Verified Patient Feedback
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    What Our Patients in Kamareddy Say
                  </h2>
                  <p className="text-slate-600 text-sm">
                    Over 1,850+ five-star reviews on Google from patients across Kamareddy, Banswada, and Yellareddy.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {PATIENT_REVIEWS_DATA.slice(0, 3).map((review) => (
                    <div
                      key={review.id}
                      className="bg-slate-50 rounded-xl p-6 border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-amber-400">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-amber-400" />
                            ))}
                          </div>
                          <span className="text-[11px] text-slate-400">{review.date}</span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                          "{review.comment}"
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                        <div>
                          <strong className="text-slate-900 block font-bold">{review.name}</strong>
                          <span className="text-slate-500 text-[11px] flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-blue-600" /> {review.location}
                          </span>
                        </div>
                        <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          {review.treatment.split(' ')[0]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 7. Emergency & Free Consultation CTA Banner */}
            <section className="bg-slate-900 text-white py-12 border-t border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                <div className="space-y-2">
                  <span className="bg-rose-500/20 text-rose-300 text-xs font-bold px-3 py-1 rounded-full border border-rose-500/30">
                    24/7 Dental Emergency & Trauma Care
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold">
                    Suffering from Severe Tooth Pain Tonight?
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
                    Don’t endure agonizing toothache. Call our 24-hour Kamareddy emergency dental surgeon helpline or book an instant morning OPD token.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`tel:${CLINIC_INFO.emergencyPhone.replace(/\s+/g, '')}`}
                    className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold px-5 py-3 rounded-lg text-sm flex items-center gap-2 shadow-sm"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call Emergency: {CLINIC_INFO.phonePrimary}</span>
                  </a>

                  <button
                    onClick={() => setIsQuickBookingModalOpen(true)}
                    className="bg-white hover:bg-slate-100 active:scale-95 text-slate-950 font-bold px-5 py-3 rounded-lg text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span>Book Priority Slot</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* About Us Page */}
        {activeTab === 'about' && (
          <AboutUsPage onOpenBooking={() => setIsQuickBookingModalOpen(true)} />
        )}

        {/* Services Page (With Embedded Appointment Form) */}
        {activeTab === 'services' && (
          <ServicesPage
            onBookingSuccess={handleBookingSuccess}
            onOpenQuickBooking={handleOpenQuickBookingWithService}
          />
        )}

        {/* Doctors & Technology Page */}
        {activeTab === 'doctors' && (
          <AboutUsPage onOpenBooking={() => setIsQuickBookingModalOpen(true)} />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavClick={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenBooking={() => setIsQuickBookingModalOpen(true)}
      />

      {/* Global Quick Booking Modal */}
      {isQuickBookingModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="max-w-xl w-full relative">
            <button
              onClick={() => setIsQuickBookingModalOpen(false)}
              className="absolute top-4 right-4 z-10 bg-slate-900/80 hover:bg-slate-900 text-white p-2 rounded-lg cursor-pointer transition-colors"
            >
              ✕
            </button>
            <AppointmentForm
              sourcePage="Modal"
              initialServiceId={preselectedTreatmentForModal}
              onBookingSuccess={handleBookingSuccess}
              className="shadow-2xl"
            />
          </div>
        </div>
      )}

      {/* Appointment Confirmation Digital Pass Modal */}
      <AppointmentSuccessModal
        appointment={selectedAppointment}
        onClose={() => setSelectedAppointment(null)}
      />

      {/* Smile Assessment / Symptom Checker Modal */}
      <SmileAssessmentModal
        isOpen={isSymptomCheckerOpen}
        onClose={() => setIsSymptomCheckerOpen(false)}
        onSelectTreatmentToBook={handleTreatmentChosenFromSymptomChecker}
      />

      {/* Track Appointments Modal */}
      <TrackAppointmentsModal
        isOpen={isTrackBookingOpen}
        onClose={() => setIsTrackBookingOpen(false)}
        onSelectAppointmentToPrint={(apt) => {
          setSelectedAppointment(apt);
        }}
        onOpenBooking={() => setIsQuickBookingModalOpen(true)}
      />
    </div>
  );
}
