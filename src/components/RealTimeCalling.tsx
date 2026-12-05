import React, { useState } from 'react';
import { 
  PhoneCall, 
  PhoneIncoming, 
  PhoneOutgoing, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Zap, 
  Sliders, 
  Calendar, 
  UserCheck, 
  FileText, 
  Bell, 
  HelpCircle,
  TrendingUp,
  Target,
  ListTodo
} from 'lucide-react';

export const RealTimeCalling: React.FC = () => {
  const [activeDirection, setActiveDirection] = useState<'inbound' | 'outbound'>('inbound');

  const callingExamples = [
    { title: "Speed-to-Lead Qualification", desc: "Instantly call web form submissions to qualify budget, urgency, and decision criteria.", icon: TrendingUp },
    { title: "Autonomous Scheduling", desc: "Real-time calendar availability lookup, booking, and automated SMS confirmations.", icon: Calendar },
    { title: "High-Volume Inbound Support", desc: "Zero-wait customer assistance with instant CRM context lookup and first-call resolution.", icon: HelpCircle },
    { title: "Targeted Outbound Outreach", desc: "Execute programmatic outbound campaigns with intelligent answering machine detection.", icon: Target }
  ];

  return (
    <section id="calling" className="py-12 md:py-14 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
            <PhoneCall className="w-4 h-4" />
            <span>Telephony Automation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Autonomous Inbound & Outbound Calling.
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Replace legacy IVRs with conversational intelligence that answers instantly, understands natural speech, and executes complex operational workflows.
          </p>
        </div>

        {/* Inbound vs Outbound Toggle Showcase */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8 mb-16">
          
          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 max-w-md w-full">
              <button
                onClick={() => setActiveDirection('inbound')}
                className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  activeDirection === 'inbound'
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PhoneIncoming className="w-4 h-4" />
                Inbound Calling
              </button>

              <button
                onClick={() => setActiveDirection('outbound')}
                className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  activeDirection === 'outbound'
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PhoneOutgoing className="w-4 h-4" />
                Outbound Calling
              </button>
            </div>
          </div>

          {/* Detailed Direction Card */}
          {activeDirection === 'inbound' ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-brand-700 bg-brand-50 px-3 py-1 rounded-md border border-brand-200">
                  <PhoneIncoming className="w-4 h-4" />
                  Inbound Telephony Architecture
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Direct Inbound Voice Resolution
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Eliminate caller hold times and frustrating multi-level phone trees. When a customer dials your number, NatVoice immediately answers with a natural AI agent grounded in your business logic.
                </p>
                <ul className="space-y-2 text-xs font-semibold text-slate-700 pt-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Instant answer without ringing delay
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Automated caller lookup from CRM records
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Infinite concurrent call handling
                  </li>
                </ul>
              </div>

              <div className="md:col-span-5 bg-slate-900 rounded-xl p-6 text-white space-y-4 border border-slate-800">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-3 border-b border-slate-800">
                  <span>INBOUND CALL EVENT</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Connected
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-800 p-2.5 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">Caller:</span>
                    <span className="font-semibold text-white">+1 (555) 948-2031 (VIP Account)</span>
                  </div>
                  <div className="bg-slate-800 p-2.5 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">Action Executed:</span>
                    <span className="font-semibold text-brand-400">Escalation Transfer &rarr; Tier 2 Technical Support</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-brand-700 bg-brand-50 px-3 py-1 rounded-md border border-brand-200">
                  <PhoneOutgoing className="w-4 h-4" />
                  Outbound Telephony Workflows
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Automated Outbound Voice Campaigns
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Trigger automated phone calls directly from your CRM or backend when key events occur—such as new high-value signups, booking confirmations, or urgent service notifications.
                </p>
                <ul className="space-y-2 text-xs font-semibold text-slate-700 pt-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Sub-30 second speed-to-lead response
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Intelligent answering machine detection (AMD)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Dynamic parameter injection from contact variables
                  </li>
                </ul>
              </div>

              <div className="md:col-span-5 bg-slate-900 rounded-xl p-6 text-white space-y-4 border border-slate-800">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-3 border-b border-slate-800">
                  <span>OUTBOUND DISPATCH LOG</span>
                  <span className="text-blue-400 flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    Webhook Triggered
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-800 p-2.5 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">Campaign Target:</span>
                    <span className="font-semibold text-white">HubSpot Qualified Lead Batch #409</span>
                  </div>
                  <div className="bg-slate-800 p-2.5 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">Outcome:</span>
                    <span className="font-semibold text-emerald-400">Appointment Booked & CRM Updated</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Visual Flow Diagram (Prompt Spec) */}
          <div className="mt-10 pt-8 border-t border-slate-200">
            <h4 className="text-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">
              Real-Time AI Calling Execution Path
            </h4>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-slate-800">
              <div className="px-3.5 py-2 rounded-lg bg-slate-100 border border-slate-200 flex items-center gap-1.5">
                <PhoneCall className="w-4 h-4 text-slate-600" />
                Phone Call
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
              <div className="px-3.5 py-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-blue-600" />
                Real-Time Speech
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
              <div className="px-3.5 py-2 rounded-lg bg-brand-50 border border-brand-200 text-brand-800 flex items-center gap-1.5">
                <PhoneCall className="w-4 h-4 text-brand-600" />
                AI Agent
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
              <div className="px-3.5 py-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-amber-600" />
                Knowledge + Tools
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
              <div className="px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Business Action
              </div>
            </div>
          </div>

        </div>

        {/* 8 Practical Business Examples Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {callingExamples.map((ex, idx) => {
            const Icon = ex.icon;
            return (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-brand-300 hover:shadow-card transition-all">
                <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-brand-600" />
                </div>
                <h4 className="font-bold text-slate-900 text-base mb-1">{ex.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{ex.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
