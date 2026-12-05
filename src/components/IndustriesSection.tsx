import React from 'react';
import { Building2, HeartPulse, Building, GraduationCap, Landmark, Hotel, ShoppingCart, Briefcase } from 'lucide-react';

export const IndustriesSection: React.FC = () => {
  const industries = [
    {
      title: "Healthcare",
      desc: "Patient appointment rescheduling, lab result inquiry routing, and operational clinic follow-ups.",
      icon: HeartPulse,
      example: "Dental & Medical Appointment Scheduling"
    },
    {
      title: "Real Estate",
      desc: "Instant voice response for property inquiries, qualification of prospective buyers & agent routing.",
      icon: Building,
      example: "Inbound Listing Inquiries & Showing Bookings"
    },
    {
      title: "Education",
      desc: "Student admissions Q&A, campus tour scheduling, and financial aid inquiry handling.",
      icon: GraduationCap,
      example: "Admissions Helpline & Campus Tour Booking"
    },
    {
      title: "Financial Services",
      desc: "Account balance lookups, loan inquiry intake, and appointment booking with financial advisors.",
      icon: Landmark,
      example: "Advisory Call Booking & Verification"
    },
    {
      title: "Hospitality",
      desc: "Hotel reservation assistance, dining availability checks, and guest service FAQs.",
      icon: Hotel,
      example: "Reservation Confirmations & Guest Support"
    },
    {
      title: "E-commerce",
      desc: "Automated order tracking, return policy voice assistance, and instant web chat support.",
      icon: ShoppingCart,
      example: "Order Status & Shipment Tracking Calls"
    },
    // {
    //   title: "Professional Services",
    //   desc: "Legal, accounting, and consulting intake calls, automated client intake, and consultation booking.",
    //   icon: Briefcase,
    //   example: "Client Intake & Initial Consultation Scheduling"
    // }
  ];

  return (
    <section id="industries" className="py-8 md:py-9 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Building2 className="w-4 h-4 text-brand-600" />
            <span>Vertical Applications</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Tailored for High-Volume Sectors.
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Pre-configured conversational logic and compliance boundaries designed for industry-specific operational demands.
          </p>
        </div>

        {/* 7 Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-card hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-brand-600 flex items-center justify-center mb-4 shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-xl mb-2">{ind.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {ind.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 text-xs font-semibold text-brand-700 bg-brand-50/50 p-2.5 rounded-lg">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-normal">Use Case Example</span>
                  {ind.example}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
