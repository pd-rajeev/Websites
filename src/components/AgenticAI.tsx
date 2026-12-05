import React, { useState } from 'react';
import { 
  Cpu, 
  ArrowRight, 
  BrainCircuit, 
  Database, 
  Wrench, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  Calendar, 
  UserCheck, 
  RefreshCw, 
  Layers,
  Sparkles,
  Server
} from 'lucide-react';

export const AgenticAI: React.FC = () => {
  const [activeStep, setActiveStep] = useState(2);

  const steps = [
    {
      step: '01',
      title: 'Customer Input',
      desc: 'Voice audio via Phone/SIP or text chat from website visitor.',
      icon: UserCheck,
      color: 'bg-slate-100 text-slate-700',
    },
    {
      step: '02',
      title: 'AI Agent Core',
      desc: 'Sub-200ms speech recognition & streaming language model.',
      icon: Cpu,
      color: 'bg-brand-100 text-brand-700',
    },
    {
      step: '03',
      title: 'Understand',
      desc: 'Extract intent, parameters, sentiment & dialogue history.',
      icon: BrainCircuit,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      step: '04',
      title: 'Reason & Select Tool',
      desc: 'Determine business logic rules, policy check & safety constraints.',
      icon: Layers,
      color: 'bg-indigo-100 text-indigo-700',
    },
    {
      step: '05',
      title: 'Use Knowledge / Tools',
      desc: 'Execute real-time API tools, database queries & KB lookup.',
      icon: Wrench,
      color: 'bg-amber-100 text-amber-700',
    },
    {
      step: '06',
      title: 'Take Action & Update',
      desc: 'Update CRM, send SMS confirmation, trigger webhook or escalate.',
      icon: CheckCircle2,
      color: 'bg-emerald-100 text-emerald-700',
    }
  ];

  const agenticCapabilities = [
    "Multi-Turn Context & Dialogue Memory",
    "Deterministic Tool & Function Calling",
    "Live Vector Knowledge Base RAG",
    "Dynamic Business Logic & Policy Routing",
    "Autonomous Database & CRM Write-backs",
    "Context-Preserving Warm Human Handoff"
  ];

  return (
    <section id="agentic" className="py-9 md:py-9 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Agentic AI Badge */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
            <Cpu className="w-4 h-4 text-brand-600 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Autonomous Intelligence</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            From Voice Recognition to Deterministic Action.
          </h2>

          <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
            Beyond static decision trees: NatVoice reasons dynamically, executes API functions, and resolves operational workflows in mid-conversation.
          </p>
        </div>

        {/* Interactive Visual Architecture Flow Diagram (Prompt Spec) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-10 mb-16">
          <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-8">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-brand-600" />
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                Agentic Execution Pipeline
              </h3>
            </div>
            <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-mono">
              Live Reasoning Loop
            </span>
          </div>

          {/* Flow Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 relative">
            {steps.map((s, index) => {
              const Icon = s.icon;
              const isActive = activeStep === index;
              return (
                <div 
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isActive 
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-[1.02]' 
                      : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-slate-300 hover:bg-slate-100/80'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-xs font-mono font-bold ${isActive ? 'text-brand-400' : 'text-slate-400'}`}>
                        {s.step}
                      </span>
                      <div className={`p-2 rounded-lg ${isActive ? 'bg-slate-800 text-brand-400' : s.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h4 className={`font-bold text-sm mb-1 ${isActive ? 'text-white' : 'text-slate-900'}`}>
                      {s.title}
                    </h4>
                    <p className={`text-xs ${isActive ? 'text-slate-300' : 'text-slate-500'} leading-normal`}>
                      {s.desc}
                    </p>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                      <div className="w-6 h-6 rounded-full bg-white border border-slate-300 flex items-center justify-center text-slate-400 shadow-xs">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Simple Linear Flow Summary String */}
          <div className="mt-8 pt-6 border-t border-slate-100 bg-slate-50 rounded-xl p-4 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-700">
            <span>Customer</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-200">AI Agent</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            <span>Understand</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            <span>Reason</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            <span>Use Knowledge / Tools</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            <span>Take Action</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Business System</span>
          </div>
        </div>

        {/* Traditional Script Bots vs NatVoice Agentic AI Table Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Traditional Script Bots */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-6">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Traditional Voice & IVR Bots</h3>
                <p className="text-xs text-slate-500">Rigid rule trees & pre-recorded scripts</p>
              </div>
            </div>

            <ul className="space-y-3.5 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">&times;</span>
                <span>Requires strict key presses (Press 1 for Sales, Press 2 for Support)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">&times;</span>
                <span>Fails immediately when callers interrupt or speak naturally</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">&times;</span>
                <span>Cannot access live CRM databases or execute custom APIs</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">&times;</span>
                <span>Limited to answering generic static FAQs</span>
              </li>
            </ul>
          </div>

          {/* NatVoice Agentic AI */}
          <div className="lg:col-span-7 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-elevated">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-md">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg flex items-center gap-2">
                    NatVoice Agentic AI
                    <span className="bg-brand-500 text-white text-[10px] uppercase font-mono px-2 py-0.5 rounded font-bold">Autonomous</span>
                  </h3>
                  <p className="text-xs text-slate-400">Contextual reasoning & tool execution</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {agenticCapabilities.map((cap, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-200 bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>

            <div className="p-3.5 bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Ready to see Agentic AI in action?</span>
              <a href="#voicebots" className="text-brand-400 font-semibold hover:text-brand-300 flex items-center gap-1">
                <span>View Voicebot Features</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
