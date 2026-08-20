import React, { useState } from 'react';
import { 
  Stethoscope, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Tag, 
  HelpCircle, 
  ChevronRight, 
  Calendar, 
  ShieldCheck, 
  Zap, 
  Filter, 
  Search,
  PhoneCall,
  Sun,
  Activity,
  Heart,
  Wand2,
  Smile
} from 'lucide-react';
import { DentalService, Appointment } from '../types';
import { DENTAL_SERVICES_DATA, HIGH_VOLUME_DENTAL_KEYWORDS, CLINIC_INFO } from '../data/dentalData';
import { AppointmentForm } from './AppointmentForm';

interface ServicesPageProps {
  onBookingSuccess: (appointment: Appointment) => void;
  onOpenQuickBooking: (serviceTitle?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onBookingSuccess,
  onOpenQuickBooking,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedServiceForForm, setSelectedServiceForForm] = useState<string>(DENTAL_SERVICES_DATA[0].title);
  const [expandedFaqServiceId, setExpandedFaqServiceId] = useState<string | null>(null);

  const categories = ['All', 'Restorative', 'Surgical', 'Cosmetic', 'Orthodontic', 'Pediatric', 'Preventive'];

  const filteredServices = DENTAL_SERVICES_DATA.filter((srv) => {
    const matchesCategory = selectedCategory === 'All' || srv.category === selectedCategory;
    const matchesSearch =
      srv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.highVolumeKeywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleSelectServiceToBook = (serviceTitle: string) => {
    setSelectedServiceForForm(serviceTitle);
    const formElement = document.getElementById('services-appointment-booking-anchor');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Stethoscope': return <Stethoscope className="w-6 h-6 text-blue-600" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-500" />;
      case 'Sun': return <Sun className="w-6 h-6 text-amber-500" />;
      case 'Smile': return <Smile className="w-6 h-6 text-blue-600" />;
      case 'Activity': return <Activity className="w-6 h-6 text-rose-500" />;
      case 'Heart': return <Heart className="w-6 h-6 text-pink-500" />;
      case 'Wand2': return <Wand2 className="w-6 h-6 text-purple-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-blue-600" />;
      case 'Zap': return <Zap className="w-6 h-6 text-emerald-600" />;
      default: return <Stethoscope className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <div className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Services Page Header with Dental Keywords */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Advanced Painless Dental Care in Kamareddy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Specialized Dental Services & Treatments
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            From single-visit painless Root Canal Treatments and German Dental Implants to Clear Aligners and Laser Teeth Whitening. All procedures are carried out using 100% sterilized German Class-B autoclaves.
          </p>
        </div>

        {/* High Volume Dental Keywords Banner */}
        <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3 text-slate-800 font-bold text-sm">
            <Tag className="w-4 h-4 text-blue-600" />
            <span>High-Volume Dental Search Topics in Kamareddy District:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {HIGH_VOLUME_DENTAL_KEYWORDS.map((kw, i) => (
              <span
                key={i}
                className="bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-medium px-3 py-1 rounded-lg border border-slate-200 transition-colors"
              >
                🔍 {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search treatments, RCT, Implants..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center flex-wrap gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group hover:border-blue-300"
            >
              <div className="p-6 space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {renderIcon(service.iconName)}
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {service.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                {/* High Volume Keywords for this specific treatment */}
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-slate-400 block mb-1.5 uppercase tracking-wider">
                    Related Search Keywords:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {service.highVolumeKeywords.slice(0, 3).map((kw, kIdx) => (
                      <span
                        key={kIdx}
                        className="bg-slate-50 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded border border-slate-200"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Clinical Benefits */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <span className="text-xs font-bold text-slate-800 block">Highlights & Benefits:</span>
                  {service.benefits.slice(0, 3).map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-1.5 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                {/* Duration & Price range */}
                <div className="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="flex items-center gap-1 text-slate-600 font-medium">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    <span>{service.duration}</span>
                  </span>
                  <span className="font-bold text-blue-900 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {service.priceEstimate}
                  </span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => handleSelectServiceToBook(service.title)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold py-2.5 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book This Treatment</span>
                </button>

                <button
                  onClick={() => setExpandedFaqServiceId(expandedFaqServiceId === service.id ? null : service.id)}
                  className="bg-white hover:bg-slate-100 text-slate-700 font-semibold p-2.5 rounded-lg border border-slate-200 text-xs transition-colors cursor-pointer"
                  title="View Procedure Details & FAQs"
                >
                  <HelpCircle className="w-4 h-4 text-slate-500" />
                </button>
              </div>

              {/* Expanded FAQs & Steps drawer */}
              {expandedFaqServiceId === service.id && (
                <div className="p-4 bg-blue-50/50 border-t border-blue-100 text-xs space-y-3 animate-in slide-in-from-top-2 duration-150">
                  <div>
                    <strong className="text-blue-950 font-bold block mb-1">Clinical Procedure Steps:</strong>
                    <ol className="list-decimal list-inside space-y-1 text-slate-700 pl-1">
                      {service.procedureSteps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  {service.faqs.map((faq, fIdx) => (
                    <div key={fIdx} className="bg-white p-2.5 rounded-lg border border-blue-200/60">
                      <span className="font-bold text-blue-900 block">Q: {faq.question}</span>
                      <p className="text-slate-600 mt-1">A: {faq.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Dedicated Embedded Appointment Booking Form on the Services Page */}
        <div id="services-appointment-booking-anchor" className="pt-8 scroll-mt-24">
          <div className="bg-slate-900 rounded-2xl p-6 sm:p-10 shadow-xl border border-slate-800 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Context & Helpline */}
              <div className="lg:col-span-5 space-y-5">
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Services Page Quick Reservation
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug">
                  Ready to Restore Your Healthy Smile?
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Fill in your details to lock your appointment token with our expert dental team in Ashok Nagar, Kamareddy. 
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3 bg-slate-800/80 p-3 rounded-lg border border-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="text-xs text-slate-200">
                      Selected Treatment: <strong className="text-white block sm:inline">{selectedServiceForForm}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-3 bg-slate-800/80 p-3 rounded-lg border border-slate-700">
                    <PhoneCall className="w-5 h-5 text-blue-400 shrink-0" />
                    <span className="text-xs text-slate-200">
                      Need help choosing? Call us directly: <strong className="text-white">{CLINIC_INFO.phonePrimary}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Form */}
              <div className="lg:col-span-7">
                <AppointmentForm
                  sourcePage="Services Page"
                  initialServiceId={selectedServiceForForm}
                  onBookingSuccess={onBookingSuccess}
                  className="text-slate-900"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
