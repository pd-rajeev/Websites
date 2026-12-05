import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onOpenModal: (action: string) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenModal }) => {
  return (
    <section id="pricing" className="py-20 md:py-24 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="max-w-3xl mx-auto">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold tracking-wide uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            <span>Fast Setup · Zero Disruption</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Ready to Automate Your Customer Calls & WhatsApp?
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto mb-10">
            Join clinics, restaurants, and fast-growing businesses that never miss a customer inquiry. Setup takes just 3 to 5 business days.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => onOpenModal('connect-natvoice')}
              className="btn-primary text-sm sm:text-base px-7 py-3.5 w-full sm:w-auto font-semibold shadow-sm"
            >
              <span>Schedule a Product Walkthrough</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button 
              onClick={() => onOpenModal('connect-natvoice')}
              className="btn-secondary text-sm sm:text-base px-7 py-3.5 w-full sm:w-auto bg-slate-800 text-white border-slate-700 hover:bg-slate-750 font-semibold"
            >
              <span>Get Custom Quote</span>
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Keep Your Existing Phone Numbers
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Tailored WhatsApp & Voice Flows
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Dedicated Account Setup Manager
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
