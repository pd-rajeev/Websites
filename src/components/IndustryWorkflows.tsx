import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Stethoscope, 
  UtensilsCrossed, 
  Megaphone, 
  Headphones, 
  CheckCircle2, 
  CalendarCheck, 
  Receipt, 
  UserCheck, 
  CheckCircle,
  MapPin,
  Clock,
  User,
  Bot
} from 'lucide-react';

interface IndustryTab {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  benefits: {
    title: string;
    description: string;
  }[];
  conversation: {
    speaker: 'customer' | 'ai';
    label: string;
    text: string;
  }[];
  resultCard: {
    title: string;
    badge: string;
    rows: { label: string; value: string }[];
    footerNote: string;
  };
}

const TABS: IndustryTab[] = [
  {
    id: 'hospitals',
    label: 'Hospitals & Clinics',
    icon: Stethoscope,
    headline: '24/7 Patient Care, Automated Booking & Zero No-Shows',
    benefits: [
      {
        title: '24/7 Telugu & English Appointment Booking',
        description: 'Patients can call day or night to check doctor availability and book consultations without hospital staff working overnight shifts.',
      },
      {
        title: 'Automated Doctor Schedule Rescheduling',
        description: 'When a doctor has an emergency or clinic timings change, NatVoice automatically calls or WhatsApps affected patients to rebook them.',
      },
      {
        title: 'Instant SMS & WhatsApp Reminders',
        description: 'Send automated appointment passes, prep instructions, and clinic location maps that reduce costly patient no-shows by over 40%.',
      },
    ],
    conversation: [
      {
        speaker: 'customer',
        label: 'Patient (Phone Call)',
        text: 'డాక్టర్ రావు గారి అపాయింట్‌మెంట్ రేపు సాయంత్రం దొరుకుతుందా? (Is Dr. Rao\'s appointment available tomorrow evening?)',
      },
      {
        speaker: 'ai',
        label: 'NatVoice Hospital Assistant',
        text: 'అవును, రేపు సాయంత్రం 5:30 PM మరియు 6:45 PM స్లాట్లు అందుబాటులో ఉన్నాయి. ఏ సమయం ఎంచుకుంటారు?',
      },
      {
        speaker: 'customer',
        label: 'Patient (Phone Call)',
        text: '5:30 PM ఖరారు చేయండి. (Please confirm 5:30 PM.)',
      },
      {
        speaker: 'ai',
        label: 'NatVoice Hospital Assistant',
        text: 'మీ అపాయింట్‌మెంట్ రేపు సాయంత్రం 5:30 PM కి బుక్ అయింది. వివరాలు మీ వాట్సాప్‌లో పంపాము.',
      },
    ],
    resultCard: {
      title: 'Doctor Consultation Locked',
      badge: 'Confirmed in Hospital EMR',
      rows: [
        { label: 'Patient Contact', value: '+91 94901-XXXXX (Telugu Pref)' },
        { label: 'Doctor & Department', value: 'Dr. Rao · Cardiology Unit' },
        { label: 'Confirmed Slot', value: 'Tomorrow at 5:30 PM IST' },
        { label: 'Automated Actions', value: 'Calendar Blocked · SMS Pass Sent' },
      ],
      footerNote: 'Zero receptionist time spent · Confirmed slot saved to hospital system',
    },
  },
  {
    id: 'restaurants',
    label: 'Restaurants & Cloud Kitchens',
    icon: UtensilsCrossed,
    headline: 'Commission-Free WhatsApp Ordering with Exact Delivery GPS',
    benefits: [
      {
        title: 'Direct WhatsApp Menu Ordering',
        description: 'Customers browse full menus, select dietary options, and place repeat orders directly on WhatsApp with zero 30% aggregator commission fees.',
      },
      {
        title: 'Exact Delivery Location Pin Capture',
        description: 'Captures the customer\'s real-time WhatsApp GPS location pin, eliminating confusing address phone calls and delivery delays.',
      },
      {
        title: 'Live Kitchen & Owner Dashboard',
        description: 'Incoming orders print or display instantly on your kitchen screen, while managers and delivery riders receive instant WhatsApp alerts.',
      },
    ],
    conversation: [
      {
        speaker: 'customer',
        label: 'Customer (WhatsApp)',
        text: 'Hi, I want to order 2 Butter Chicken, 4 Garlic Naans, and 1 Jeera Rice to our office in Hitec City.',
      },
      {
        speaker: 'ai',
        label: 'Bawarchi WhatsApp Bot',
        text: 'Added: 2x Butter Chicken (₹720), 4x Garlic Naan (₹240), 1x Jeera Rice (₹180). Total: ₹1,140. Please share your current location pin.',
      },
      {
        speaker: 'customer',
        label: 'Customer (Location Pin)',
        text: '📍 Location Shared: Mindspace Madhapur, Building 12',
      },
      {
        speaker: 'ai',
        label: 'Bawarchi WhatsApp Bot',
        text: 'Order #FD-8920 confirmed! Dispatched to kitchen display. Estimated delivery is 30 mins. UPI payment link attached.',
      },
    ],
    resultCard: {
      title: 'Kitchen Order Ticket #FD-8920',
      badge: 'Sent to Kitchen POS',
      rows: [
        { label: 'Customer Order', value: '2x Butter Chicken, 4x Naan, 1x Rice' },
        { label: 'Order Value', value: '₹1,140 (Direct WhatsApp Order)' },
        { label: 'Delivery Location', value: 'Madhapur (GPS Verified Pin)' },
        { label: 'Notifications', value: 'Kitchen Screen Updated · Owner Alerted' },
      ],
      footerNote: '100% direct order margin · Rider receives exact turn-by-turn map coordinates',
    },
  },
  {
    id: 'sales',
    label: 'Sales & Bulk Outreach',
    icon: Megaphone,
    headline: 'High-Volume Outbound Campaigns & Instant Lead Callbacks',
    benefits: [
      {
        title: 'Scheduled Bulk Calling Campaigns',
        description: 'Upload your renewal or lead list and let NatVoice automatically place hundreds of friendly calls at your scheduled date and time window.',
      },
      {
        title: 'Instant Speed-to-Lead Follow-Ups',
        description: 'Calls inbound website inquiries within 15 seconds of form submission to engage hot prospects before they contact competitors.',
      },
      {
        title: 'Direct Account Executive Calendar Booking',
        description: 'Discovers prospect budget and timeline conversationally, then books confirmed video meetings directly into your sales team calendars.',
      },
    ],
    conversation: [
      {
        speaker: 'customer',
        label: 'Prospect (Web Inquiry Callback)',
        text: 'Hi! I just downloaded your voice AI brochure for our insurance call center.',
      },
      {
        speaker: 'ai',
        label: 'NatVoice Sales Assistant',
        text: 'Hello Priya! Calling from NatVoice. Are you looking to automate inbound claims or scheduled renewal campaigns?',
      },
      {
        speaker: 'customer',
        label: 'Prospect (Web Inquiry Callback)',
        text: 'We need both, especially scheduled renewal calls for 80,000 policyholders.',
      },
      {
        speaker: 'ai',
        label: 'NatVoice Sales Assistant',
        text: 'We handle large concurrent campaigns easily. I have reserved an architecture review with our team for tomorrow at 11 AM.',
      },
    ],
    resultCard: {
      title: 'Sales Demo Locked in Calendar',
      badge: 'Salesforce Opportunity Created',
      rows: [
        { label: 'Company & Lead', value: 'SecureLife Insurance (Priya)' },
        { label: 'Requirement', value: '80,000 monthly scheduled calls' },
        { label: 'Meeting Scheduled', value: 'Tomorrow 11:00 AM IST' },
        { label: 'CRM Sync', value: 'Lead Qualified & Synced to CRM' },
      ],
      footerNote: 'Speed-to-lead under 20 seconds · Calendar invite automatically sent to both parties',
    },
  },
  {
    id: 'support',
    label: 'Customer Support',
    icon: Headphones,
    headline: 'Zero-Wait Answers with Smooth Human Staff Escalation',
    benefits: [
      {
        title: 'First-Contact Resolution for Common Queries',
        description: 'Order tracking, store locations, billing status, and service hours answered in under 2 seconds without putting customers on hold.',
      },
      {
        title: 'Mid-Call WhatsApp Document Handoff',
        description: 'Voice assistants can trigger WhatsApp messages with receipts, PDF invoices, or return labels while the customer stays on the call.',
      },
      {
        title: 'Warm Human Staff Transfer',
        description: 'When a situation requires human judgment, the call is transferred to your staff with complete background notes and caller context.',
      },
    ],
    conversation: [
      {
        speaker: 'customer',
        label: 'Customer (Inbound Support Call)',
        text: 'My package was supposed to arrive today but I haven\'t received any tracking update.',
      },
      {
        speaker: 'ai',
        label: 'NatVoice Support Assistant',
        text: 'Looking up order #BL-4912… Courier BlueDart is currently 4 stops away from your address.',
      },
      {
        speaker: 'customer',
        label: 'Customer (Inbound Support Call)',
        text: 'Can you send the delivery agent\'s direct contact number to my WhatsApp?',
      },
      {
        speaker: 'ai',
        label: 'NatVoice Support Assistant',
        text: 'Sent to your WhatsApp! Delivery driver Suresh (+91 98112-XXXXX) is arriving before 3:30 PM.',
      },
    ],
    resultCard: {
      title: 'Support Inquiry Resolved',
      badge: 'Resolved in 45 Seconds',
      rows: [
        { label: 'Inquiry Type', value: 'Order Delivery & Courier Tracking' },
        { label: 'Customer Order', value: '#BL-4912 (BlueDart Express)' },
        { label: 'WhatsApp Dispatch', value: 'Driver Name & Direct Mobile Sent' },
        { label: 'Customer Satisfaction', value: '100% Automated Resolution' },
      ],
      footerNote: 'Zero receptionist hold time · Customer received instant WhatsApp delivery info',
    },
  },
];

