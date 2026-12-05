import React, { useState } from 'react';
import { 
  Smartphone, 
  LayoutDashboard, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  X,
  Lock,
  Server,
  KeyRound
} from 'lucide-react';

export const ArchitectureSecurity: React.FC = () => {
  const [techModalOpen, setTechModalOpen] = useState(false);

  return (
    <section id="how-it-works" className="py-24 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold tracking-wide uppercase mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-600" />
            <span>Easy Onboarding, Privacy & Reliability</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Designed for Fast Setup and Total Peace of Mind
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            You don't need a telecom overhaul or complicated software migrations. NatVoice connects to your existing business setup in days.
          </p>
        </div>

        {/* 3-Column Trust Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Keep Your Existing Numbers */}
          <div className="bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 shadow-subtle hover:shadow-card">
            <div>
              <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/80 border border-brand-200 dark:border-brand-800 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-6">
                <Smartphone className="w-6 h-6" />
              </div>

              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
                Zero Line Changes
              </span>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                Keep Your Existing Numbers
              </h3>

              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Plug NatVoice into your current business phone numbers and official WhatsApp account with zero disruption. Your customers dial the exact same numbers they have saved.
              </p>

              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>No need to purchase or port new phone numbers</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Works with Exotel, Twilio, Airtel, Jio & office landlines</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Official Meta WhatsApp Business Cloud integration</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Private Branch & Owner Dashboards */}
          <div className="bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 shadow-subtle hover:shadow-card">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
                <LayoutDashboard className="w-6 h-6" />
              </div>

              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
                Branch-Level Control
              </span>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                Private Branch & Owner Dashboards
              </h3>

              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Each business branch, clinic location, or cloud kitchen gets its own secure portal to monitor live orders, review call transcripts, and manage local staff.
              </p>

              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Individual logins for store managers and receptionists</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Real-time kitchen order tickets & appointment lists</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Complete customer privacy: zero cross-branch data sharing</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Reliable & Secure (99.99% Uptime) */}
          <div className="bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 shadow-subtle hover:shadow-card">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>

              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
                Enterprise Uptime
              </span>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                Reliable & Secure (99.99% Uptime)
              </h3>

              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Encrypted calls and messages with dependable 24/7 availability. Redundant carrier routing guarantees your customer lines remain reachable without interruption.
              </p>

              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Enterprise 99.99% uptime SLA with active carrier failover</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Encrypted audio and WhatsApp chats at rest and in transit</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Enterprise data residency compliance in Indian datacenters</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Dedicated Link for Technical Teams */}
        <div className="mt-12 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
            <Lock className="w-4 h-4 text-brand-600 flex-shrink-0" />
            <span>
              <strong>Evaluating security or telephony infrastructure?</strong> We offer full technical documentation for IT departments and network administrators.
            </span>
          </div>

          <button
            onClick={() => setTechModalOpen(true)}
            className="text-brand-600 dark:text-brand-400 font-semibold hover:underline inline-flex items-center gap-1.5 flex-shrink-0"
          >
            <span>For IT Teams: View Technical Architecture</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Technical Architecture Modal for IT Teams */}
      {techModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-card relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setTechModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold mb-3">
              <Server className="w-3.5 h-3.5 text-brand-600" />
              <span>Technical Specification</span>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              NatVoice Enterprise Telephony & Security Architecture
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              For CIOs, IT Directors, and security auditors: NatVoice operates as an isolated orchestration layer over carrier trunks and messaging APIs.
            </p>

            <div className="mt-6 space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <h4 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-brand-600" /> Per-Tenant Isolation
                </h4>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  Dedicated Meta WhatsApp Phone Number IDs, discrete webhook endpoints, and partitioned database schemas guarantee strict multi-tenant isolation.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <h4 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-brand-600" /> SRTP & TLS 1.3 Encryption
                </h4>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  All real-time voice streams are protected with Secure Real-time Transport Protocol (SRTP). REST APIs and webhook payloads enforce TLS 1.3 with HMAC-SHA256 signatures.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <h4 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Server className="w-4 h-4 text-brand-600" /> Carrier Trunk Compatibility
                </h4>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  Native SIP trunking over Exotel, Twilio, and on-premise PBX (Asterisk, FreePBX, Cisco CUCM, Avaya) with zero carrier vendor lock-in.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end">
              <button
                onClick={() => setTechModalOpen(false)}
                className="btn-primary text-xs py-2 px-5"
              >
                Close Specification
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
