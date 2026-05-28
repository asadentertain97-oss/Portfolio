import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { ArrowUpRight, Grid, Sparkles, X, CheckSquare, Layers, Eye } from 'lucide-react';
import { Project } from '../types';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { label: 'All Projects', id: 'all' },
    { label: 'Logo design', id: 'logo' },
    { label: 'Social campaigns', id: 'social' },
    { label: 'Branding kits', id: 'branding' },
    { label: 'Print layouts', id: 'print' },
    { label: 'Packaging structures', id: 'packaging' },
    { label: 'Digital creators', id: 'digital' }
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5" id="portfolio">
      {/* Background flare lights */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md">
              <Grid className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase font-mono">Design Showcase</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase">
              Selected Creative Works
            </h2>
            
            <p className="text-white/60 font-sans text-sm sm:text-base font-light">
              A detailed inspection of brand identities, modern logo vector systems, packaging mockups, and high converting campaign graphics.
            </p>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase font-bold tracking-widest text-[#22d3ee] bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg w-fit">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Interactive Showcase
          </div>
        </div>

        {/* Categories Controls */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-200 border cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-purple-600 to-purple-800 text-white border-transparent shadow-[0_4px_15px_rgba(147,51,234,0.3)]'
                  : 'text-white/60 border-white/10 bg-white/5 hover:text-white hover:border-white/20 hover:bg-white/8'
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ 
                  y: -6, 
                  scale: 1.02, 
                  borderColor: 'rgba(34, 211, 238, 0.4)', 
                  boxShadow: '0 20px 40px -15px rgba(34, 211, 238, 0.15)' 
                }}
                key={project.id}
                className="group relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex flex-col justify-between hover:border-cyan-400 transition-colors duration-300 shadow-xl backdrop-blur-xl"
              >
                {/* Visual Image container */}
                <div className="relative aspect-4/3 w-full bg-zinc-950 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60" />
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
                  />
                  {/* Visual category tag overlay */}
                  <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded bg-[#030303]/90 backdrop-blur-md border border-white/10 text-[9px] font-mono tracking-wider uppercase text-cyan-400">
                    {project.category}
                  </span>
                </div>

                {/* Info block */}
                <div className="p-5 flex-grow flex flex-col justify-between space-y-4 relative">
                  <div className="space-y-2">
                    <h4 className="text-base font-bold font-display text-white group-hover:text-cyan-400 transition-colors line-clamp-1 uppercase">
                      {project.title}
                    </h4>
                    <p className="text-xs text-white/60 font-sans leading-relaxed line-clamp-2 font-light">
                      {project.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[9px] font-mono bg-white/5 border border-white/10 text-white/40 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Action trigger */}
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-white/40">View Specs</span>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center space-x-1 text-xs font-bold text-cyan-400 group-hover:text-white transition-colors py-1 pl-2"
                    >
                      <span>Live Preview</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Lightbox Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#0c0c0e] border border-white/10 max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                   onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-40 p-2 rounded-lg bg-black/60 backdrop-blur-md text-zinc-400 hover:text-white border border-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Left Big Image */}
                  <div className="md:col-span-7 bg-zinc-950 flex items-center relative aspect-video md:aspect-auto md:min-h-[420px]">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40 pointer-events-none" />
                  </div>

                  {/* Right Description Body */}
                  <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-[9px] font-mono uppercase text-cyan-400">
                          {selectedProject.category}
                        </span>
                        <span className="text-[10px] text-white/40 font-mono">DPI: 300 Optimized</span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-bold font-display text-white uppercase">
                        {selectedProject.title}
                      </h3>

                      <p className="text-xs md:text-sm text-white/60 font-sans leading-relaxed font-light">
                        {selectedProject.description}
                      </p>

                      {/* Spec points */}
                      <div className="space-y-2.5 pt-2">
                        <p className="text-[10px] font-mono uppercase text-white/40 tracking-wider">Applied Deliverables</p>
                        <div className="grid grid-cols-1 gap-2 text-xs text-zinc-300 font-sans">
                          <div className="flex items-center gap-1.5">
                            <CheckSquare className="w-3.5 h-3.5 text-cyan-400" /> Complete color guidelines specs
                          </div>
                          <div className="flex items-center gap-1.5">
                            <CheckSquare className="w-3.5 h-3.5 text-cyan-400" /> Commercial vector asset handovers
                          </div>
                          <div className="flex items-center gap-1.5">
                            <CheckSquare className="w-3.5 h-3.5 text-cyan-400" /> Multi-size digital templates
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="space-y-3 pt-4 border-t border-white/5">
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tags.map((tag) => (
                          <span key={tag} className="text-[9px] font-mono bg-white/5 border border-white/10 text-white/40 px-2 py-0.5 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <p className="text-[10px] text-white/40 font-mono">Status: Delivered & Live</p>
                        <button
                          onClick={() => {
                            setSelectedProject(null);
                            const el = document.getElementById('contact');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="px-4 py-2 rounded bg-gradient-to-r from-purple-600 to-purple-800 text-white font-bold text-xs uppercase"
                        >
                          Request Custom Scope
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
