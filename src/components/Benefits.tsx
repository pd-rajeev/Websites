import { motion } from 'framer-motion';
import { Target, Clock, TrendingUp, Users } from 'lucide-react';

const BENEFITS = [
  {
    title: "60% Cost Reduction",
    text: "Reduce support costs by up to 60% compared to traditional human-only centers.",
    icon: Target,
  },
  {
    title: "24/7 Availability",
    text: "Handle customer interactions 24 hours a day, 7 days a week, with no downtime.",
    icon: Clock,
  },
  {
    title: "Instant Scaling",
    text: "Improve response time instantly and scale without hiring more human agents.",
    icon: TrendingUp,
  },
  {
    title: "Human-at-Scale",
    text: "Maintain a high quality of service while handling thousands of parallel conversations.",
    icon: Users,
  }
];

export const Benefits = () => {
  return (
    <section className="py-32 bg-accent-blue/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Why Businesses Choose <br />
              <span className="text-gradient">NatVoice AI</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              We help you bridge the gap between human expertise and AI efficiency, enabling your business to handle every customer with care.
            </p>
            <button className="btn-primary">Learn More About ROI</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BENEFITS.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-2xl"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center mb-4">
                  <benefit.icon className="w-5 h-5 text-accent-blue" />
                </div>
                <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {benefit.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
