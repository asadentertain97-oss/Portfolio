import { motion } from 'motion/react';
import { ArrowDown, Mail, ArrowUpRight, Palette, Layers, Award } from 'lucide-react';
import heroImage from '../assets/images/regenerated_image_1779954642788.jpg';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#050505]" id="hero">
      {/* Background neon flares */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-gradient-to-r from-purple-500/5 to-cyan-400/5 rounded-full blur-[180px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left Info */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 md:space-y-8 order-2 lg:order-1">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse mr-1" />
              <span>Welcome to My Universe</span>
            </motion.div>

            {/* Names & Main Headings */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-none tracking-tight uppercase"
              >
                <span className="block bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">Asadullah</span>
                <span className="text-xl sm:text-2xl md:text-3xl text-[#e5e5e5]/40 font-light mt-4 block normal-case tracking-normal">
                  Graphic Designer & Brand Identity Specialist
                </span>
              </motion.h1>
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base sm:text-lg text-white/60 leading-relaxed max-w-xl font-light"
            >
              Creating powerful visual identities that elevate brands and capture attention through strategic storytelling and modern aesthetic.
            </motion.p>

            {/* Interactive Badge Items */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-1 text-xs text-zinc-300 font-sans font-medium"
            >
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md">
                <Palette className="w-4 h-4 text-purple-400" /> Logo Concepting
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md">
                <Layers className="w-4 h-4 text-cyan-400" /> Visual Guidelines
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md">
                <Award className="w-4 h-4 text-purple-400" /> Vector Excellence
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2"
            >
              {/* Primary CTA */}
              <motion.button
                onClick={() => scrollToSection('portfolio')}
                whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 25px -5px rgba(147, 51, 234, 0.5)' }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-lg font-bold uppercase tracking-widest text-xs transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer shadow-lg"
              >
                <span>View Portfolio</span>
              </motion.button>

              {/* Secondary CTA */}
              <motion.button
                onClick={() => scrollToSection('contact')}
                whileHover={{ 
                  scale: 1.05, 
                  y: -2, 
                  backgroundColor: 'rgba(34, 211, 238, 0.08)',
                  borderColor: 'rgba(34, 211, 238, 0.8)',
                  boxShadow: '0 10px 25px -5px rgba(34, 211, 238, 0.35)'
                }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-transparent border border-cyan-500/50 text-cyan-400 rounded-lg font-bold uppercase tracking-widest text-xs transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Hire Me Now</span>
                <Mail className="w-4 h-4 text-cyan-400" />
              </motion.button>
            </motion.div>
          </div>

          {/* Hero Right Decorative Face Frame */}
          <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
              className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px]"
            >
              {/* Outer decorative vector anchor line representing Illustrator vectors */}
              <svg className="absolute inset-0 w-full h-full text-zinc-800 pointer-events-none" viewBox="0 0 420 420">
                <circle cx="210" cy="210" r="195" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" className="animate-[spin_120s_linear_infinite]" />
                <circle cx="210" cy="210" r="185" fill="none" stroke="url(#neonGradient)" strokeWidth="1.5" />
                {/* Vector anchor boxes */}
                <rect x="204" y="10" width="12" height="12" fill="#22d3ee" className="stroke-[#030303]" strokeWidth="2" />
                <rect x="204" y="398" width="12" height="12" fill="#22d3ee" className="stroke-[#030303]" strokeWidth="2" />
                <rect x="10" y="204" width="12" height="12" fill="#c084fc" className="stroke-[#030303]" strokeWidth="2" />
                <rect x="398" y="204" width="12" height="12" fill="#c084fc" className="stroke-[#030303]" strokeWidth="2" />
                
                <defs>
                  <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c084fc" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Floating Photoshop-like guide dimensions */}
              <div className="absolute top-[20px] left-[5%] px-2.5 py-1 rounded bg-[#030303] border border-neon-cyan/30 text-[9px] font-mono text-neon-cyan shadow-[0_0_10px_rgba(34,211,238,0.15)] select-none">
                W: 2400px - Perfect Vector
              </div>
              <div className="absolute bottom-[35px] right-[5%] px-2.5 py-1 rounded bg-[#030303] border border-neon-purple/30 text-[9px] font-mono text-neon-purple shadow-[0_0_10px_rgba(192,132,252,0.15)] select-none">
                H: 2400px - 300 DPI
              </div>

              {/* Glowing decorative backing */}
              <div className="absolute inset-6 bg-gradient-to-br from-neon-purple/30 to-neon-cyan/30 rounded-full blur-[40px] opacity-60 mix-blend-screen pointer-events-none" />

              {/* Base background circle frame */}
              <div className="absolute inset-6 bg-zinc-950 rounded-full border border-white/10 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                <img
                  src={heroImage}
                  alt="Asadullah Professional Portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top scale-103 hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating overlay chip - Adobe Photoshop representation badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute top-12 right-0 bg-zinc-950/90 border border-white/10 px-3 py-2 rounded-xl backdrop-blur-md flex items-center space-x-2.5 shadow-xl"
              >
                <div className="w-7 h-7 rounded bg-[#001c3d] flex items-center justify-center font-bold text-[#00c8ff] text-xs uppercase" title="Adobe Photoshop">
                  Ps
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-white">Photoshop Expert</p>
                  <p className="text-[8px] text-zinc-500 font-mono">Retouching 95%</p>
                </div>
              </motion.div>

              {/* Floating overlay chip - Adobe Illustrator representation badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut', delay: 0.5 }}
                className="absolute bottom-12 left-0 bg-zinc-950/90 border border-white/10 px-3 py-2 rounded-xl backdrop-blur-md flex items-center space-x-2.5 shadow-xl"
              >
                <div className="w-7 h-7 rounded bg-[#331c00] flex items-center justify-center font-bold text-[#ff9c00] text-xs uppercase" title="Adobe Illustrator">
                  Ai
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-white">Illustrator Expert</p>
                  <p className="text-[8px] text-zinc-500 font-mono">Vector Layouts 90%</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicators */}
        <div className="flex justify-center pt-16">
          <motion.button
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center gap-2 text-zinc-500 hover:text-white transition-colors"
          >
            <span className="text-xs font-semibold tracking-widest uppercase font-mono">Discover More</span>
            <ArrowDown className="w-4 h-4 text-neon-cyan animate-pulse" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
