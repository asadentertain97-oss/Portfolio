import { motion } from 'motion/react';
import { EXPERIENCES } from '../data';
import { Briefcase, Calendar, CheckSquare, Sparkles, Pin } from 'lucide-react';

export default function Experience() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5" id="experience">
      {/* Background radial soft light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md">
            <Briefcase className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase font-mono">Professional Milestones</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-black font-display tracking-tight text-white uppercase">
            2 Years of Creative Design Experience
          </h2>
          
          <p className="text-white/60 font-sans text-sm sm:text-base leading-relaxed font-light">
            Worked with multiple brands and businesses to create visually engaging and market-focused designs including logos, social media campaigns, print materials, and complete brand identities.
          </p>
        </div>

        {/* Timeline Path Structure */}
        <div className="relative border-l border-white/5 ml-4 md:ml-40 pl-6 md:pl-10 space-y-12 pb-4">
          {/* Timeline center line graphic */}
          <div className="absolute -left-[1.5px] top-4 bottom-4 w-[3px] bg-gradient-to-b from-purple-500 via-cyan-400 to-[#1f1f23] rounded-full pointer-events-none" />

          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Anchor Node Point (Styled like a premium vector hand tool anchor) */}
              <div className="absolute -left-[35px] md:-left-[51px] top-1 z-20 flex items-center justify-center">
                <div className="w-4 h-4 rounded bg-[#050505] border-2 border-cyan-400 flex items-center justify-center group-hover:bg-cyan-400 group-hover:scale-110 transition-all duration-300">
                  <div className="w-1 h-1 bg-white rounded-full" />
                </div>
                {/* Horizontal guide handle bar (Illustrator guide line) */}
                <div className="hidden md:block w-5 h-px bg-cyan-400/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Sidebar Period Display - Left on Desktop */}
              <div className="hidden md:block absolute -left-48 top-1 w-36 text-right">
                <span className="text-xs font-mono font-bold text-purple-400 tracking-wide block mb-1">
                  {exp.period}
                </span>
                <span className="text-[10px] text-white/40 font-mono tracking-widest uppercase">
                  ACTIVE TERM
                </span>
              </div>

              {/* Main Content Card with elegant glass backdrop */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400 transition-colors duration-300 backdrop-blur-xl shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white font-display group-hover:text-cyan-400 transition-colors uppercase">
                      {exp.role}
                    </h3>
                    <p className="text-xs font-bold text-white/40 font-sans">
                      {exp.company}
                    </p>
                  </div>
                  
                  {/* Period for Mobile Only */}
                  <div className="flex items-center space-x-1 sm:hidden text-purple-400 font-mono text-xs font-semibold py-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-white/60 font-sans leading-relaxed mb-4 font-light">
                  {exp.description}
                </p>

                {/* Delivered Skill Badges Tag List */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                  <span className="text-[10px] font-mono font-bold text-white/40 uppercase mr-1 flex items-center">
                    <Sparkles className="w-3 h-3 text-cyan-400 mr-1" /> CORE OUTPUTS:
                  </span>
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[9px] font-mono bg-white/5 border border-white/10 text-white/60 px-2 py-0.5 rounded-md hover:bg-white/10 hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Big professional tagline below experience */}
        <div className="text-center pt-12">
          <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
            * Have spearheaded brand transformations with actual conversion lift metrics.
          </p>
        </div>
      </div>
    </section>
  );
}
