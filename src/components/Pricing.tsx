import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const PLANS = [
  {
    name: "Beta Tester",
    price: "$29",
    desc: "Perfect for testing and small prototypes.",
    features: [
      "1,000 AI Minutes",
      "Up to 2 Chatbots",
      "Basic Analytics",
      "Email Support",
      "Community Access"
    ],
    highlight: false
  },
  {
    name: "Early Adopter",
    price: "$99",
    desc: "Test with full features at a discounted rate.",
    features: [
      "10,000 AI Minutes",
      "Unlimited Chatbots",
      "Advanced Analytics",
      "Priority Support",
      "Custom AI Personalities",
      "API Access"
    ],
    highlight: true
  }
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple, Transparent <span className="text-gradient">Pricing</span></h2>
          <p className="text-gray-400">Scale your automation as your business grows.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-[2.5rem] flex flex-col ${
                plan.highlight 
                  ? 'bg-gradient-to-b from-accent-blue/10 to-transparent border-2 border-accent-blue/50 shadow-[0_0_40px_rgba(56,189,248,0.1)]' 
                  : 'glass'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-blue text-white text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-gray-500">/mo</span>}
                </div>
                <p className="text-gray-500 text-sm">{plan.desc}</p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex gap-3 text-sm text-gray-300">
                    <Check className="w-5 h-5 text-accent-blue flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-2xl font-bold transition-all active:scale-95 ${
                plan.highlight 
                  ? 'bg-accent-blue hover:bg-accent-blue/90 shadow-[0_0_20px_rgba(56,189,248,0.3)]' 
                  : 'glass hover:bg-white/10'
              }`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
