import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '../data';
import * as Icons from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'creative' | 'specialized' | 'technical'>('all');

  const filteredSkills = activeCategory === 'all' 
    ? SKILLS 
    : SKILLS.filter(skill => skill.category === activeCategory);

  const getIcon = (iconName: string) => {
    // Dynamically retrieve the Icon from Lucide dictionary safely
    const NamedIcon = (Icons as any)[iconName];
    if (NamedIcon) {
      return <NamedIcon className="w-5 h-5 text-white" />;
    }
    return <Icons.Sparkles className="w-5 h-5 text-zinc-400" />;
  };

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5" id="skills">
      {/* Visual background guide */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141416_1px,transparent_1px),linear-gradient(to_bottom,#141416_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md">
            <Icons.Layers className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase font-mono">Expertise Blueprint</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase">
            Design Standards & Skill Sets
          </h2>
          
          <p className="text-white/60 font-sans text-sm sm:text-base font-light">
            Expertise built over 2 years of pushing vectors, rendering mockups, and writing cohesive visual books.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {['all', 'creative', 'specialized', 'technical'].map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300 border cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-purple-600 to-purple-800 text-white border-transparent shadow-[0_4px_15px_rgba(147,51,234,0.3)]'
                  : 'bg-white/5 text-white/60 border-white/10 hover:text-white hover:border-white/20'
              }`}
            >
              {cat === 'all' ? 'All Skills' : cat}
            </motion.button>
          ))}
        </div>

        {/* Animated Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ 
                y: -4, 
                scale: 1.01, 
                borderColor: 'rgba(34, 211, 238, 0.3)', 
                boxShadow: '0 12px 25px -10px rgba(34, 211, 238, 0.15)' 
              }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400 transition-colors duration-300 group backdrop-blur-xl cursor-default"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3.5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${skill.colorClass} flex items-center justify-center p-2 shadow-lg`}>
                    {getIcon(skill.iconName)}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors duration-200 uppercase">
                      {skill.name}
                    </h4>
                    <span className="text-[10px] font-mono uppercase text-white/40 tracking-widest">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-lg font-black bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                    {skill.level}%
                  </span>
                </div>
              </div>

              {/* Progress Slider track */}
              <div className="relative w-full h-2 bg-zinc-950 rounded-full overflow-hidden border border-white/5 p-[1px]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${skill.colorClass}`}
                />
              </div>

              {/* Guide checklist ticks inside card */}
              <div className="flex items-center justify-between mt-3.5 text-[9px] font-mono text-white/30">
                <span>BASICS</span>
                <span className="text-purple-400">INTERMEDIATE</span>
                <span className="text-cyan-400">PRODUCTION STANDARDS</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Illustrator layout scale detail block */}
        <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-center max-w-3xl mx-auto">
          <p className="font-mono text-xs text-white/45">
            * All vector graphics compiled using <span className="text-[#ff9c00] font-bold">Illustrator Creative Cloud 2026</span> and exported as loss-less SVGs or high-definition print material PDFs conforming to standard <span className="text-[#00c8ff] font-bold">FOGRA39</span> color gamuts.
          </p>
        </div>
      </div>
    </section>
  );
}
