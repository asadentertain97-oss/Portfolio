import { motion } from 'motion/react';
import { Sparkles, CheckCircle2, Award, Heart, MessageSquare } from 'lucide-react';

export default function About() {
  const stats = [
    { value: '2+', label: 'Years Experience', desc: 'Graphic & packaging design' },
    { value: '150+', label: 'Projects Completed', desc: 'Logos, flyers, brand kits' },
    { value: '45+', label: 'Happy Clients Labs', desc: 'Globally and locally satisfied' },
    { value: '100%', label: 'Precision Rating', desc: 'Vector layout perfection' },
  ];

  const focusPoints = [
    {
      title: 'Brand Integration Focus',
      desc: 'Developing fully aligned layouts that communicate actual core corporate values immediately at first glance.'
    },
    {
      title: 'Color Psychology Knowledge',
      desc: 'Formulating strategic palettes to trigger positive user emotions and increase retail packaging conversions.'
    },
    {
      title: 'Advanced Vector Layouts',
      desc: 'Crafting pixel-perfect geometries in Illustrator, perfect for billboards, stationery, and digital channels.'
    },
    {
      title: 'Modern Typography Pairings',
      desc: 'Combining display headlines with elegant body typography systems to guarantee elite layout scannability.'
    }
  ];

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5" id="about">
      {/* Background lights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase font-mono">My Philosophy</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase"
          >
            Crafting Identities That Breathe Lifestyle
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/60 font-sans text-base sm:text-lg font-light"
          >
            I am a brand visual strategist who firmly believes that design is not just a layout—design is an experience that transforms consumer perceptions instantly.
          </motion.p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-bold font-display text-white">
              Hi, I am <span className="text-cyan-400">Asadullah</span> — A Passionate Creator Focused on High-DPI Excellence
            </h3>
            
            <p className="text-white/60 font-sans leading-relaxed font-light">
              With 2 years of professional experience across digital assets, printing grids, and complete visual identity designs, I deliver clean, timeless, and high-impact visual structures. I focus on creating cohesive visual pipelines that tell your story perfectly across social channels, product boxes, or corporate materials.
            </p>

            {/* Check points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-zinc-300 font-sans">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-cyan-400 shrink-0" />
                <span>2 Years Expert Experience</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-cyan-400 shrink-0" />
                <span>Logo & Branding Specialist</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-cyan-400 shrink-0" />
                <span>Print & Marketing Layouts</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-cyan-400 shrink-0" />
                <span>Excellent Color Harmony</span>
              </div>
            </div>

            {/* Resume button & Hire links */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <motion.button
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 25px -5px rgba(147, 51, 234, 0.5)' }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-lg font-bold uppercase tracking-widest text-xs transition-transform flex items-center space-x-1.5 cursor-pointer shadow-lg"
              >
                <span>Initiate Project</span>
                <MessageSquare className="w-3.5 h-3.5" />
              </motion.button>
              
              <motion.a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('portfolio');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -2, 
                  backgroundColor: 'rgba(34, 211, 238, 0.08)',
                  borderColor: 'rgba(34, 211, 238, 0.8)'
                }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 bg-transparent border border-cyan-500/50 text-cyan-400 rounded-lg font-bold uppercase tracking-widest text-xs transition-all text-center cursor-pointer"
              >
                Explore Works
              </motion.a>
            </div>
          </div>

          {/* Right Bento Grid of Core Focuses */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {focusPoints.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ 
                  y: -5, 
                  scale: 1.02, 
                  borderColor: 'rgba(34, 211, 238, 0.4)', 
                  boxShadow: '0 12px 30px -10px rgba(34, 211, 238, 0.15)' 
                }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400 transition-colors group backdrop-blur-xl cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-cyan-400 font-mono text-xs font-bold mb-3 border border-white/5 group-hover:bg-cyan-400 group-hover:text-black transition-colors duration-300">
                  {`0${idx + 1}`}
                </div>
                <h4 className="text-base font-bold text-white mb-1.5 font-display group-hover:text-cyan-400 transition-colors duration-200 uppercase">
                  {point.title}
                </h4>
                <p className="text-xs text-white/60 font-sans leading-relaxed font-light">
                  {point.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-white/5">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="text-center p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col items-center justify-center"
            >
              <span className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent mb-1">
                {stat.value}
              </span>
              <span className="text-[10px] font-bold uppercase text-cyan-400 font-mono tracking-wider mb-1">
                {stat.label}
              </span>
              <span className="text-[10px] text-white/50 leading-tight">
                {stat.desc}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
