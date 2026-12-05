import React from 'react';
import { Layers, ArrowRight, Server, ShieldCheck, Cpu, Network } from 'lucide-react';

export const SipVoicebots: React.FC = () => {
  return (
    <section id="sip" className="py-8 md:py-9 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Layers className="w-4 h-4 text-brand-600" />
            <span>Enterprise Infrastructure</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Native SIP & Enterprise Trunking.
          </h2>

          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            Connect directly to your existing PBX, SBC, or carrier trunks without replacing telephony hardware or re-routing phone numbers.
          </p>
        </div>

        {/* SIP Architecture Diagram (Prompt Spec) */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 sm:p-12 text-white mb-16 shadow-elevated">
          <div className="text-center mb-8">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">
              Enterprise Telephony Architecture
            </span>
            <h3 className="text-xl font-bold text-white">
              Carrier & SIP Integration Topology
            </h3>
          </div>

          {/* Diagram Flow Nodes */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center relative text-center">
            
            {/* Step 1 */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-slate-700 text-slate-300 flex items-center justify-center mx-auto mb-3">
                <Server className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-white">Business PBX / SBC</h4>
              <p className="text-[11px] text-slate-400 mt-1">Existing Carrier & Hardware</p>
            </div>

            <div className="hidden md:flex justify-center text-slate-500">
              <ArrowRight className="w-6 h-6 text-brand-400" />
            </div>
            <div className="md:hidden flex justify-center text-slate-500 my-1">
              <ArrowRight className="w-6 h-6 text-brand-400 rotate-90" />
            </div>

            {/* Step 2: SIP Trunk */}
            <div className="bg-brand-950/80 border border-brand-800/80 rounded-xl p-5 text-white">
              <div className="w-10 h-10 rounded-lg bg-brand-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md">
                <Network className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-brand-200">Secure SIP Trunk</h4>
              <p className="text-[11px] text-brand-300/80 mt-1">TLS / SRTP Encrypted</p>
            </div>

            <div className="hidden md:flex justify-center text-slate-500">
              <ArrowRight className="w-6 h-6 text-brand-400" />
            </div>
            <div className="md:hidden flex justify-center text-slate-500 my-1">
              <ArrowRight className="w-6 h-6 text-brand-400 rotate-90" />
            </div>

            {/* Step 3: NatVoice & AI Voicebot */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-white">NatVoice Voice AI</h4>
              <p className="text-[11px] text-slate-400 mt-1">Real-Time Autonomous Agent</p>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-400 font-mono">
            Full support for RTP streaming, G.711 / Opus codecs, and SIP REFER transfer commands.
          </div>
        </div>

        {/* Enterprise Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
            <ShieldCheck className="w-6 h-6 text-brand-600 mb-3" />
            <h4 className="font-bold text-slate-900 text-base mb-2">Preserve Telecom Investments</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Retain your carrier contracts, numbers, and internal routing while deploying scalable AI capacity.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
            <Layers className="w-6 h-6 text-brand-600 mb-3" />
            <h4 className="font-bold text-slate-900 text-base mb-2">Universal SIP Compatibility</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Standard SIP authentication compatible with Cisco, Avaya, Asterisk, FreePBX, and cloud SBCs.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
            <Cpu className="w-6 h-6 text-brand-600 mb-3" />
            <h4 className="font-bold text-slate-900 text-base mb-2">Sub-200ms Latency SLA</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Low-jitter media engine supporting G.711, Opus, and standard SIP REFER transfer protocols.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