export const IndustryWorkflows: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>('hospitals');
  const activeTab = TABS.find((t) => t.id === activeTabId) || TABS[0];

  return (
    <section id="solutions" className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/80 text-brand-700 dark:text-brand-300 text-xs font-semibold tracking-wide uppercase mb-4 border border-brand-200 dark:border-brand-800">
            <span>Tailored For Your Industry</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Built for Real Business Workflows That Drive Revenue
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            See how leading healthcare centers, restaurants, retail brands, and service teams automate their daily calls and WhatsApp operations.
          </p>
        </div>

        {/* Horizontal Tab Switcher */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-10 no-scrollbar gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-150 flex-shrink-0 border ${
                  isSelected
                    ? 'bg-white dark:bg-slate-900 text-brand-700 dark:text-brand-300 border-brand-200 dark:border-brand-800 shadow-subtle'
                    : 'bg-transparent text-slate-600 dark:text-slate-400 border-transparent hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-900/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Block for Selected Tab */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10 shadow-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              
              {/* Left Column: 3 Concrete Business Benefits */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs font-mono font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                    Industry Solution
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    {activeTab.label}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 font-medium">
                    {activeTab.headline}
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {activeTab.benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                            {benefit.title}
                          </h4>
                          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Customer Conversation & Business Result Card */}
              <div className="lg:col-span-7 space-y-4">
                
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 pb-1 border-b border-slate-200 dark:border-slate-800">
                  <span>Actual Customer Interaction</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Live System Action</span>
                </div>

                {/* 4-Line Conversation */}
                <div className="space-y-2.5">
                  {activeTab.conversation.map((turn, i) => {
                    const isAI = turn.speaker === 'ai';
                    return (
                      <div
                        key={i}
                        className={`flex ${isAI ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[88%] p-3.5 rounded-xl text-xs leading-relaxed ${
                            isAI
                              ? 'bg-brand-50/80 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 text-slate-900 dark:text-slate-100'
                              : 'bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <div className={`text-[10px] font-semibold mb-1 flex items-center gap-1.5 ${isAI ? 'text-brand-700 dark:text-brand-300' : 'text-slate-500 dark:text-slate-400'}`}>
                            {isAI ? <Bot className="w-3.5 h-3.5 text-brand-600" /> : <User className="w-3.5 h-3.5" />}
                            <span>{turn.label}</span>
                          </div>
                          <p>{turn.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Practical Business Result Card */}
                <div className="mt-4 p-5 rounded-xl bg-slate-900 text-slate-200 border border-slate-800 text-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span className="font-bold text-white text-sm">
                        {activeTab.resultCard.title}
                      </span>
                    </div>
                    <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800/80 px-2.5 py-1 rounded-full font-medium">
                      {activeTab.resultCard.badge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {activeTab.resultCard.rows.map((row, idx) => (
                      <div key={idx} className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/60">
                        <span className="text-[10px] text-slate-400 block mb-0.5">{row.label}</span>
                        <span className="text-slate-200 font-medium text-xs">{row.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                    <span className="text-emerald-400 font-medium">
                      ✓ {activeTab.resultCard.footerNote}
                    </span>
                  </div>
                </div>

              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
