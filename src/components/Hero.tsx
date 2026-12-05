import React, { useState } from 'react';
import { 
  PhoneCall, 
  ArrowRight, 
  Bot, 
  User, 
  MessageSquare, 
  MapPin, 
  CheckCircle2, 
  Radio, 
  Calendar, 
  Send, 
  Clock, 
  Sparkles,
  Smartphone,
  CalendarCheck,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroProps {
  onOpenModal: (action: string, phone?: string) => void;
}

type TabType = 'calling' | 'bulk' | 'whatsapp' | 'sms-chat';

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  const [activeTab, setActiveTab] = useState<TabType>('calling');

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Buyer-Focused Value & Action */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/80 text-brand-700 dark:text-brand-300 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-brand-600 animate-pulse" />
              <span>Voice AI & WhatsApp Business Automation Suite</span>
            </div>

            {/* Buyer-Centric Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              Automate Your Business Calls, WhatsApp & SMS — Without Changing Your Numbers
            </h1>

            {/* Practical Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-xl">
              NatVoice answers customer calls 24/7, runs scheduled reminder call campaigns, takes food orders and appointments on WhatsApp, and sends instant SMS confirmations in English and regional Indian languages.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                onClick={() => onOpenModal('connect-natvoice')}
                className="btn-primary py-3 px-6 text-sm sm:text-base font-semibold shadow-sm hover:shadow"
              >
                <span>Book a Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
	      {/*
              <button
                onClick={() => onOpenModal('test-voicebot')}
                className="btn-secondary py-3 px-6 text-sm sm:text-base font-semibold dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <PhoneCall className="w-4 h-4 text-brand-600" />
		 <span>Try a Test Call</span> 
              </button>*/}
            </div>

            {/* Trust Bullets */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-3 gap-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>Zero phone line changes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>Official WhatsApp partner</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>Live in 3 to 5 business days</span>
              </div>
            </div>

          </div>

          {/* Right Column: ONE Interactive Product Explorer Card (4 Tabs) */}
          <div className="lg:col-span-6 w-full">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-card overflow-hidden">
              
              {/* Product Explorer Tab Bar */}
              <div className="bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 p-2 overflow-x-auto no-scrollbar">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
                  <button
                    onClick={() => setActiveTab('calling')}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center justify-center gap-1.5 text-center ${
                      activeTab === 'calling'
                        ? 'bg-white dark:bg-slate-700 text-brand-700 dark:text-white shadow-xs border border-slate-200 dark:border-slate-600'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <PhoneCall className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">Inbound & Outbound</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('bulk')}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center justify-center gap-1.5 text-center ${
                      activeTab === 'bulk'
                        ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-xs border border-slate-200 dark:border-slate-600'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Radio className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">Bulk Calling</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('whatsapp')}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center justify-center gap-1.5 text-center ${
                      activeTab === 'whatsapp'
                        ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 shadow-xs border border-slate-200 dark:border-slate-600'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">WhatsApp Bot</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('sms-chat')}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center justify-center gap-1.5 text-center ${
                      activeTab === 'sms-chat'
                        ? 'bg-white dark:bg-slate-700 text-amber-700 dark:text-amber-400 shadow-xs border border-slate-200 dark:border-slate-600'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">SMS & Web Chat</span>
                  </button>
                </div>
              </div>

              {/* Product Content Window */}
              <AnimatePresence mode="wait">
                
                {/* TAB 1: Inbound & Outbound Calling */}
                {activeTab === 'calling' && (
                  <motion.div
                    key="calling-tab"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="p-5 space-y-4"
                  >
                    {/* Status Strip */}
                    <div className="flex items-center justify-between text-xs py-1.5 px-3 bg-brand-50 dark:bg-brand-950/40 rounded-lg border border-brand-200/80 dark:border-brand-800/80 text-brand-900 dark:text-brand-200 font-medium">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>24/7 Automated Reception · Inbound Customer Call</span>
                      </div>
                      <span className="text-[11px] text-brand-700 dark:text-brand-300">Staff Handoff Ready</span>
                    </div>

                    {/* Dialogue */}
                    <div className="space-y-2.5 text-xs">
                      <div className="flex justify-start">
                        <div className="max-w-[85%] bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                          <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5">Patient</p>
                          <p>"Hello, I need an appointment with Dr. Rao for a general checkup this Friday."</p>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <div className="max-w-[85%] bg-brand-50 dark:bg-brand-950/70 text-slate-900 dark:text-slate-100 px-3.5 py-2 rounded-xl border border-brand-200 dark:border-brand-800">
                          <p className="text-[10px] font-semibold text-brand-700 dark:text-brand-300 mb-0.5">NatVoice Voice Assistant</p>
                          <p>"Dr. Rao has open slots this Friday at 11:30 AM and 4:00 PM. Which time works best for you?"</p>
                        </div>
                      </div>

                      <div className="flex justify-start">
                        <div className="max-w-[85%] bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                          <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5">Patient</p>
                          <p>"Let's do 4:00 PM please."</p>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <div className="max-w-[85%] bg-brand-50 dark:bg-brand-950/70 text-slate-900 dark:text-slate-100 px-3.5 py-2 rounded-xl border border-brand-200 dark:border-brand-800">
                          <p className="text-[10px] font-semibold text-brand-700 dark:text-brand-300 mb-0.5">NatVoice Voice Assistant</p>
                          <p>"Confirmed for Friday at 4:00 PM! I have booked your slot on the hospital calendar and sent the confirmation SMS to your phone."</p>
                        </div>
                      </div>
                    </div>

                    {/* Result Card */}
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-lg border border-emerald-200 dark:border-emerald-800 text-xs">
                      <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold mb-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Action Completed: Appointment Locked in Doctor Calendar</span>
                      </div>
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                        Doctor calendar updated · SMS sent to patient · Urgent calls seamlessly transferred to clinic reception.
                      </p>
                    </div>

                    <div className="pt-1 flex items-center justify-between text-xs">
                      <button
                        onClick={() => onOpenModal('test-voicebot')}
                        className="text-brand-600 dark:text-brand-400 font-semibold hover:underline inline-flex items-center gap-1"
                      >
                        Try a live test call on your phone &rarr;
                      </button>
                      <span className="text-[11px] text-slate-400">English, Hindi & Telugu</span>
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: Bulk Scheduled Calling */}
                {activeTab === 'bulk' && (
                  <motion.div
                    key="bulk-tab"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="p-5 space-y-4"
                  >
                    {/* Status Strip */}
                    <div className="flex items-center justify-between text-xs py-1.5 px-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-lg border border-indigo-200/80 dark:border-indigo-800/80 text-indigo-900 dark:text-indigo-200 font-medium">
                      <div className="flex items-center gap-2">
                        <Radio className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                        <span>Automated Campaign · 1,200 Health Checkup Reminders</span>
                      </div>
                      <span className="text-[11px] text-indigo-600 dark:text-indigo-400">Time Window: 10 AM – 1 PM</span>
                    </div>

                    {/* Dialogue */}
                    <div className="space-y-2.5 text-xs">
                      <div className="flex justify-start">
                        <div className="max-w-[85%] bg-indigo-50/70 dark:bg-indigo-950/60 text-slate-900 dark:text-slate-100 px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800">
                          <p className="text-[10px] font-semibold text-indigo-700 dark:text-indigo-300 mb-0.5">Automated Clinic Caller</p>
                          <p>"Hello Rajesh! Calling from Sunshine Hospital. Your annual wellness checkup is due this month. Would you like to schedule a slot this weekend?"</p>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <div className="max-w-[85%] bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                          <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5">Rajesh (+91 98490-XXXXX)</p>
                          <p>"Yes, is Saturday morning around 10 AM open?"</p>
                        </div>
                      </div>

                      <div className="flex justify-start">
                        <div className="max-w-[85%] bg-indigo-50/70 dark:bg-indigo-950/60 text-slate-900 dark:text-slate-100 px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800">
                          <p className="text-[10px] font-semibold text-indigo-700 dark:text-indigo-300 mb-0.5">Automated Clinic Caller</p>
                          <p>"Yes! Slot reserved for Saturday at 10:00 AM at the Jubilee Hills clinic. The location map and prep instructions are now on your WhatsApp."</p>
                        </div>
                      </div>
                    </div>

                    {/* Result Card */}
                    <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-lg border border-indigo-200 dark:border-indigo-800 text-xs">
                      <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-300 font-semibold mb-1">
                        <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                        <span>Campaign Outcome: 100% Automated Reminders & Live Rescheduling</span>
                      </div>
                      <p className="text-[11px] text-indigo-700 dark:text-indigo-400">
                        Zero staff manual dialing hours · Auto-retries unanswered numbers · Results sync directly to your CRM.
                      </p>
                    </div>

                    <div className="pt-1 flex items-center justify-between text-xs">
                      <button
                        onClick={() => onOpenModal('connect-natvoice')}
                        className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline inline-flex items-center gap-1"
                      >
                        Plan your bulk calling campaign &rarr;
                      </button>
                      <span className="text-[11px] text-slate-400">Set custom call timings</span>
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: Custom WhatsApp Bot */}
                {activeTab === 'whatsapp' && (
                  <motion.div
                    key="whatsapp-tab"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="p-5 space-y-4"
                  >
                    {/* Status Strip */}
                    <div className="flex items-center justify-between text-xs py-1.5 px-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-lg border border-emerald-200/80 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200 font-medium">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Bawarchi Express · Official WhatsApp Assistant</span>
                      </div>
                      <span className="text-[11px] text-emerald-700 dark:text-emerald-400">Live Kitchen Sync</span>
                    </div>

                    {/* Dialogue */}
                    <div className="space-y-2.5 text-xs">
                      <div className="flex justify-start">
                        <div className="max-w-[85%] bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                          <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5">Customer</p>
                          <p>"Hi, I want to order 2 Paneer Biryani and 1 Gulab Jamun for home delivery."</p>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <div className="max-w-[85%] bg-emerald-50 dark:bg-emerald-950/60 text-slate-900 dark:text-slate-100 px-3.5 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800">
                          <p className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 mb-0.5">Bawarchi WhatsApp Bot</p>
                          <p>
                            Added: 2x Paneer Biryani (₹560), 1x Gulab Jamun (₹90). <strong>Total: ₹650</strong>. Please share your delivery location pin.
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-start">
                        <div className="max-w-[85%] bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                          <div className="flex items-center gap-2 font-medium text-slate-900 dark:text-white">
                            <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                            <span>📍 Location Shared: Madhapur, Hyderabad</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <div className="max-w-[85%] bg-emerald-50 dark:bg-emerald-950/60 text-slate-900 dark:text-slate-100 px-3.5 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800">
                          <p className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 mb-0.5">Bawarchi WhatsApp Bot</p>
                          <p>Order <strong>#FD-8920</strong> confirmed! Delivery in ~30 mins. Live kitchen display updated.</p>
                        </div>
                      </div>
                    </div>

                    {/* Result Card */}
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-lg border border-emerald-200 dark:border-emerald-800 text-xs">
                      <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold mb-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Action Completed: Live Order Sent to Kitchen & Owner WhatsApp</span>
                      </div>
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                        Exact GPS delivery pin captured · UPI link dispatched · Owner dashboard updated in real time.
                      </p>
                    </div>

                    <div className="pt-1 flex items-center justify-between text-xs">
                      <button
                        onClick={() => onOpenModal('connect-natvoice')}
                        className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline inline-flex items-center gap-1"
                      >
                        Launch WhatsApp ordering for your store &rarr;
                      </button>
                      <span className="text-[11px] text-slate-400">Official Meta verified</span>
                    </div>
                  </motion.div>
                )}

                {/* TAB 4: Automated SMS & Web Chat */}
                {activeTab === 'sms-chat' && (
                  <motion.div
                    key="sms-chat-tab"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="p-5 space-y-4"
                  >
                    {/* Status Strip */}
                    <div className="flex items-center justify-between text-xs py-1.5 px-3 bg-amber-50 dark:bg-amber-950/40 rounded-lg border border-amber-200/80 dark:border-amber-800/80 text-amber-900 dark:text-amber-200 font-medium">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-3.5 h-3.5 text-amber-600" />
                        <span>Instant SMS Notification & 24/7 Website Assistant</span>
                      </div>
                      <span className="text-[11px] text-amber-700 dark:text-amber-400">Sub-2s Delivery</span>
                    </div>

                    {/* Dialogue & SMS Card */}
                    <div className="space-y-2.5 text-xs">
                      {/* Web Chat turn */}
                      <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Website Live Chat</p>
                        <p className="text-slate-800 dark:text-slate-200">
                          <strong>Visitor:</strong> "What are your diagnostic lab hours tomorrow morning?"
                        </p>
                        <p className="text-slate-800 dark:text-slate-200">
                          <strong>NatVoice Web Bot:</strong> "Our lab opens at 7:00 AM. Fasting blood tests run 7 AM – 11 AM daily. You can also book a home sample collection."
                        </p>
                      </div>

                      {/* SMS notification turn */}
                      <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                          <span>SMS Received on Patient Phone</span>
                          <span>Delivered</span>
                        </div>
                        <p className="text-slate-800 dark:text-slate-200 font-mono text-[11px] bg-white dark:bg-slate-900 p-2 rounded border border-amber-200/60 dark:border-amber-800/60">
                          Sunshine Care: Your appointment #AP-402 is confirmed for tomorrow at 8:00 AM. View clinic map & prep guide: natvoice.in/c/402
                        </p>
                      </div>
                    </div>

                    {/* Result Card */}
                    <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-lg border border-amber-200 dark:border-amber-800 text-xs">
                      <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-semibold mb-1">
                        <CheckCircle2 className="w-4 h-4 text-amber-600" />
                        <span>Action Completed: Instant Lead Capture & Guaranteed SMS Delivery</span>
                      </div>
                      <p className="text-[11px] text-amber-800 dark:text-amber-400">
                        Zero inquiries missed after-hours · Automated SMS follow-ups for missed calls · Fully brand-customized.
                      </p>
                    </div>

                    <div className="pt-1 flex items-center justify-between text-xs">
                      <button
                        onClick={() => onOpenModal('connect-natvoice')}
                        className="text-amber-700 dark:text-amber-400 font-semibold hover:underline inline-flex items-center gap-1"
                      >
                        Add website chat & automated SMS &rarr;
                      </button>
                      <span className="text-[11px] text-slate-400">Syncs with your website in minutes</span>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
