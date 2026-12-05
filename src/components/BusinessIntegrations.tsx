import React from 'react';
import { Network, Database, Calendar, Wrench, ArrowRight, UserPlus, RefreshCw, Send, UserCheck, Code2 } from 'lucide-react';

export const BusinessIntegrations: React.FC = () => {
  const categories = [
    { title: "CRM Systems", desc: "Salesforce, HubSpot, Zoho CRM, Pipedrive", icon: Database },
    { title: "Webhooks", desc: "Real-time HTTPS post event dispatches", icon: Network },
    { title: "REST APIs", desc: "Custom internal & external endpoint integrations", icon: Code2 },
    { title: "Scheduling Systems", desc: "Google Calendar, Calendly, Acuity, Outlook", icon: Calendar },
    { title: "Customer Databases", desc: "PostgreSQL, MongoDB, MySQL, Snowflake", icon: Database },
    { title: "Business Applications", desc: "Zendesk, Freshdesk, Intercom, Stripe", icon: Wrench },
    { title: "Internal Tools", desc: "Slack, Microsoft Teams, Webhook triggers", icon: Network }
  ];

  const actions = [
    { label: "Create Lead", icon: UserPlus, color: "bg-blue-50 text-blue-700 border-blue-200" },
    { label: "Update Customer", icon: RefreshCw, color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
    { label: "Schedule Appointment", icon: Calendar, color: "bg-brand-50 text-brand-700 border-brand-200" },
    { label: "Send Information (SMS/Email)", icon: Send, color: "bg-amber-50 text-amber-700 border-amber-200" },
    { label: "Trigger Workflow", icon: Wrench, color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    { label: "Escalate to Human Agent", icon: UserCheck, color: "bg-slate-100 text-slate-800 border-slate-300" }
  ];

  return (
    <section className="py-8 md:py-9 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Network className="w-4 h-4 text-brand-600" />
            <span>Ecosystem Connectors</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Turn Conversations into Business Transactions.
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Connect conversational outcomes directly to your CRM, databases, scheduling tools, and backend workflows.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:bg-slate-100/60 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-brand-600 flex items-center justify-center mb-3 shadow-xs">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-base mb-1">{cat.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{cat.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Visual Action Flow Sequence (Prompt Spec) */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-10 text-white shadow-elevated">
          <div className="text-center mb-8">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">
              Automated Business Actions
            </span>
            <h3 className="text-xl font-bold text-white">
              What AI Agents Do During & After Calls
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="bg-brand-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-md">
              AI Agent
            </div>

            <ArrowRight className="w-5 h-5 text-slate-500" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1">
              {actions.map((act, idx) => {
                const Icon = act.icon;
                return (
                  <div key={idx} className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs font-bold ${act.color}`}>
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{act.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
