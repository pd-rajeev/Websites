import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-900 pt-16 pb-12 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Structured 4-Column Enterprise Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-slate-900">
          
          {/* Column 1: Products */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-4">Products</h4>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#products" className="hover:text-white transition-colors">AI Voice Calling (Inbound/Outbound)</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Bulk Scheduled Calling Campaigns</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Customized WhatsApp Business Bots</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Automated SMS Confirmations</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Omnichannel Website Chat</a></li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-4">Solutions</h4>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#solutions" className="hover:text-white transition-colors">Hospitals & Clinics</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Restaurants & Cloud Kitchens</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Sales & Bulk Outreach</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Customer Support Teams</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Multi-Branch Retail Chains</a></li>
            </ul>
          </div>

          {/* Column 3: Trust & Onboarding */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-4">Trust & Setup</h4>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">Keep Your Existing Numbers</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">Private Branch Dashboards</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">Official WhatsApp Partner</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">99.99% Uptime SLA</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">Architecture for IT Teams</a></li>
            </ul>
          </div>

          {/* Column 4: Company & Support */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-4">Company & Support</h4>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#pricing" className="hover:text-white transition-colors">Book a Live Demo</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Get Custom Quote</a></li>
              <li><a href="/console" className="hover:text-white transition-colors">Client Login Portal</a></li>
              <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & System Status */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-tight text-sm">
              Nat<span className="text-brand-500">Voice</span>
            </span>
            <span>—</span>
            <span>© 2026 NatVoice Technologies Pvt. Ltd. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-300 font-medium">All Systems Operational · 99.99% Uptime</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
