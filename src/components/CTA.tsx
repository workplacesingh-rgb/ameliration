import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function CTA({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="py-24 bg-brand-800 relative overflow-hidden">
      <div className="absolute inset-0 pattern-dots text-white/5 bg-brand-900" />
      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold font-display text-white mb-6"
        >
          Ready to support your team?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-brand-100 mb-10"
        >
          Schedule a free 30-minute consultation and discover how we can help your company uncover hidden profits.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <button 
            onClick={onOpenModal}
            className="inline-flex justify-center items-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-500 transition-colors shadow-lg shadow-brand-600/20"
          >
            Schedule Consultation
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
