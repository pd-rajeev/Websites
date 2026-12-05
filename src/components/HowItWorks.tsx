import { motion } from 'framer-motion';

const STEPS = [
  {
    step: "01",
    title: "Configure your AI pipeline",
    desc: "Select your preferred LLM and voice providers to match your brand's personality."
  },
  {
    step: "02",
    title: "Deploy chatbot or voicebot",
    desc: "Embed our widget or connect our API to your phone lines in just a few clicks."
  },
  {
    step: "03",
    title: "Monitor, analyze, and optimize",
    desc: "Use our dashboard to track performance and fine-tune your bots for better results."
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-32 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">Start in 3 Simple Steps</h2>
          <p className="text-gray-400">Going from zero to AI-automated customer service is faster than you think.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[20%] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
          
          {STEPS.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 text-center"
            >
              <div className="w-16 h-16 rounded-full glass border-white/20 flex items-center justify-center mx-auto mb-8 text-2xl font-bold text-accent-blue shadow-[0_0_30px_rgba(56,189,248,0.2)]">
                {item.step}
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-[250px] mx-auto">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
