import React, { useState } from 'react';
import { X, Sparkles, AlertCircle, ArrowRight, CheckCircle2, Stethoscope, PhoneCall } from 'lucide-react';
import { SYMPTOM_CHECKER_ITEMS, CLINIC_INFO } from '../data/dentalData';

interface SmileAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTreatmentToBook: (treatmentTitle: string) => void;
}

export const SmileAssessmentModal: React.FC<SmileAssessmentModalProps> = ({
  isOpen,
  onClose,
  onSelectTreatmentToBook,
}) => {
  const [selectedSymptomId, setSelectedSymptomId] = useState<string | null>(null);

  if (!isOpen) return null;

  const selectedItem = SYMPTOM_CHECKER_ITEMS.find((s) => s.id === selectedSymptomId);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative border-b border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 p-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Dental Symptom & Treatment Checker</h3>
              <p className="text-xs text-slate-300">
                Identify the right dental treatment for your toothache or smile concern.
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Select your main tooth symptom:
          </p>

          <div className="space-y-2">
            {SYMPTOM_CHECKER_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedSymptomId(item.id)}
                className={`w-full text-left p-3 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  selectedSymptomId === item.id
                    ? 'bg-blue-50 border-blue-500 text-blue-950 font-bold ring-2 ring-blue-200'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{item.symptom}</span>
                <span className="text-xs text-blue-600 shrink-0 font-bold">Select</span>
              </button>
            ))}
          </div>

          {/* Diagnostic Result */}
          {selectedItem && (
            <div className="mt-4 p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-3 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-blue-900">Recommended Treatment:</span>
                <span className="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded text-[11px]">
                  {selectedItem.urgency}
                </span>
              </div>

              <div className="text-base font-extrabold text-blue-950">
                🦷 {selectedItem.likelyTreatment}
              </div>

              <button
                onClick={() => {
                  onSelectTreatmentToBook(selectedItem.likelyTreatment);
                  onClose();
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold py-2.5 px-4 rounded-lg text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <Stethoscope className="w-4 h-4" />
                <span>Book Appointment for {selectedItem.likelyTreatment}</span>
              </button>
            </div>
          )}

          {/* Emergency note */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Severe swelling or accident?</span>
            <a
              href={`tel:${CLINIC_INFO.emergencyPhone.replace(/\s+/g, '')}`}
              className="text-rose-600 font-bold hover:underline flex items-center gap-1"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call 24/7 Dental Emergency</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
