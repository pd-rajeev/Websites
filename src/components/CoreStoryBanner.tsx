import React from 'react';
import { Sparkles, Activity, ShieldCheck, Zap } from 'lucide-react';

export const CoreStoryBanner: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-slate-900 text-white border-y border-slate-800 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.08),transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-950 border border-brand-800 text-brand-400 text-xs font-mono uppercase tracking-widest mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Enterprise Benchmark</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Engineered for Latency, Precision, and Scale.
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-12">
          From the initial RTP audio packet to deterministic database execution—NatVoice delivers enterprise voice intelligence where downtime and latency are non-negotiable.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-left">
            <div className="w-10 h-10 rounded-xl bg-brand-900/50 text-brand-400 border border-brand-800 flex items-center justify-center mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold text-white mb-1">&lt; 200ms</div>
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Turn-Taking Latency</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Bi-directional streaming pipeline ensuring instantaneous responses and natural conversational flow.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-left">
            <div className="w-10 h-10 rounded-xl bg-emerald-900/50 text-emerald-400 border border-emerald-800 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold text-white mb-1">100%</div>
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Knowledge Grounded</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Strict enterprise RAG guardrails that eliminate hallucinations and enforce corporate compliance.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-left">
            <div className="w-10 h-10 rounded-xl bg-blue-900/50 text-blue-400 border border-blue-800 flex items-center justify-center mb-4">
              <Activity className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold text-white mb-1">Zero</div>
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Hardware Rebuild</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Layer seamlessly over existing PBX, carrier trunks, and numbers without hardware replacement.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
