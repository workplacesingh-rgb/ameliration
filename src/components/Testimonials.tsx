import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    text: "Being a relatively small operation and with limited exposure to outside professional advisors, Rich quickly gained our management team’s trust and their positive participation.\n\nWithout hesitation, I would recommend Amelioration Inc. and Rich St. Rose’s consultation services.",
    author: "Douglas Keeslar",
    title: "Former President and CEO, Champion"
  },
  {
    text: "Amelioration Incorporated did an excellent job training and leading our team to analyze our manufacturing operations, identify opportunities, and make specific recommendations for improvement that will be worth hundreds of thousands of dollars in additional net revenue to our company for years to come.",
    author: "Scott Samson",
    title: "President, S & N Finishing"
  },
  {
    text: "Over four weeks, Amelioration Inc. was able to successfully lead the core team to identify several opportunities to streamline operations, improve delivery, and significantly increase profits – all while still utilizing existing space and resources.",
    author: "Neil J Minihane",
    title: "Principal, Turnworks, LLC"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-brand-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4">
            Hear From Our Clients
          </h2>
          <p className="text-lg text-slate-600 font-sans">
            We measure our success by the bottom-line results we generate for our partners.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-brand-100 flex flex-col relative"
            >
              <Quote className="w-12 h-12 text-brand-100 absolute top-8 right-8" />
              <div className="flex-grow z-10 mb-8">
                <p className="text-slate-700 font-sans leading-relaxed whitespace-pre-wrap">
                  "{testimonial.text}"
                </p>
              </div>
              <div className="border-t border-slate-100 pt-6">
                <p className="font-bold font-display text-slate-900 text-lg">{testimonial.author}</p>
                <p className="text-brand-600 font-medium text-sm">{testimonial.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
