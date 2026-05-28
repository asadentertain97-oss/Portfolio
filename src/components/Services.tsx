import { motion } from 'motion/react';
import { SERVICES } from '../data';
import * as Icons from 'lucide-react';
import { HelpCircle, Check, ArrowRight } from 'lucide-react';

export default function Services() {
  const getIcon = (iconName: string, colorClass: string) => {
    const NamedIcon = (Icons as any)[iconName];
    if (NamedIcon) {
      return <NamedIcon className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />;
    }
    return <Icons.HelpCircle className="w-6 h-6 text-zinc-400" />;
  };

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5" id="services">
      {/* Background neon lights */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md">
            <Icons.Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase font-mono">Expert Solutions</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase">
            Premium Branding Services
          </h2>
          
          <p className="text-white/60 font-sans text-sm sm:text-base leading-relaxed font-light">
            I offer a wide suite of visual branding and digital solutions meticulously engineered to elevate your products above the competition.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ 
                y: -6, 
                scale: 1.01, 
                borderColor: 'rgba(34, 211, 238, 0.3)', 
                boxShadow: '0 20px 40px -15px rgba(168, 85, 247, 0.15)' 
              }}
              className={`p-6 rounded-2xl bg-white/5 border border-white/10 ${service.colorClass} border-l-2 hover:border-cyan-400 transition-colors duration-300 group flex flex-col justify-between space-y-5 h-full backdrop-blur-xl cursor-default`}
            >
              <div className="space-y-4">
                {/* Header Row */}
                <div className="flex items-center justify-between">
                  {/* Glowing Icon Frame */}
                  <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-md">
                    {getIcon(service.iconName, service.colorClass)}
                  </div>
                  {/* Item index */}
                  <span className="text-xs font-mono font-bold text-white/40 block">
                    {`0${idx + 1}`}
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-white font-display uppercase">
                    {service.title}
                  </h3>
                  <p className="text-xs text-white/60 font-sans leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Tags & Action Row */}
              <div className="space-y-3.5 pt-4 border-t border-white/5">
                <div className="flex flex-wrap gap-1">
                  {service.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-mono text-white/50 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-[10px] font-mono text-white/30">Includes Commercial rights</span>
                  <button
                    onClick={() => {
                      const el = document.getElementById('contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-cyan-400 hover:text-white transition-colors duration-200 flex items-center space-x-1 font-bold font-sans uppercase"
                  >
                    <span>Order</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom request prompt bar */}
        <div className="mt-16 text-center max-w-xl mx-auto space-y-4 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-lg">
          <h4 className="text-lg font-bold text-white uppercase">Need a dynamic, hybrid campaign package?</h4>
          <p className="text-xs text-white/60 font-light">
            Let's discuss pricing, visual scope, and direct vector files formatting so your team has a perfect asset kit.
          </p>
          <motion.button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 20px -5px rgba(147, 51, 234, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-lg font-bold uppercase tracking-widest text-xs transition-transform cursor-pointer shadow-lg"
          >
            Schedule Briefing
          </motion.button>
        </div>
      </div>
    </section>
  );
}
