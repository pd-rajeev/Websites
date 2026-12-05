import React from 'react';
import { Database, FileText, HelpCircle, Shield, ArrowRight, CheckCircle2, RefreshCw, BookOpen } from 'lucide-react';

export const KnowledgeBaseSection: React.FC = () => {

  const sources = [
    { name: "Documents", desc: "PDFs, Word docs, manual guides", icon: FileText },
    { name: "FAQs", desc: "Standard Q&A pairs & support docs", icon: HelpCircle },
    { name: "Policies", desc: "Return policies, terms & compliance rules", icon: Shield },
    { name: "Product Information", desc: "Catalogs, SKU details & pricing sheets", icon: Database },
    { name: "Services & Schedules", desc: "Operating hours, service boundaries", icon: BookOpen }
  ];

  return (
    <section id="knowledge" className="py-8 md:py-9 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Database className="w-4 h-4 text-amber-600" />
            <span>Grounding & Verification</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Zero-Hallucination Knowledge Grounding.
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Ground agent responses strictly in your enterprise documentation, product catalogs, and operating policies with verifiable citations.
          </p>
        </div>

        {/* Visual Flow Diagram (Prompt Requirement) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-10 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-lg font-bold text-slate-900">
              Knowledge Grounding Pipeline
            </h3>
            <p className="text-xs text-slate-500 mt-1">Instant vector index update across phone & chat</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            
            {/* Input Sources List (5 cols) */}
            <div className="lg:col-span-5 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">1. Knowledge Sources</span>
              {sources.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs">{s.name}</h4>
                      <p className="text-[11px] text-slate-500">{s.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Middle Arrow (2 cols) */}
            <div className="lg:col-span-2 flex flex-col items-center justify-center my-4 lg:my-0">
              <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-md">
                <ArrowRight className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono text-slate-400 mt-1">Auto Vector Sync</span>
            </div>

            {/* Central NatVoice Knowledge & Output Agents (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 shadow-md text-center">
                <div className="w-10 h-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center mx-auto mb-2 font-bold">
                  <Database className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-base text-white">NatVoice Knowledge Engine</h4>
                <p className="text-xs text-slate-400 mt-1">RAG Retrieval with zero hallucination guardrails</p>
              </div>

              <div className="flex justify-center">
                <ArrowRight className="w-4 h-4 text-slate-400 rotate-90" />
              </div>

              <div className="bg-brand-50 border border-brand-200 text-brand-900 rounded-xl p-4 text-center font-bold text-sm flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600" />
                <span>AI Voicebot & Chatbot Powered</span>
              </div>
            </div>

          </div>
        </div>

        {/* Knowledge Sync Preview Widget */}
        <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="font-bold text-base text-white">Instant Sync & Live Re-indexing</h4>
            <p className="text-xs text-slate-400">
              When you update business policies or pricing, NatVoice immediately updates active call agents without re-training models.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-emerald-400 font-mono flex items-center gap-1.5 bg-emerald-950 border border-emerald-800 px-3 py-1.5 rounded-lg">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              Auto-Sync: Enabled
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
