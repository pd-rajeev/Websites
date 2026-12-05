import React from 'react';
import { ShieldCheck, Phone, Layers, Headphones, MessageSquare, Database, Workflow, UserCheck, Code2, BarChart3, ArrowRight } from 'lucide-react';

interface EnterpriseProps {
  onOpenModal: (action: string) => void;
}

export const EnterpriseSection: React.FC<EnterpriseProps> = ({ onOpenModal }) => {
  const highlights = [
    { title: "High-Availability Architecture", desc: "Redundant SIP ingress with multi-region failover and 99.99% uptime SLA.", icon: Layers },
    { title: "Sub-200ms Global RTP", desc: "Low-jitter packet streaming optimized for instantaneous voice turn-taking.", icon: Headphones },
    { title: "Enterprise Security & Isolation", desc: "Tenant isolation, TLS/SRTP media encryption, and strict data governance.", icon: ShieldCheck },
    { title: "PBX & Carrier Interconnect", desc: "Universal compatibility with Cisco, Avaya, FreePBX, Asterisk, and cloud SBCs.", icon: Phone },
    { title: "Complete Telemetry & Audit", desc: "Real-time call transcripts, latency tracking, sentiment scores, and audit logs.", icon: BarChart3 }
  ];

  return (
    <section id="enterprise" className="py-8 md:py-9 bg-slate-50 relative overflow-hidden border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Enterprise Readiness</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Engineered for Mission-Critical Telephony.
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Deploy voice AI with the reliability, security, and sub-200ms latency demanded by enterprise infrastructure and operations teams.
          </p>
        </div>

        {/* 5 Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {highlights.map((h, idx) => {
            const Icon = h.icon;
            return (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-card hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mb-1.5">{h.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{h.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise Call to Action Banner */}
        <div className="bg-slate-900 rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-elevated border border-slate-800">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-2xl font-bold text-white">Evaluate NatVoice for Enterprise Operations</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Schedule a technical architecture review to inspect supported SIP interconnects, custom tool integrations, and staging sandbox access.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button 
              onClick={() => onOpenModal('talk-sales')}
              className="btn-primary text-sm px-6 py-3"
            >
              <span>Talk to Sales</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => onOpenModal('get-started')}
              className="btn-secondary text-sm px-6 py-3 bg-slate-800 text-white border-slate-700 hover:bg-slate-700"
            >
              <span>Get Started</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
