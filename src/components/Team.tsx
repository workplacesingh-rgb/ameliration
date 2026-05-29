import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '../data';

export function Team() {
  return (
    <section id="team" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4 text-center md:text-left">
            Meet the Experts
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl font-sans text-center md:text-left">
            Our team brings decades of combined experience in process optimization, leadership training, and revenue growth.
          </p>
        </div>

        <div className="space-y-12">
          {TEAM_MEMBERS.map((member, i) => (
            <motion.div 
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start shadow-sm border border-slate-100 group"
            >
              <div className="w-full md:w-64 flex-shrink-0">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-200 mb-4">
                  {member.image ? (
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 font-display text-2xl">
                      {member.name.charAt(0)}
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-bold font-display text-slate-900">
                  {member.name} {member.credentials && <span className="text-slate-500 font-normal">, {member.credentials}</span>}
                </h3>
                {member.role && (
                  <p className="text-brand-600 font-medium text-sm mt-1 leading-snug">{member.role}</p>
                )}
              </div>
              <div className="flex-grow pt-2 md:pt-4">
                {member.bio ? (
                  <div className="space-y-4 text-slate-600 font-sans leading-relaxed">
                    {member.bio.split('\n\n').map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400 italic font-sans">No biography provided.</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
