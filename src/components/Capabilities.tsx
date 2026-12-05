import React from 'react';
import { 
  PhoneCall, 
  MessageSquare, 
  Smartphone, 
  Globe, 
  ArrowRight, 
  Check, 
  Sparkles 
} from 'lucide-react';

interface CapabilitiesProps {
  onOpenModal?: (action: string) => void;
}

const PRODUCTS = [
  {
    id: 'voice-calling',
    icon: PhoneCall,
    iconBg: 'bg-brand-50 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 border-brand-200 dark:border-brand-800',
    title: 'AI Voice Calling (Inbound, Outbound & Bulk Scheduled)',
    tagline: '24/7 Phone Reception & Scheduled Campaigns',
    description:
      'Never miss a customer call. Automate 24/7 reception, run scheduled bulk reminder or follow-up call campaigns at chosen timings, and seamlessly hand off complex calls to your staff.',
    points: [
      'Answers incoming customer calls instantly 24 hours a day, 7 days a week',
      'Runs high-volume scheduled reminder and follow-up call campaigns at exact timings',
      'Understands natural interruptions (barge-in) and speaks English, Hindi & Telugu',
      'Instantly transfers complex inquiries to human receptionists with full call context',
    ],
  },
  {
    id: 'whatsapp-automation',
    icon: MessageSquare,
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    title: 'Customized WhatsApp Business Automation',
    tagline: 'Tailored Ordering & Booking Assistants',
    description:
      'Launch a tailored WhatsApp assistant for your business—complete with interactive menus/services, order & appointment capture, customer location pins, and a dedicated owner dashboard to manage live orders.',
    points: [
      'Interactive menu browsing, service catalogs, and instant price calculations',
      'Direct customer GPS location pin capture for exact delivery and distance routing',
      'Dedicated store owner & manager dashboard to track orders and staff assignments',
      'Official Meta WhatsApp Business Cloud integration with verified green tick support',
    ],
  },
  {
    id: 'sms-alerts',
    icon: Smartphone,
    iconBg: 'bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800',
    title: 'Automated SMS Alerts & Follow-Ups',
    tagline: 'Instant Confirmations & Missed-Call Catchers',
    description:
      'Send instant booking confirmations, order status updates, payment links, and missed-call follow-ups automatically after every call or chat.',
    points: [
      'Sub-2 second SMS dispatch with verified clinic, store, or brand sender IDs',
      'Automated SMS follow-ups sent whenever a customer line is busy or unanswered',
      'Payment links, digital appointment passes, and live order tracking links',
      'Guaranteed delivery across all Indian telecom networks (DND-compliant)',
    ],
  },
  {
    id: 'website-chat',
    icon: Globe,
    iconBg: 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800',
    title: 'Omnichannel Website Chat',
    tagline: '24/7 Smart Online Receptionist',
    description:
      'Add a smart assistant to your website synced with your exact business timings, pricing, and policies to capture leads and book appointments around the clock.',
    points: [
      'Trained strictly on your verified website content, pricing sheets, and FAQs',
      'Captures visitor names, phone numbers, and requirements for instant team alerts',
      'Direct appointment scheduling into your doctor, clinic, or sales team calendar',
      'Lightweight widget matching your brand colors with zero impact on page load speed',
    ],
  },
];

export const Capabilities: React.FC<CapabilitiesProps> = ({ onOpenModal }) => {
  return (
    <section id="products" className="py-24 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold tracking-wide uppercase mb-4">
            <span>Explore Our Product Suite</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            One Unified Suite to Automate Customer Communication
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Choose the exact tools your business needs—or deploy the complete suite to handle calls, WhatsApp orders, and SMS alerts from one simple dashboard.
          </p>
        </div>

        {/* 4-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PRODUCTS.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.id}
                className="bg-slate-50/50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 shadow-subtle hover:shadow-card"
              >
                <div>
                  {/* Top Icon & Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${product.iconBg}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300 uppercase tracking-wider font-semibold">
                      {product.tagline}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {product.title}
                  </h3>
                  
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Feature Checklist */}
                  <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
                    {product.points.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 leading-snug">
                        <span className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Action: Learn More / Request Setup */}
                {onOpenModal && (
                  <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                    <button
                      onClick={() => onOpenModal('connect-natvoice')}
                      className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 inline-flex items-center gap-1.5 transition-colors group"
                    >
                      <span>Learn More / Request Setup</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
