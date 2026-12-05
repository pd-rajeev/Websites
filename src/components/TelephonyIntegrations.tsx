import React, { useState } from 'react';
import { Network, Phone, Server, Code2, Check, ArrowRight, Copy, CheckCircle2 } from 'lucide-react';

export const TelephonyIntegrations: React.FC = () => {
  const [activeCodeTab, setActiveCodeTab] = useState<'twilio' | 'exotel' | 'webhook'>('twilio');
  const [copied, setCopied] = useState(false);

  const codeSnippets = {
    twilio: `// Twilio TwiML Integration with NatVoice
const express = require('express');
const app = express();

app.post('/voice/incoming', (req, res) => {
  const twiml = new VoiceResponse();
  
  // Connect Twilio call stream directly to NatVoice AI Voicebot
  const connect = twiml.connect();
  connect.stream({
    url: 'wss://api.natvoice.store/v1/telephony/stream',
    name: 'NatVoice-AI-Agent-Live'
  });

  res.type('text/xml');
  res.send(twiml.toString());
});`,
    exotel: `// Exotel Call Flow Passthrough to NatVoice
const axios = require('axios');

async function handleExotelPassthrough(callSid, callerId) {
  const response = await axios.post('https://api.natvoice.store/v1/integrations/exotel/connect', {
    exotel_call_sid: callSid,
    from_number: callerId,
    agent_id: 'agent_customer_support_prod',
    callback_webhook: 'https://yourbusiness.com/webhooks/call-complete'
  });
  return response.data;
}`,
    webhook: `// NatVoice Webhook Payload (Call Event)
{
  "event": "call.completed",
  "call_sid": "CA9812401824901",
  "agent_id": "agent_healthcare_scheduling",
  "duration_seconds": 142,
  "customer_number": "+15552348901",
  "intent_detected": "appointment.reschedule",
  "action_executed": {
    "tool": "google_calendar.reschedule",
    "status": "success",
    "new_datetime": "2026-09-10T14:00:00Z"
  },
  "transcript": [ ... ]
}`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeCodeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="integrations" className="py-9 md:py-9 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Network className="w-4 h-4" />
            <span>Developer & CPaaS Connectors</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Carrier & CPaaS Connectors.
          </h2>

          <p className="mt-4 text-lg text-slate-600 font-normal max-w-2xl mx-auto">
            Connect NatVoice to your preferred telephony provider via native Media Streams, TwiML, and bidirectional webhooks.
          </p>
        </div>

        {/* 4 Telephony Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          
          {/* Card 1: Twilio */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-card transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 border border-red-100 flex items-center justify-center font-bold text-lg mb-4">
                TW
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Twilio</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Route calls directly to NatVoice voice agents with zero middleware using native bi-directional Media Streams.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-brand-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Media Streams Native
            </div>
          </div>

          {/* Card 2: Exotel */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-card transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold text-lg mb-4">
                EX
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Exotel</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Connect Exotel virtual numbers and regional call flows to NatVoice for localized conversational intelligence.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-brand-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Voice API Integrated
            </div>
          </div>

          {/* Card 3: SIP */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-card transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center font-bold text-lg mb-4">
                SIP
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Carrier SIP Trunks</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Universal SIP trunking for third-party carriers, VoIP session border controllers, and enterprise PBX systems.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-brand-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              RFC 3261 Compliant
            </div>
          </div>

          {/* Card 4: APIs & Webhooks */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-card transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center font-bold text-lg mb-4">
                API
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">REST APIs & Webhooks</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Stream call events, real-time audio transcripts, and transactional outcomes directly into your enterprise stack.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-brand-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Real-Time Event Dispatch
            </div>
          </div>

        </div>

        {/* Integration Code Preview Box */}
        {/* <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-brand-400" />
              <span className="font-bold text-sm">Developer Integration Preview</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
                {(['twilio', 'exotel', 'webhook'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveCodeTab(tab)}
                    className={`px-3 py-1 text-xs font-mono font-semibold rounded capitalize ${
                      activeCodeTab === tab ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <button 
                onClick={handleCopy}
                className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 text-xs flex items-center gap-1 border border-slate-700"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <pre className="mt-4 text-xs font-mono text-slate-300 overflow-x-auto whitespace-pre-wrap break-words max-w-full p-4 bg-slate-950 rounded-xl border border-slate-800/80 leading-relaxed">
            {codeSnippets[activeCodeTab]}
          </pre>
        </div> */}

      </div>
    </section>
  );
};
