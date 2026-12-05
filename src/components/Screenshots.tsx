import { motion } from 'framer-motion';

const SCREENSHOTS = [
  {
    title: "AI Voice Dashboard",
    description: "Manage your voice agents and monitor real-time performance in a unified interface.",
    src: "/screenshots/dashboard.png",
    category: "DashBoard",
    width: "md:col-span-1"
  },
  {
    title: "Conversational Analytics",
    description: "Deep dive into your customer interactions with high-fidelity sentiment analysis.",
    src: "/screenshots/chatbot.png",
    category: "ChatBot",
    width: "md:col-span-1"
  },
  {
    title: "Multi-lingual VoiceBot",
    description: "Handle customer calls in multiple languages with human-like AI agents.",
    src: "/screenshots/voicebot.png",
    category: "VoiceBot",
    width: "md:col-span-2"
  },
  {
    title: "Quality Analysis",
    description: "Automatically review and score conversations to ensure top-tier customer support.",
    src: "/screenshots/qualityanalysis.png",
    category: "QualityAnalysis",
    width: "md:col-span-1"
  },
  {
    title: "Interactive Playground",
    description: "Test and fine-tune your AI pipeline in real-time before pushing to production.",
    src: "/screenshots/playground.png",
    category: "Playground",
    width: "md:col-span-1"
  },
  {
    title: "Transparent Billing",
    description: "Keep track of your usage and expenses with our detailed, easy-to-understand billing dashboard.",
    src: "/screenshots/billing.png",
    category: "Billing",
    width: "md:col-span-2"
  }
];

export const Screenshots = () => {
  return (
    <section id="screenshots" className="py-24 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-purple/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-blue/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full glass border-white/10 text-accent-blue text-sm font-medium mb-6"
          >
            Interface Sneak Peek
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
          >
            A Platform Built for <span className="text-gradient">Performance</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Explore the powerful tools behind NatVoice. Our interface is designed to be intuitive while providing deep control over your AI workforce.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {SCREENSHOTS.map((shot, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.3 }}
              className={`group flex flex-col ${shot.width}`}
            >
              <div className="relative rounded-2xl overflow-hidden glass border-white/10 group-hover:border-accent-blue/30 transition-all duration-500 shadow-2xl flex-grow">
                {/* Browser Mockup Header */}
                <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center gap-4">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
                  </div>
                  <div className="flex-grow flex justify-center">
                    <div className="bg-white/5 rounded-lg px-4 py-1 text-[10px] text-gray-500 font-mono tracking-tighter border border-white/5 w-full max-w-[200px] text-center truncate">
                      app.natvoice.ai/{shot.category.toLowerCase()}
                    </div>
                  </div>
                </div>

                {/* Image Container */}
                <div className="relative bg-white/[0.02]">
                   <img 
                    src={shot.src} 
                    alt={shot.title}
                    className="w-full h-auto object-contain transition-transform duration-1000 group-hover:scale-[1.02]"
                    onError={(e) => {
                      // Fallback for missing images until user uploads them
                      (e.target as HTMLImageElement).src = `https://placehold.co/1200x800/030014/38BDF8?text=${encodeURIComponent(shot.title)}`;
                    }}
                  />
                </div>
              </div>
              
              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-accent-blue text-xs font-bold tracking-widest uppercase">{shot.category}</span>
                  <div className="h-px flex-grow bg-white/10" />
                </div>
                <h3 className="text-2xl font-bold">{shot.title}</h3>
                <p className="text-gray-400 leading-relaxed">{shot.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
