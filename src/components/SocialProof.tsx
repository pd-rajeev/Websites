
import { motion } from 'framer-motion';

const LOGOS = [
  "NEXTAI", "VOX", "CLOUDHAWK", "STREAMLINE", "ORACLE", "VELOCITY"
];

export const SocialProof = () => {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-gray-500 text-sm font-semibold uppercase tracking-widest mb-12">
          Trusted by growing businesses and AI-driven teams
        </p>
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500"
        >
          {LOGOS.map((logo) => (
            <motion.div 
              key={logo}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 }
              }}
              className="text-xl font-bold tracking-tighter text-white"
            >
              {logo}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
