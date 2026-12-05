import React from 'react';
import { 
  MessageSquare, 
  PhoneCall, 
  Smartphone, 
  Calendar, 
  CheckCircle2, 
  Check
} from 'lucide-react';

const compatibilityBadges = [
  {
    name: 'Official WhatsApp Business',
    type: 'Meta Cloud API',
    icon: MessageSquare,
  },
  {
    name: 'Exotel',
    type: 'Indian Telephony',
    icon: PhoneCall,
  },
  {
    name: 'Twilio',
    type: 'Global Carrier',
    icon: PhoneCall,
  },
  {
    name: 'Your Existing Phone Numbers',
    type: 'Zero Porting Needed',
    icon: Smartphone,
  },
  {
    name: 'SMS Gateways',
    type: 'Instant Delivery',
    icon: Smartphone,
  },
  {
    name: 'Google Calendar / CRMs',
    type: 'Live 2-Way Sync',
    icon: Calendar,
  },
];

export const InfrastructureStrip: React.FC = () => {
  return (
    <section className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-6 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 flex-shrink-0 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Compatible With Your Existing Setup</span>
          </div>

          <div className="w-full flex-1 flex flex-wrap items-center justify-start md:justify-end gap-x-6 gap-y-3">
            {compatibilityBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.name}
                  className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200"
                >
                  <Icon className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="font-semibold">{badge.name}</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 rounded px-1.5 py-0.5 bg-slate-50 dark:bg-slate-800">
                    {badge.type}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export const TrustStrip = InfrastructureStrip;
