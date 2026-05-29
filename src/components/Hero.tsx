import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, TrendingUp } from 'lucide-react';

export function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-900 text-white">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.3, 0.5],
            rotate: [0, 45, 360]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] rounded-full bg-brand-800/80 blur-[100px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, -50, 0],
            y: [0, 50, 0]
          }}
          transition={{ 
            duration: 18, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-brand-600/40 blur-[120px]" 
        />
        <motion.div
          animate={{ 
            backgroundPosition: ["0px 0px", "40px -40px"],
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute inset-0 opacity-10" 
          style={{ 
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`, 
            backgroundSize: '40px 40px' 
          }} 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-800 border border-brand-600/50 text-brand-100 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              The Proof is in the Process
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-bold font-display tracking-tight leading-[1.1] mb-6"
          >
            Are your company's profits <span className="text-brand-400">hiding in plain sight?</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg lg:text-xl text-slate-300 font-sans mb-10 max-w-2xl leading-relaxed"
          >
            Let us give your team the vision to find them. We help for-profit companies increase profits by fundamentally enhancing the capabilities of their teams.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button 
              onClick={onOpenModal}
              className="inline-flex justify-center items-center gap-2 bg-white text-brand-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-slate-100 transition-colors"
            >
              Consultation
              <ArrowRight className="w-5 h-5" />
            </button>
            <a 
              href="#services"
              className="inline-flex justify-center items-center gap-2 bg-brand-800 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-700 transition-colors border border-brand-600"
            >
              How we work
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-14 flex items-center gap-8 text-slate-400 text-sm font-medium"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brand-400" />
              <span>Training Programs</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brand-400" />
              <span>Process Optimization</span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hidden lg:block relative h-[500px] w-full"
        >
          {/* Main abstract rings */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-brand-400/20 rounded-full border-dashed"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-brand-400/30 rounded-full"
          />
          {/* Floating elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] right-[10%] w-32 h-32 bg-brand-800/80 backdrop-blur-xl border border-brand-500/30 rounded-2xl p-4 shadow-2xl flex items-center justify-center"
          >
             <TrendingUp className="w-12 h-12 text-brand-400" />
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[20%] left-[10%] w-48 h-32 bg-brand-800/80 backdrop-blur-xl border border-brand-500/30 rounded-2xl p-5 shadow-2xl flex flex-col justify-between"
          >
             <div className="flex gap-2 items-end h-14">
               <motion.div animate={{ height: ["40%", "80%", "40%"] }} transition={{duration: 4, repeat: Infinity}} className="w-full bg-slate-300 rounded-sm" />
               <motion.div animate={{ height: ["60%", "100%", "60%"] }} transition={{duration: 4, repeat: Infinity, delay: 1}} className="w-full bg-brand-500 rounded-sm" />
               <motion.div animate={{ height: ["30%", "60%", "30%"] }} transition={{duration: 4, repeat: Infinity, delay: 2}} className="w-full bg-brand-400 rounded-sm" />
             </div>
             <div className="h-2 w-1/2 bg-brand-600 rounded-full mt-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
