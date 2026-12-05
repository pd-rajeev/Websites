
import { motion } from 'framer-motion';

export const CTASection = () => {
  return (
    <section className="py-32 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto glass p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-blue/10 via-accent-purple/5 to-transparent pointer-events-none" />
        
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Ready to Transform Your <br /><span className="text-gradient">Customer Experience?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            Join thousands of businesses already scaling their operations with NatVoice AI. Start your 14-day free trial today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="btn-primary w-full sm:w-auto">
              Start Free Trial
            </button>
            <button className="btn-secondary w-full sm:w-auto">
              Schedule Demo
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
