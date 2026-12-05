import React from 'react';
import { Network, Headphones, MessageSquare, PhoneCall, Cpu, Database, Wrench, Workflow, Server, ArrowDown } from 'lucide-react';

export const ProductEcosystem: React.FC = () => {
  return (
    <section className="py-8 md:py-9 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Network className="w-4 h-4 text-brand-600" />
            <span>Full-Stack Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            The NatVoice Technology Stack.
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            An integrated platform unifying carrier telephony, streaming inference, knowledge grounding, and enterprise system execution.
          </p>
        </div>

        {/* Central Architecture Map matching Prompt Section 15 Diagram */}
        <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-8 sm:p-12 shadow-card">

          {/* Top Brand Node */}
          <div className="flex flex-col items-center mb-6">
            <div className="bg-slate-900 text-white font-extrabold text-xl px-8 py-3.5 rounded-2xl shadow-md border border-slate-800 tracking-wider">
              NATVOICE
            </div>
            <div className="w-0.5 h-8 bg-slate-300 my-2" />
          </div>

          {/* Tier 1: Channels */}
          <div className="relative mb-6">
            <div className="hidden md:block h-0.5 bg-slate-300 max-w-xl mx-auto" />
            <div className="hidden md:grid grid-cols-3 max-w-xl mx-auto pt-2">
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
            </div>
            <div className="md:hidden flex justify-center py-2">
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 max-w-2xl mx-auto">
            <div className="bg-white border border-slate-200 rounded-xl p-4 font-bold text-sm text-slate-900 flex items-center justify-center gap-2 shadow-xs">
              <Headphones className="w-4 h-4 text-brand-600" />
              Voicebots
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 font-bold text-sm text-slate-900 flex items-center justify-center gap-2 shadow-xs">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              Chatbots
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 font-bold text-sm text-slate-900 flex items-center justify-center gap-2 shadow-xs">
              <PhoneCall className="w-4 h-4 text-blue-600" />
              AI Calling
            </div>
          </div>

          {/* Convergence to Agentic AI */}
          <div className="relative mb-6">
            <div className="hidden md:grid grid-cols-3 max-w-xl mx-auto pb-2">
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
            </div>
            <div className="hidden md:block h-0.5 bg-slate-300 max-w-xl mx-auto" />
            <div className="w-0.5 h-8 bg-slate-300 mx-auto my-2" />
          </div>

          {/* Central Core: Agentic AI */}
          <div className="flex flex-col items-center mb-6">
            <div className="bg-brand-600 text-white font-bold text-base px-6 py-3 rounded-xl shadow-md border border-brand-500 flex items-center gap-2">
              <Cpu className="w-5 h-5" />
              Agentic AI Engine
            </div>
            <div className="w-0.5 h-8 bg-slate-300 my-2" />
          </div>

          {/* Tier 2: Intelligence & Execution */}
          <div className="relative mb-6">
            <div className="hidden md:block h-0.5 bg-slate-300 max-w-xl mx-auto" />
            <div className="hidden md:grid grid-cols-3 max-w-xl mx-auto pt-2">
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
            </div>
            <div className="md:hidden flex justify-center py-2">
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 max-w-2xl mx-auto">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 font-bold text-xs text-amber-900 flex items-center justify-center gap-2">
              <Database className="w-4 h-4 text-amber-600" />
              Knowledge
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3.5 font-bold text-xs text-indigo-900 flex items-center justify-center gap-2">
              <Wrench className="w-4 h-4 text-indigo-600" />
              Tools
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 font-bold text-xs text-emerald-900 flex items-center justify-center gap-2">
              <Workflow className="w-4 h-4 text-emerald-600" />
              Workflows
            </div>
          </div>

          {/* Bottom Convergence to Business Systems */}
          <div className="relative mb-6">
            <div className="hidden md:grid grid-cols-3 max-w-xl mx-auto pb-2">
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-400" /></div>
            </div>
            <div className="hidden md:block h-0.5 bg-slate-300 max-w-xl mx-auto" />
            <div className="w-0.5 h-8 bg-slate-300 mx-auto my-2" />
          </div>

          <div className="bg-slate-900 text-white font-bold text-base py-3 px-6 rounded-xl max-w-md mx-auto flex items-center justify-center gap-2 shadow-md">
            <Server className="w-5 h-5 text-emerald-400" />
            Business Systems & Integrations
          </div>

        </div>

      </div>
    </section>
  );
};
