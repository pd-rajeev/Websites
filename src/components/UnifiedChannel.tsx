import React from 'react';
import { Bot, PhoneCall, Layers, MessageSquare, Server, ArrowDown, Sparkles } from 'lucide-react';

export const UnifiedChannel: React.FC = () => {
  return (
    <section className="py-8 md:py-8 bg-slate-900 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-950 border border-brand-800 text-brand-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Omnichannel Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            One Core Intelligence. Every Channel.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Configure enterprise instructions, safety policies, and tool schemas once. Deploy uniformly across voice calls, SIP trunks, and digital endpoints.
          </p>
        </div>

        {/* Technical Architecture Diagram Matching Prompt Diagram */}
        <div className="max-w-4xl mx-auto bg-slate-950 rounded-2xl border border-slate-800 p-8 sm:p-12 shadow-elevated">

          {/* Top Node: Single AI Agent */}
          <div className="flex flex-col items-center mb-6">
            <div className="bg-brand-600 border-2 border-brand-400 text-white px-6 py-4 rounded-2xl font-bold text-lg flex items-center gap-3 shadow-lg shadow-brand-600/30">
              <Bot className="w-6 h-6" />
              <span>NatVoice AI Agent Core</span>
            </div>
            <p className="text-xs text-slate-400 mt-2 font-mono">Centralized Business Knowledge & Rules Engine</p>
            <div className="w-0.5 h-8 bg-slate-700 my-2" />
          </div>

          {/* Middle Branching Line */}
          <div className="relative mb-6">
            <div className="hidden md:block h-0.5 bg-slate-700 max-w-2xl mx-auto" />
            <div className="hidden md:grid grid-cols-3 max-w-2xl mx-auto pt-2">
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-500" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-500" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-500" /></div>
            </div>
            <div className="md:hidden flex justify-center py-2">
              <ArrowDown className="w-4 h-4 text-slate-500" />
            </div>
          </div>

          {/* 3 Channels Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 max-w-3xl mx-auto">

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col items-center">
              <PhoneCall className="w-6 h-6 text-brand-400 mb-2" />
              <span className="font-bold text-sm text-white">Voice Calls</span>
              <span className="text-[11px] text-slate-400 mt-1">Inbound / Outbound</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col items-center">
              <Layers className="w-6 h-6 text-blue-400 mb-2" />
              <span className="font-bold text-sm text-white">SIP Infrastructure</span>
              <span className="text-[11px] text-slate-400 mt-1">Supported SIP Providers</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col items-center">
              <MessageSquare className="w-6 h-6 text-emerald-400 mb-2" />
              <span className="font-bold text-sm text-white">Website Chat</span>
              <span className="text-[11px] text-slate-400 mt-1">Omnichannel Web Widget</span>
            </div>

          </div>

          {/* Bottom Converging Line */}
          <div className="relative mb-6">
            <div className="hidden md:grid grid-cols-3 max-w-2xl mx-auto pb-2">
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-500" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-500" /></div>
              <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-500" /></div>
            </div>
            <div className="hidden md:block h-0.5 bg-slate-700 max-w-2xl mx-auto" />
            <div className="w-0.5 h-8 bg-slate-700 mx-auto my-2" />
          </div>

          {/* Bottom Node: Business Systems */}
          <div className="flex flex-col items-center">
            <div className="bg-slate-800 border border-slate-700 text-emerald-400 px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2">
              <Server className="w-5 h-5" />
              <span>Connected Business Systems & Workflows</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-2 font-mono">CRM &bull; Scheduling &bull; Databases &bull; REST APIs</p>
          </div>

        </div>

      </div>
    </section>
  );
};
