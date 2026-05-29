import { motion } from 'motion/react';
import { Target, TrendingUp, Users2, HelpCircle } from 'lucide-react';

const QUESTIONS = [
  "How can we increase revenue?",
  "How can we cut costs?",
  "How can we drive more customer satisfaction?",
  "How can we get our employees more engaged?",
  "Why are we spending more than we bring in?"
];

const SERVICES = [
  {
    icon: Users2,
    title: "Train Your Team",
    description: "We tap into your team’s collective strength and boost your company’s profitability collaboratively. Our expert trainers coach and mentor each team member every step of the way."
  },
  {
    icon: TrendingUp,
    title: "Improve Your Business Process",
    description: "We consistently deliver hefty returns to our clients by analyzing your company’s current performance and making data-driven recommendations."
  }
];

export function Features() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* The Challenge Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-brand-600 text-sm font-semibold mb-6">
              Understanding Your Challenges
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-6 leading-tight">
              We’re a for-profit company, too. <span className="text-brand-600 block mt-2">We understand your challenges.</span>
            </h2>
            <p className="text-xl text-slate-600 font-sans mb-8 leading-relaxed">
              Are some of these questions keeping you up at night?
            </p>
            <ul className="space-y-4 font-sans text-slate-700 font-medium text-lg mb-8">
              {QUESTIONS.map((q, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center flex-shrink-0">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <span>{q}</span>
                </motion.li>
              ))}
            </ul>
            <div className="p-6 bg-brand-50 rounded-2xl border border-brand-100 text-brand-800 font-sans leading-relaxed">
              We help your team by providing them with training and help you develop and set in place a strategy that will lead to <strong>increased profitability in as little as six months.</strong>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" 
                alt="Team collaborating" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-brand-400/20 rounded-full blur-[60px]" />
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-slate-200/50 rounded-full blur-[60px]" />
          </div>
        </div>

        {/* Services Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 pt-16 border-t border-slate-100">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-6">
            We support your company and your team.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {SERVICES.map((feature, i) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm hover:border-brand-400 hover:shadow-xl hover:shadow-brand-600/5 transition-all text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-display text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed font-sans text-lg">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
