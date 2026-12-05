import { motion } from 'framer-motion';
import { Headset, PhoneCall, UserPlus, CalendarDays } from 'lucide-react';

const USE_CASES = [
  {
    title: "Customer Support Automation",
    icon: Headset,
    desc: "Resolve routine queries without human intervention, 24/7."
  },
  {
    title: "AI Call Assistants",
    icon: PhoneCall,
    desc: "Handle inbound and outbound calls with natural-sounding AI."
  },
  {
    title: "Lead Qualification",
    icon: UserPlus,
    desc: "Screen and qualify potential customers before they reach sales."
  },
  {
    title: "Appointment Booking",
    icon: CalendarDays,
    desc: "Let AI handle the back-and-forth of scheduling meetings."
  }
];

export const UseCases = () => {
  return (
    <section className="py-32 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold mb-6">Versatile Solutions for <br /><span className="text-gradient">Every Industry</span></h2>
            <p className="text-gray-400">Our platform adapts to your specific business needs, providing specialized solutions for various operational challenges.</p>
          </div>
          <button className="btn-secondary whitespace-nowrap">View All Use Cases</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {USE_CASES.map((uc) => (
            <motion.div
              key={uc.title}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl border-transparent hover:border-accent-purple/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent-purple/10 flex items-center justify-center mb-6 text-accent-purple">
                <uc.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-4 leading-tight">{uc.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {uc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
