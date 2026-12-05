import { motion } from 'framer-motion';

const SHOWCASE_ITEMS = [
  { label: "Dashboard", color: "from-blue-500/20 to-purple-500/20", icon: "📊" },
  { label: "Chatbot UI", color: "from-purple-500/20 to-pink-500/20", icon: "💬" },
  { label: "Voicebot UI", color: "from-pink-500/20 to-orange-500/20", icon: "🎙️" },
  { label: "Billing Page", color: "from-orange-500/20 to-cyan-500/20", icon: "💳" },
  { label: "Playground", color: "from-cyan-500/20 to-blue-500/20", icon: "🎮" },
];

export const ProductShowcase = () => {
  // Double the items for infinite scroll
  const items = [...SHOWCASE_ITEMS, ...SHOWCASE_ITEMS];

  return (
    <section className="py-20 overflow-hidden bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left">
        <h2 className="text-3xl font-bold">Experience the Interface</h2>
        <p className="text-gray-400 mt-2">Powerful tools, simplified for your business</p>
      </div>

      <div className="relative">
        <motion.div 
          className="flex gap-6 px-6"
          animate={{
            x: ["0%", "-50%"]
          }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity
          }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {items.map((item, index) => (
            <motion.div
              key={`${item.label}-${index}`}
              whileHover={{ scale: 1.05 }}
              className={`flex-shrink-0 w-[300px] md:w-[400px] aspect-video rounded-3xl glass border-white/10 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer bg-gradient-to-br ${item.color}`}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
              <span className="text-xl font-bold tracking-tight">{item.label}</span>
              
              {/* Mock UI Elements */}
              <div className="absolute inset-x-8 bottom-8 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="bg-white/20 h-full w-[60%]" />
              </div>
              
              <div className="absolute top-4 right-4 text-[10px] uppercase tracking-widest text-white/30 font-bold border border-white/10 px-2 py-1 rounded-md">
                Live Preview
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Gradient Overlays */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
      </div>
    </section>
  );
};
