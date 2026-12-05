import React, { useState } from 'react';
import { MessageSquare, Bot, Send, CheckCircle2, PhoneCall, Sparkles, ArrowRight } from 'lucide-react';

export const WebsiteChatbots: React.FC = () => {
  const [messages, setMessages] = useState([
    { sender: 'AI', text: "Hello! Welcome to NatVoice. How can I assist your team today?" },
    { sender: 'User', text: "Can NatVoice connect to our Twilio phone numbers?" },
    { sender: 'AI', text: "Yes! NatVoice integrates directly with Twilio Media Streams. You can route inbound callers to our AI voicebot or place outbound qualification calls automatically." }
  ]);
  const [input, setInput] = useState('');

  const capabilities = [
    "Shared Vector Knowledge: Grounded in the exact same enterprise documentation as voice agents.",
    "Automated Lead Qualification: Scores visitor intent and captures structured CRM data.",
    "One-Click Voice Escalation: Initiates an immediate phone call to high-intent visitors.",
    "Contextual Human Handoff: Seamless warm transfer to live support with complete chat history."
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'User', text: userMsg }]);
    setInput('');

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          sender: 'AI',
          text: "I can schedule an immediate test call to your phone or provide custom documentation for your team. Would you like to test a live voicebot?"
        }
      ]);
    }, 800);
  };

  return (
    <section id="chatbots" className="py-9 md:py-9 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4">
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            <span>Digital Channels</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Unified Omnichannel Web Intelligence.
          </h2>

          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            Deploy conversational web agents that share the exact same knowledge base, tool bindings, and operational state as your telephony voicebots.
          </p>
        </div>

        {/* Omnichannel Visual Banner (Prompt Requirement) */}
        <div className="mb-12 bg-slate-900 rounded-2xl p-4 sm:p-6 text-white text-center flex flex-wrap items-center justify-center gap-4 sm:gap-8 border border-slate-800 shadow-md">
          <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-brand-400">
            <PhoneCall className="w-5 h-5" />
            Voicebot
          </div>
          <span className="text-slate-500 font-bold text-xl">+</span>
          <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-emerald-400">
            <MessageSquare className="w-5 h-5" />
            Chatbot
          </div>
          <span className="text-slate-500 font-bold text-xl">=</span>
          <div className="inline-flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-xl font-bold text-sm sm:text-base shadow-sm">
            <Sparkles className="w-4 h-4" />
            One AI Experience
          </div>
        </div>

        {/* Main Grid: Interactive Chat Widget Demo (7 Cols) + Capabilities List (5 Cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Column: Interactive Chat Interface Demo */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl shadow-card overflow-hidden flex flex-col justify-between">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">NatVoice Enterprise Web Chat</h3>
                  <span className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    Synced with Business Knowledge Base
                  </span>
                </div>
              </div>

              <div className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded font-mono">
                Widget v3.4
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-4 sm:p-6 space-y-4 max-h-80 overflow-y-auto bg-slate-50">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 text-xs sm:text-sm ${m.sender === 'User' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'AI' && (
                    <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`p-3.5 rounded-2xl max-w-[80%] leading-relaxed ${m.sender === 'User'
                      ? 'bg-brand-600 text-white rounded-tr-none shadow-xs'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-xs'
                      }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask NatVoice Chatbot a question..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-colors shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Column: Chatbot Capabilities List */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Website Chatbot Capabilities
              </h3>

              <div className="space-y-2.5">
                {capabilities.map((cap, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 p-3 rounded-xl">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <a
                href="#agentic"
                className="btn-secondary w-full justify-center text-xs"
              >
                <span>Learn About Knowledge Base Sync</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
