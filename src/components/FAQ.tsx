import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';
import { HelpCircle, ChevronDown, Sparkles, Layers, DollarSign, FolderOpen, ArrowUpRight } from 'lucide-react';

type CategoryFilter = 'all' | 'process' | 'pricing' | 'delivery';

const CATEGORY_INFO = {
  all: { label: 'All Queries', icon: Sparkles, badgeClass: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20' },
  process: { label: 'Design Process', icon: Layers, badgeClass: 'text-purple-400 bg-purple-400/10 border-purple-400/20' },
  pricing: { label: 'Pricing & Packages', icon: DollarSign, badgeClass: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' },
  delivery: { label: 'File Delivery', icon: FolderOpen, badgeClass: 'text-blue-400 bg-blue-400/10 border-blue-400/20' }
};

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [openId, setOpenId] = useState<string | null>('f1'); // Keep first open by default for rich layout

  const filteredFaqs = FAQS.filter(
    (faq) => activeCategory === 'all' || faq.category === activeCategory
  );

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5" id="faq">
      {/* Background radial glowing gradients */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="faq-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Heading and Filter Tabs */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between" id="faq-info-sidebar">
            <div className="space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md" id="faq-badge">
                <HelpCircle className="w-3.5 h-3.5" />
                <span className="text-xs font-semibold tracking-wider font-mono">FAQ Desk</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase leading-[1.15]" id="faq-heading">
                Answers to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                  Common Queries
                </span>
              </h2>

              <p className="text-white/60 font-sans text-sm sm:text-base font-light leading-relaxed max-w-md" id="faq-description">
                Got a project in mind? Here is how I structure my creative workflow, transparent styling pricing options, and finalized asset handovers.
              </p>
            </div>

            {/* Category selection elements */}
            <div className="space-y-3" id="faq-category-filters">
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest block mb-1">Filter by Category</span>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {(Object.keys(CATEGORY_INFO) as CategoryFilter[]).map((categoryKey) => {
                  const item = CATEGORY_INFO[categoryKey];
                  const Icon = item.icon;
                  const isActive = activeCategory === categoryKey;

                  return (
                    <motion.button
                      key={categoryKey}
                      whileHover={{ scale: 1.04, x: 4, backgroundColor: 'rgba(255,255,255,0.08)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setActiveCategory(categoryKey);
                        // Reset open state to first item of new filter if none open or of current set
                        const firstOfNew = FAQS.find(f => categoryKey === 'all' || f.category === categoryKey);
                        if (firstOfNew) setOpenId(firstOfNew.id);
                      }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-xs font-mono uppercase tracking-wider transition-all duration-300 w-full cursor-pointer ${
                        isActive
                          ? 'bg-white/10 text-white border-white/20 shadow-lg glow-box-cyan'
                          : 'bg-white/5 text-white/50 border-white/5 hover:bg-white/10 hover:text-white/80 hover:border-white/10'
                      }`}
                      id={`faq-filter-${categoryKey}`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400 animate-pulse' : 'text-white/40'}`} />
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Micro Call-to-Action */}
            <div className="pt-6 border-t border-white/5 hidden lg:block" id="faq-direct-cta">
              <p className="text-xs text-white/40 font-light mb-2">Have a unique request?</p>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToContact();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wide text-cyan-400 hover:text-cyan-300 transition-colors group cursor-pointer"
                id="faq-cta-link"
              >
                Send a Direct Message
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.a>
            </div>

          </div>

          {/* Right Column: Dynamic Accordion */}
          <div className="lg:col-span-7 space-y-4" id="faq-accordion-container">
            <AnimatePresence mode="popLayout">
              {filteredFaqs.map((faq, index) => {
                const isOpen = openId === faq.id;
                const catInfo = CATEGORY_INFO[faq.category];
                const CatIcon = catInfo.icon;

                return (
                  <motion.div
                    key={faq.id}
                    layout="position"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? 'bg-white/[0.04] border-cyan-400/30 shadow-[0_0_25px_rgba(34,211,238,0.03)]'
                        : 'bg-white/5 border-white/5 hover:border-white/10'
                    }`}
                    id={`faq-item-card-${faq.id}`}
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full text-left px-6 py-5 flex items-start gap-4 justify-between select-none"
                      aria-expanded={isOpen}
                      id={`faq-btn-${faq.id}`}
                    >
                      <div className="flex-1 space-y-2">
                        {/* Tag/Category Badge */}
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border text-[9px] font-mono uppercase tracking-wider ${catInfo.badgeClass}`}>
                            <CatIcon className="w-3 h-3" />
                            {catInfo.label}
                          </span>
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug group-hover:text-cyan-400 transition-colors">
                          {faq.question}
                        </h4>
                      </div>

                      <div
                        className={`mt-1 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-300 ${
                          isOpen
                            ? 'bg-cyan-400/20 text-cyan-400 border-cyan-400/30 rotate-180'
                            : 'bg-white/5 text-white/30 border-white/5 rotate-0'
                        }`}
                        id={`faq-arrow-${faq.id}`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="overflow-hidden"
                          id={`faq-answer-drawer-${faq.id}`}
                        >
                          <div className="px-6 pb-6 pt-1 text-white/70 text-sm font-light leading-relaxed border-t border-white/[0.02] text-left">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {filteredFaqs.length === 0 && (
              <div className="p-8 text-center bg-white/5 border border-white/5 rounded-2xl text-white/40 font-mono text-xs uppercase tracking-widest">
                No matching queries found.
              </div>
            )}

            {/* Visual CTA block at the bottom of the accordion list */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-cyan-950/20 to-purple-950/20 border border-cyan-500/15 flex flex-col md:flex-row items-center justify-between gap-6" id="faq-still-unresolved-banner">
              <div className="text-left space-y-1">
                <h5 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Still have questions?</h5>
                <p className="text-xs text-white/60 font-light max-w-lg leading-relaxed">
                  Can't find the answer you are looking for? Reach out directly and let's discuss your next project scope.
                </p>
              </div>
              <button 
                onClick={scrollToContact}
                className="whitespace-nowrap px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-semibold text-xs font-mono uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer group shadow-[0_4px_20px_rgba(34,211,238,0.25)] hover:shadow-[0_4px_25px_rgba(34,211,238,0.4)] hover:scale-[1.02]"
                id="faq-still-unresolved-btn"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>

        {/* Small footer brand note */}
        <div className="mt-16 text-center border-t border-white/5 pt-10" id="faq-trust-footer">
          <p className="text-[10px] font-mono uppercase text-white/30 tracking-widest leading-loose">
            • 100% TRANSPARENT COMMUNICATION • ON-TIME HANDOVER • LIFETIME MINOR REVISIONS • SOURCE COMPLIANT
          </p>
        </div>

      </div>
    </section>
  );
}
