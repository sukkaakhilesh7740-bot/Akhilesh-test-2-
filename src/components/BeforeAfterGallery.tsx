import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Award, Calendar } from 'lucide-react';
import { BEFORE_AFTER_CASES_DATA } from '../data/dentalData';

interface BeforeAfterGalleryProps {
  onOpenBooking: () => void;
}

export const BeforeAfterGallery: React.FC<BeforeAfterGalleryProps> = ({ onOpenBooking }) => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const currentCase = BEFORE_AFTER_CASES_DATA[activeCaseIndex];

  return (
    <section className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">
            Clinical Smile Makeovers
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Real Patient Smile Transformations in Kamareddy
          </h2>
          <p className="text-slate-600 text-sm">
            Proven clinical results across Teeth Aligners, Dental Implants, and Laser Whitening.
          </p>
        </div>

        {/* Case Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {BEFORE_AFTER_CASES_DATA.map((c, index) => (
            <button
              key={c.id}
              onClick={() => setActiveCaseIndex(index)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeCaseIndex === index
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Active Transformation Display */}
        <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Before / After Images */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {/* Before */}
              <div className="space-y-2">
                <div className="relative rounded-lg overflow-hidden aspect-4/3 bg-slate-100 shadow-inner">
                  <img
                    src={currentCase.beforeImage}
                    alt={`${currentCase.title} Before`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 bg-slate-900/80 text-rose-300 text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-xs">
                    BEFORE
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 text-center font-medium">Initial Condition</p>
              </div>

              {/* After */}
              <div className="space-y-2">
                <div className="relative rounded-lg overflow-hidden aspect-4/3 bg-blue-50 shadow-inner ring-2 ring-blue-500/30">
                  <img
                    src={currentCase.afterImage}
                    alt={`${currentCase.title} After`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                    AFTER TREATMENT
                  </span>
                </div>
                <p className="text-[11px] text-blue-700 text-center font-bold">Transformed Smile</p>
              </div>
            </div>

            {/* Case Details */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>{currentCase.treatmentType}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                {currentCase.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {currentCase.description}
              </p>

              <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-1.5 text-xs text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Treatment Duration:</span>
                  <span className="font-bold text-slate-900">{currentCase.timeTaken}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Patient Origin:</span>
                  <span className="font-bold text-slate-900">{currentCase.patientAge}</span>
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                {currentCase.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenBooking}
                  className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold py-2.5 px-4 rounded-lg text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Get Similar Smile Transformation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
