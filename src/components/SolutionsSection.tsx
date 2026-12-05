import React, { useState } from 'react';
import { Headphones, TrendingUp, Calendar, PhoneOutgoing, PhoneCall, RefreshCw, Workflow, ArrowRight, CheckCircle2 } from 'lucide-react';

export const SolutionsSection: React.FC = () => {
  const [activeSolution, setActiveSolution] = useState(0);

  const solutions = [
    {
      id: 'support',
      title: "Customer Support",
      short: "24/7 First-Call Resolution",
      icon: Headphones,
      badge: "Inbound Support",
      headline: "Instant resolution for high-frequency customer inquiries.",
      desc: "Handle billing inquiries, status lookups, and account verifications instantly without hold times or staffing bottlenecks.",
      metrics: ["85% Instant Resolution", "Sub-200ms Latency", "Warm SIP Transfer"],
      workflow: [
        "Inbound call or chat request received",
        "Caller verified via CRM phone record",
        "Knowledge retrieval extracts verified policy",
        "Ticket updated and summarized in CRM"
      ]
    },
    {
      id: 'sales',
      title: "Lead Qualification",
      short: "Sub-30s Lead Engagement",
      icon: TrendingUp,
      badge: "Revenue Acceleration",
      headline: "Engage, qualify, and book inbound prospects in seconds.",
      desc: "Initiate immediate outbound voice calls upon form submission. Qualify budget, timeline, and requirements before scheduling meetings.",
      metrics: ["< 30s Speed-to-Lead", "3.4x Contact Rate", "Direct Calendar Booking"],
      workflow: [
        "Web form webhook received",
        "Autonomous outbound call placed",
        "Qualification criteria verified",
        "Qualified lead booked on AE calendar"
      ]
    },
    {
      id: 'scheduling',
      title: "Autonomous Scheduling",
      short: "Multi-Turn Calendar Booking",
      icon: Calendar,
      badge: "Calendar Automation",
      headline: "Eliminate appointment scheduling and confirmation friction.",
      desc: "Enable natural conversational calendar bookings, reschedules, and cancellations directly integrated with Google Calendar and Outlook.",
      metrics: ["65% No-Show Reduction", "Bi-directional Calendar Sync", "Instant SMS Confirmation"],
      workflow: [
        "Caller requests date or time change",
        "Agent queries live calendar API",
        "Time slot locked & calendar updated",
        "SMS confirmation dispatched"
      ]
    },
    {
      id: 'outbound',
      title: "Outbound Outreach",
      short: "Proactive Event Campaigns",
      icon: PhoneOutgoing,
      badge: "Proactive Operations",
      headline: "Event-driven campaigns with intelligent answering machine detection.",
      desc: "Automate post-service check-ins, payment notifications, and renewal campaigns with answering machine detection and CRM write-backs.",
      metrics: ["10,000 Concurrent Calls", "Accurate AMD Detection", "Real-Time Campaign ROI"],
      workflow: [
        "Outbound batch job triggered via API",
        "Answering machine detection check",
        "Personalized dialogue executed",
        "Call telemetry logged to database"
      ]
    },
    {
      id: 'reception',
      title: "Intelligent Call Routing",
      short: "Zero-Dial-Pad Receptionist",
      icon: PhoneCall,
      badge: "Telephony Routing",
      headline: "Replace rigid phone trees with natural voice routing.",
      desc: "Replace traditional DTMF keypads with an AI receptionist that understands spoken department requests and executes warm SIP transfers.",
      metrics: ["Zero Keypad Friction", "SIP REFER Direct Transfer", "Multi-Language Recognition"],
      workflow: [
        "Main line answered instantaneously",
        "Caller states department or contact",
        "Agent verifies availability & extension",
        "Warm SIP transfer executed"
      ]
    },
    {
      id: 'custom',
      title: "Custom Workflows",
      short: "Bespoke System Integrations",
      icon: Workflow,
      badge: "Custom Logic",
      headline: "Bespoke logic engineered for unique business operations.",
      desc: "Define custom agent personas, REST API bindings, and deterministic business rules to match your organization's exact workflows.",
      metrics: ["Custom REST & Webhooks", "Deterministic Guardrails", "Dedicated Sandbox Staging"],
      workflow: [
        "Custom API tool schemas bound",
        "Safety guardrails and tone verified",
        "Staging sandbox evaluation passed",
        "Deployed to production SIP trunks"
      ]
    }
  ];

  const current = solutions[activeSolution];

  return (
    <section id="solutions" className="py-8 md:py-9 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Workflow className="w-4 h-4" />
            <span>Enterprise Solutions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Engineered for Core Operational Workflows.
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Deploy specialized conversational agents designed for high-impact bottlenecks across customer support, revenue, and telephony.
          </p>
        </div>

        {/* Tabbed Solutions Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Solution Tabs (4 cols) */}
          <div className="lg:col-span-4 space-y-2">
            {solutions.map((sol, idx) => {
              const Icon = sol.icon;
              const isActive = activeSolution === idx;
              return (
                <button
                  key={sol.id}
                  onClick={() => setActiveSolution(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                    isActive 
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md' 
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100/70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{sol.title}</h4>
                      <p className={`text-xs ${isActive ? 'text-slate-400' : 'text-slate-500'}`}>{sol.short}</p>
                    </div>
                  </div>

                  {isActive && <ArrowRight className="w-4 h-4 text-brand-400" />}
                </button>
              );
            })}
          </div>

          {/* Active Solution Detail Display Card (8 cols) */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-card">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-50 text-brand-700 font-bold text-xs mb-4 border border-brand-200">
              {current.badge}
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
              {current.headline}
            </h3>

            <p className="text-slate-600 text-base leading-relaxed mb-8">
              {current.desc}
            </p>

            {/* Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              {current.metrics.map((m, i) => (
                <div key={i} className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-center">
                  <span className="text-xs font-bold text-slate-900 flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    {m}
                  </span>
                </div>
              ))}
            </div>

            {/* Workflow Steps Sequence */}
            <div className="bg-slate-900 rounded-xl p-5 text-white">
              <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-4">
                Automated Execution Flow
              </h4>

              <div className="space-y-3 text-xs">
                {current.workflow.map((step, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700">
                    <span className="w-5 h-5 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                      {sIdx + 1}
                    </span>
                    <span className="text-slate-200 font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
