import React, { useState } from 'react';
import { 
  BarChart3, 
  Activity, 
  MessageSquare, 
  Headphones, 
  Bot, 
  Sliders
} from 'lucide-react';

export const ProductDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'agents' | 'config' | 'live' | 'chat_config' | 'analytics'>('agents');

  return (
    <section id="dashboard" className="py-8 md:py-9 bg-slate-900 text-white relative overflow-hidden border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold uppercase tracking-wider mb-4">
            <BarChart3 className="w-4 h-4 text-brand-400" />
            <span>Observability & Control</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Unified Platform Management Console.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Configure voice personas, manage carrier credentials, monitor live RTP telemetry, and review conversation analytics.
          </p>
        </div>

        {/* Dashboard Shell Interface */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-elevated overflow-hidden">
          
          {/* Top Dashboard Nav Tabs (Prompt Section 18) */}
          <div className="bg-slate-900 border-b border-slate-800 px-4 pt-3 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1 overflow-x-auto pb-3 scrollbar-none">
              
              {/* Tab 1: Agent Dashboard */}
              <button
                onClick={() => setActiveTab('agents')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'agents'
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Headphones className="w-4 h-4" />
                Agent Dashboard
              </button>

              {/* Tab 2: Voice Agent Configuration */}
              <button
                onClick={() => setActiveTab('config')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'config'
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Sliders className="w-4 h-4" />
                Voice Agent Configuration
              </button>

              {/* Tab 3: Live Conversation */}
              <button
                onClick={() => setActiveTab('live')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'live'
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Activity className="w-4 h-4 text-emerald-400" />
                Live Conversation
              </button>

              {/* Tab 4: Chatbot Configuration */}
              <button
                onClick={() => setActiveTab('chat_config')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'chat_config'
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                Chatbot Configuration
              </button>

              {/* Tab 5: Analytics */}
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'analytics'
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                Analytics & Insights
              </button>

            </div>

            <div className="pb-3 flex items-center gap-2">
              <span className="text-[11px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800 px-2.5 py-1 rounded-md flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Production Environment
              </span>
            </div>
          </div>

          {/* TAB CONTENT AREA */}
          <div className="p-6 sm:p-8 min-h-[480px] bg-slate-950">
            
            {/* TAB 1: AGENT DASHBOARD */}
            {activeTab === 'agents' && (
              <div className="space-y-6">
                {/* Stats Summary Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <span className="text-[11px] text-slate-400 font-semibold uppercase">Active Voice Agents</span>
                    <div className="text-2xl font-extrabold text-white mt-1">12 Online</div>
                    <span className="text-[10px] text-emerald-400">100% System Operational</span>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <span className="text-[11px] text-slate-400 font-semibold uppercase">Total Calls Today</span>
                    <div className="text-2xl font-extrabold text-white mt-1">1,482</div>
                    <span className="text-[10px] text-brand-400">+14% vs yesterday</span>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <span className="text-[11px] text-slate-400 font-semibold uppercase">Avg Call Duration</span>
                    <div className="text-2xl font-extrabold text-white mt-1">1m 48s</div>
                    <span className="text-[10px] text-slate-400">Sub-200ms latency</span>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <span className="text-[11px] text-slate-400 font-semibold uppercase">Success Outcome</span>
                    <div className="text-2xl font-extrabold text-emerald-400 mt-1">94.2%</div>
                    <span className="text-[10px] text-slate-400">5.8% warm handoffs</span>
                  </div>
                </div>

                {/* Agents List Table */}
                <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
                  <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                    <h3 className="font-bold text-sm text-white">Active Deployment Roster</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">Search:</span>
                      <input type="text" placeholder="Filter agents..." className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-white" />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs min-w-[600px]">
                      <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
                        <tr>
                          <th className="p-3">Agent Name</th>
                          <th className="p-3">Channel</th>
                          <th className="p-3">Telephony Provider</th>
                          <th className="p-3">Active Calls</th>
                          <th className="p-3">Status</th>
                          <th className="p-3">Outcome</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-slate-300">
                        <tr>
                          <td className="p-3 font-bold text-white flex items-center gap-2">
                            <Bot className="w-4 h-4 text-brand-400" />
                            Inbound Support Agent
                          </td>
                          <td className="p-3">Voicebot</td>
                          <td className="p-3 font-mono">Twilio SIP Trunk #01</td>
                          <td className="p-3 font-mono text-emerald-400 font-bold">14 Active</td>
                          <td className="p-3"><span className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded text-[10px]">Ready</span></td>
                          <td className="p-3 text-slate-300">96% Resolved</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white flex items-center gap-2">
                            <Bot className="w-4 h-4 text-blue-400" />
                            Outbound Lead Qualifier
                          </td>
                          <td className="p-3">AI Calling</td>
                          <td className="p-3 font-mono">Exotel API Gateway</td>
                          <td className="p-3 font-mono text-emerald-400 font-bold">28 Active</td>
                          <td className="p-3"><span className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded text-[10px]">Calling</span></td>
                          <td className="p-3 text-slate-300">38% Booked</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold text-white flex items-center gap-2">
                            <Bot className="w-4 h-4 text-emerald-400" />
                            Website Concierge
                          </td>
                          <td className="p-3">Website Chat</td>
                          <td className="p-3 font-mono">Direct Web SDK</td>
                          <td className="p-3 font-mono text-emerald-400 font-bold">42 Active</td>
                          <td className="p-3"><span className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded text-[10px]">Online</span></td>
                          <td className="p-3 text-slate-300">91% Answered</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: VOICE AGENT CONFIGURATION */}
            {activeTab === 'config' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
                  <h3 className="font-bold text-base text-white border-b border-slate-800 pb-3">
                    Voice Agent Parameters & Rules
                  </h3>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="text-slate-400 font-semibold block mb-1">Agent Name</label>
                      <input type="text" defaultValue="Customer Support & Scheduling Voicebot" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white" />
                    </div>

                    <div>
                      <label className="text-slate-400 font-semibold block mb-1">System Instructions & Tone</label>
                      <textarea rows={4} defaultValue="You are a professional, helpful NatVoice AI Assistant. Speak warmly and directly. Never invent policies not explicitly present in the grounding knowledge base." className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-400 font-semibold block mb-1">Voice Model Persona</label>
                        <select className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white">
                          <option>Rachel - Ultra Natural Female (en-US)</option>
                          <option>Marcus - Executive Male (en-US)</option>
                          <option>Emma - British Standard (en-GB)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-slate-400 font-semibold block mb-1">Interruption Threshold</label>
                        <select className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white">
                          <option>Instant (Sub-200ms)</option>
                          <option>Standard (300ms)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
                  <h3 className="font-bold text-base text-white border-b border-slate-800 pb-3">
                    Connected Tools & Transfer Rules
                  </h3>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-white block">Google Calendar API</span>
                        <span className="text-[10px] text-slate-400">check_slot(), book_slot()</span>
                      </div>
                      <span className="text-emerald-400 font-mono text-[10px]">Active</span>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-white block">HubSpot CRM Sync</span>
                        <span className="text-[10px] text-slate-400">create_lead(), update_stage()</span>
                      </div>
                      <span className="text-emerald-400 font-mono text-[10px]">Active</span>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-white block">Human Handoff SIP Transfer</span>
                        <span className="text-[10px] text-slate-400">Triggers on sentiment &lt; 0.3</span>
                      </div>
                      <span className="text-brand-400 font-mono text-[10px]">SIP REFER</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: LIVE CONVERSATION */}
            {activeTab === 'live' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                      <span className="font-bold text-white">Live Call SID: CA981240912</span>
                    </div>
                    <span className="font-mono text-slate-400">Duration: 02:14</span>
                  </div>

                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1 text-xs">
                    <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                      <span className="text-[10px] text-slate-400 font-mono block">Customer (+1 555 890-1122):</span>
                      "Can I schedule an appointment with your technical specialist tomorrow at 3 PM?"
                    </div>
                    <div className="p-3 bg-brand-950/60 rounded-lg border border-brand-800 text-slate-100">
                      <span className="text-[10px] text-brand-400 font-mono block">AI Voicebot:</span>
                      "Let me check availability for tomorrow at 3:00 PM... Yes, that slot is open. Shall I confirm your booking?"
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-3 text-xs">
                  <h4 className="font-bold text-white border-b border-slate-800 pb-2">Real-Time State</h4>
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Detected Intent:</span>
                    <span className="font-bold text-emerald-400">appointment.create (99.8%)</span>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Active Action:</span>
                    <span className="font-mono text-brand-400">google_calendar.book()</span>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Speech Latency:</span>
                    <span className="font-mono text-white">176ms</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: CHATBOT CONFIGURATION */}
            {activeTab === 'chat_config' && (
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4 text-xs">
                <h3 className="font-bold text-base text-white border-b border-slate-800 pb-3">
                  Website Chatbot Appearance & Behavior
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
                    <span className="font-bold text-white block">Widget Appearance</span>
                    <p className="text-slate-400 text-[11px]">Primary Color: Slate Blue (#2563EB)</p>
                    <p className="text-slate-400 text-[11px]">Position: Bottom Right</p>
                    <p className="text-slate-400 text-[11px]">Greeting: "Hello! How can I assist you today?"</p>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
                    <span className="font-bold text-white block">Knowledge Bindings</span>
                    <p className="text-slate-400 text-[11px]">Sync KB: Product Docs & Pricing FAQ</p>
                    <p className="text-slate-400 text-[11px]">Max Fallback Retries: 2</p>
                    <p className="text-slate-400 text-[11px]">Voice Callback Prompt: Enabled</p>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
                    <span className="font-bold text-white block">Lead Capture Rules</span>
                    <p className="text-slate-400 text-[11px]">Collect Email: On intent detection</p>
                    <p className="text-slate-400 text-[11px]">Collect Phone: For voice transfer</p>
                    <p className="text-slate-400 text-[11px]">HubSpot Sync: Enabled</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: ANALYTICS */}
            {activeTab === 'analytics' && (
              <div className="space-y-6 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-mono block mb-1">CONVERSATION VOLUME</span>
                    <div className="text-xl font-bold text-white">42,890 Calls / Mo</div>
                    <p className="text-[11px] text-slate-400 mt-2">Voice 68% &bull; Chat 32%</p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-mono block mb-1">CALL OUTCOME DISTRIBUTION</span>
                    <div className="text-xl font-bold text-emerald-400">89.4% Automated Action</div>
                    <p className="text-[11px] text-slate-400 mt-2">10.6% Warm Human Handoff</p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-mono block mb-1">LATENCY PERFORMANCE</span>
                    <div className="text-xl font-bold text-brand-400">184ms Avg Response</div>
                    <p className="text-[11px] text-slate-400 mt-2">SIP Stream & Real-time TTS</p>
                  </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 text-center text-slate-400 font-mono">
                  [ Real-time Analytics Chart Visualized Across Telephony Trunks ]
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
