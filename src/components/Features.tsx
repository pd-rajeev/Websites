import { motion } from 'framer-motion';
import { LayoutDashboard, Languages, MessageSquare, BarChart3, Terminal, Cpu, CreditCard } from 'lucide-react';

const FEATURES = [
  {
    title: "Smart Dashboard",
    description: "Track usage, monitor performance, and control costs in real-time",
    icon: LayoutDashboard,
    color: "text-blue-500",
  },
  {
    title: "Multilingual VoiceBots",
    description: "Handle customer calls in multiple languages with human-like AI",
    icon: Languages,
    color: "text-purple-500",
  },
  {
    title: "AI Chatbots",
    description: "Automate conversations across web and apps instantly",
    icon: MessageSquare,
    color: "text-pink-500",
  },
  {
    title: "Quality Analysis",
    description: "Gain insights from conversations and continuously improve responses",
    icon: BarChart3,
    color: "text-cyan-500",
  },
  {
    title: "API Playground",
    description: "Test and fine-tune your AI pipeline before deployment",
    icon: Terminal,
    color: "text-emerald-500",
  },
  {
    title: "Dynamic AI Integration",
    description: "Switch between AI providers seamlessly without code changes",
    icon: Cpu,
    color: "text-orange-500",
  },
  {
    title: "Billing & Usage",
    description: "Transparent pricing with detailed usage tracking",
    icon: CreditCard,
    color: "text-indigo-500",
  }
];

export const Features = () => {
  return (
    <section id="features" className="pt-16 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Designed for Modern <span className="text-gradient">AI Operations</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Everything you need to build, deploy, and scale enterprise-grade AI conversational interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-3xl neon-border group cursor-default"
            >
              <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
