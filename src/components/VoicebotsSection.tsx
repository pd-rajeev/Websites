import React, { useState } from 'react';
import { 
  Headphones, 
  Mic, 
  CheckCircle2, 
  Zap, 
  Bot, 
  ArrowRight
} from 'lucide-react';

interface VoicebotsSectionProps {
  onOpenModal: (action: string) => void;
}

export const VoicebotsSection: React.FC<VoicebotsSectionProps> = ({ onOpenModal }) => {
  const [activeTab, setActiveTab] = useState<'support' | 'sales' | 'appointment'>('support');
  const [isCalling, setIsCalling] = useState(true);
  const [selectedVoice, setSelectedVoice] = useState('en-US-Neural-Echo');

  const highlights = [
    { title: "Sub-200ms RTP Streaming", desc: "Ultra-low latency audio pipeline for instantaneous, human-like turn-taking." },
    { title: "Native Interruption Recovery", desc: "Callers can interrupt naturally at any second without breaking dialogue state." },
    { title: "Zero-Hallucination Grounding", desc: "Responses bounded strictly by your enterprise documentation and verification rules." },
    { title: "Deterministic Tool Execution", desc: "Trigger live APIs, database lookups, and calendar bookings during the call." },
    { title: "Warm Human Escalation", desc: "Intelligent SIP REFER routing with complete transcript and context transfer." }
  ];

  const demoScenarios = {
    support: {
      agentName: "Inbound Support Agent",
      customer: "+1 (415) 890-1234",
      intent: "Order Tracking & Return Request",
      turns: [
        { speaker: "AI Voicebot", text: "Thank you for calling NatVoice Support. I can help with your order status or returns. How can I assist you today?" },
        { speaker: "Customer", text: "Hey, my order #8841 was supposed to arrive today but I haven't received a tracking update." },
        { speaker: "AI Voicebot", text: "Let me check order #8841 in our system... I see it is out for delivery with FedEx and estimated to arrive by 4:30 PM today. Would you like me to send the tracking link to your mobile number?" },
        { speaker: "Customer", text: "Yes please, that would be great." },
        { speaker: "AI Voicebot", text: "Done! I've sent the live FedEx tracking link to your phone. Is there anything else I can help you with?" }
      ]
    },
    sales: {
      agentName: "Outbound Lead Qualification Agent",
      customer: "+1 (212) 555-7821",
      intent: "Enterprise Lead Qual",
      turns: [
        { speaker: "AI Voicebot", text: "Hi Alex, this is the NatVoice Sales Assistant following up on your demo request. Do you have two minutes to discuss your team's voice requirements?" },
        { speaker: "Customer", text: "Sure, we handle about 5,000 call center minutes monthly across Twilio SIP." },
        { speaker: "AI Voicebot", text: "That fits perfectly with our SIP Voicebot infrastructure. We support direct Twilio integration with sub-200ms latency. I'd love to schedule a custom sandbox review with our Solutions Engineer." },
        { speaker: "Customer", text: "Sounds good, Thursday at 10 AM works for me." },
        { speaker: "AI Voicebot", text: "Perfect! I've placed Thursday 10:00 AM on your calendar and dispatched an invite email." }
      ]
    },
    appointment: {
      agentName: "Healthcare Scheduling Agent",
      customer: "+1 (312) 443-9002",
      intent: "Doctor Appointment Reschedule",
      turns: [
        { speaker: "AI Voicebot", text: "Hello! I'm calling from Metro Clinic to confirm your dental checkup tomorrow at 9:00 AM." },
        { speaker: "Customer", text: "Ah, I actually need to push it back. Is something available next Tuesday?" },
        { speaker: "AI Voicebot", text: "Let me check Dr. Smith's calendar for next Tuesday... We have 11:30 AM or 3:15 PM available." },
        { speaker: "Customer", text: "3:15 PM works much better." },
        { speaker: "AI Voicebot", text: "Great! Your appointment is rescheduled for next Tuesday at 3:15 PM. You will receive an SMS confirmation shortly." }
      ]
    }
  };

  const scenario = demoScenarios[activeTab];

  return (
    <section id="voicebots" className="py-12 md:py-12 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Headphones className="w-4 h-4" />
            <span>Primary Voice Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Conversational Voice AI Built for Enterprise.
          </h2>

          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            Deploy voice agents that resolve inquiries in real time with sub-200ms latency, natural interruption recovery, and deterministic business logic.
          </p>
        </div>

        {/* Major Interactive Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Left Column: Live Interactive Call Interface (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 shadow-elevated p-6 sm:p-8 text-white flex flex-col justify-between">
            <div>
              {/* Header & Scenario Tab Selector */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <h3 className="font-bold text-lg text-white">{scenario.agentName}</h3>
                  </div>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    Phone: {scenario.customer} &bull; Latency: 182ms &bull; Model: Echo-v4
                  </p>
                </div>

                <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
                  {(['support', 'sales', 'appointment'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors capitalize ${
                        activeTab === tab 
                          ? 'bg-brand-600 text-white shadow-xs' 
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Call Controls & Speech Waveform */}
              <div className="my-6 p-4 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center border border-brand-500/30">
                    <Mic className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Bi-directional Audio</span>
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      Interruption Enabled
                    </span>
                  </div>
                </div>

                {/* Animated Waveform */}
                <div className="flex items-center gap-1 h-7">
                  {[30, 75, 45, 90, 100, 60, 80, 40, 95, 70, 50, 85, 30].map((h, i) => (
                    <div 
                      key={i} 
                      className="w-1 bg-brand-500 rounded-full transition-all duration-300"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">01:24</span>
                </div>
              </div>

              {/* Live Transcript Stream */}
              <div className="space-y-3 my-6 max-h-72 overflow-y-auto pr-1">
                {scenario.turns.map((t, idx) => (
                  <div 
                    key={idx}
                    className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                      t.speaker === 'AI Voicebot'
                        ? 'bg-slate-800/80 border-slate-700/80 text-slate-100 ml-4'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 mr-4'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold mb-1">
                      <span className={t.speaker === 'AI Voicebot' ? 'text-brand-400 flex items-center gap-1' : 'text-slate-400'}>
                        {t.speaker === 'AI Voicebot' && <Bot className="w-3.5 h-3.5" />}
                        {t.speaker}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">180ms latency</span>
                    </div>
                    <p>{t.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Controls Bar */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-400 shrink-0">Persona:</span>
                <select 
                  value={selectedVoice} 
                  onChange={(e) => setSelectedVoice(e.target.value)}
                  className="bg-slate-800 text-slate-200 border border-slate-700 rounded px-2.5 py-1 text-xs focus:outline-none w-full sm:w-auto"
                >
                  <option value="en-US-Neural-Echo">Rachel (Warm Customer Support)</option>
                  <option value="en-US-Neural-Marcus">Marcus (Enterprise Lead Qual)</option>
                  <option value="en-GB-Neural-Emma">Emma (Healthcare Scheduling)</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => onOpenModal('demo-call')}
                  className="btn-primary py-2 px-4 text-xs bg-emerald-600 hover:bg-emerald-700 border-emerald-600 w-full sm:w-auto justify-center"
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>Call Me Now (Test Call)</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Key Voicebot Capabilities List (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Core Telephony Capabilities
              </h3>
              
              {highlights.map((h, i) => (
                <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 hover:bg-slate-100/80 transition-colors">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
                    <span>{h.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 pl-6">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <button 
                onClick={() => onOpenModal('get-started')}
                className="btn-primary w-full text-center justify-center py-3"
              >
                <span>Deploy Voice Agent</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
