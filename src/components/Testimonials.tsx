import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Quote, MessageSquare, Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5" id="testimonials">
      {/* Background neon soft color lights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/2 right-0 translate-y-1/2 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md">
            <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase font-mono">Client Success</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase animate-fade-in-up">
            Vouched Design Quality
          </h2>
          
          <p className="text-white/60 font-sans text-sm sm:text-base font-light">
            What founders, agencies, and online content creators say about brand guidelines and packaging kits.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400 transition-colors duration-300 relative flex flex-col justify-between h-full shadow-lg group backdrop-blur-xl"
            >
              {/* Backing Quote element decoration */}
              <Quote className="absolute top-4 right-4 w-12 h-12 text-zinc-800/10 group-hover:text-cyan-400/10 transition-colors pointer-events-none" />

              <div className="space-y-4">
                {/* Visual Quote Ratings stars */}
                <div className="flex items-center space-x-1 py-1 animate-pulse">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                {/* Feedback Quote */}
                <p className="text-white/80 font-sans text-sm leading-relaxed italic relative z-10 font-light">
                  "{test.quote}"
                </p>
              </div>

              {/* Client specifications and avatar */}
              <div className="flex items-center gap-3.5 pt-5 border-t border-white/5 mt-6 relative z-10">
                <img
                  src={test.avatar}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                />
                <div className="text-left">
                  <h4 className="text-sm font-bold text-white font-display group-hover:text-cyan-400 transition-colors uppercase">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-white/40 font-mono uppercase tracking-wider">
                    {test.role} • <span className="text-white/20">{test.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Trust bar */}
        <div className="mt-16 text-center border-t border-white/5 pt-10">
          <p className="text-[10px] font-mono uppercase text-white/30 tracking-widest leading-loose">
            • SECURE DELIVERABLES • pixel perfect scaling • print industry compliant • commercial right release
          </p>
        </div>
      </div>
    </section>
  );
}
