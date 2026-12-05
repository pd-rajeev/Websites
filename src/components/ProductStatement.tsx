import React from 'react';
import { Headphones, PhoneCall, MessageSquare, ArrowRight, Network, Check } from 'lucide-react';

export const ProductStatement: React.FC = () => {
  return (
    <section id="product-statement" className="py-3 md:py-2 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-4">
            Unified Communication Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            One Intelligent Core. Every Customer Channel.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Deploy autonomous conversational agents across voice lines, carrier trunks, and digital endpoints without fragmenting business logic or customer context.
          </p>
        </div>

        {/* 3 Major Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: AI Voicebots */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-7 hover:border-brand-300 hover:shadow-card transition-all relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-brand-600 text-white flex items-center justify-center mb-6 shadow-md shadow-brand-600/20 group-hover:scale-105 transition-transform">
              <Headphones className="w-6 h-6" />
            </div>

            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-slate-900">AI Voicebots</h3>
              <span className="text-[11px] font-bold uppercase tracking-wider bg-brand-100 text-brand-800 px-2.5 py-0.5 rounded-full">01 PRIMARY</span>
            </div>

            <p className="text-slate-700 font-medium text-base mb-4">
              Sub-200ms Conversational Telephony
            </p>

            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              Voice agents that answer inbound lines, handle interruptions naturally, and execute transactions mid-call with human turn-taking.
            </p>

            <ul className="space-y-2 text-xs font-medium text-slate-600 pt-4 border-t border-slate-200">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-brand-600" />
                Sub-200ms streaming latency
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-brand-600" />
                Dynamic barge-in recovery
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-brand-600" />
                Warm human escalation
              </li>
            </ul>
          </div>

          {/* Card 2: AI Calling */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-7 hover:border-brand-300 hover:shadow-card transition-all relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-6 shadow-md shadow-blue-600/20 group-hover:scale-105 transition-transform">
              <PhoneCall className="w-6 h-6" />
            </div>

            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-slate-900">Autonomous Calling</h3>
              <span className="text-[11px] font-bold uppercase tracking-wider bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full">02 CALLING</span>
            </div>

            <p className="text-slate-700 font-medium text-base mb-4">
              High-Concurrency Inbound & Outbound
            </p>

            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              Replace rigid IVR trees with conversational routing and execute automated outbound campaigns with intelligent answering machine detection.
            </p>

            <ul className="space-y-2 text-xs font-medium text-slate-600 pt-4 border-t border-slate-200">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-blue-600" />
                Zero-ring instant pickup
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-blue-600" />
                Answering machine detection (AMD)
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-blue-600" />
                Programmatic dispatch APIs
              </li>
            </ul>
          </div>

          {/* Card 3: Website Chatbots */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-7 hover:border-brand-300 hover:shadow-card transition-all relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-6 shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>

            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-slate-900">Website Chatbots</h3>
              <span className="text-[11px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">03 CHAT</span>
            </div>

            <p className="text-slate-700 font-medium text-base mb-4">
              Continuous Omnichannel Engagement
            </p>

            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              Deploy web agents that share the exact same enterprise knowledge base, tool bindings, and operational logic as your telephony agents.
            </p>

            <ul className="space-y-2 text-xs font-medium text-slate-600 pt-4 border-t border-slate-200">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Shared RAG knowledge index
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Instant voice call escalation
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Real-time CRM lead capture
              </li>
            </ul>
          </div>

        </div>

        {/* Connected to Business Systems Banner */}
        <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-500/20 border border-brand-400/30 text-brand-400 flex items-center justify-center shrink-0">
              <Network className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">Direct Enterprise System Integration</h4>
              <p className="text-slate-400 text-sm mt-1">
                Synchronize caller context, extracted intents, and transactional outcomes directly with CRM, ERP, and database systems.
              </p>
            </div>
          </div>

          <a 
            href="#integrations"
            className="btn-primary bg-brand-600 hover:bg-brand-500 shrink-0 text-sm whitespace-nowrap"
          >
            <span>Explore Integrations</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
