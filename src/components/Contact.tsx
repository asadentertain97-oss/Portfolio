import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Facebook, Send, CheckCircle2, ArrowUp, Sparkles, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Logo Design',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    // Simulate premium transmission block API response
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        projectType: 'Logo Design',
        message: ''
      });
      // Fade out success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const contactOptions = [
    {
      title: 'WhatsApp Direct Chat',
      value: '03282628641',
      subtitle: 'Instant Response',
      href: 'https://wa.me/923282628641', // Standard formatting for international dial link
      icon: <Phone className="w-5 h-5 text-emerald-400 animate-pulse" />,
      colorClass: 'hover:border-emerald-500/30 hover:bg-emerald-500/5'
    },
    {
      title: 'Direct Email',
      value: 'meer.asadullah2005@gmail.com',
      subtitle: 'Business brief submission',
      href: 'mailto:meer.asadullah2005@gmail.com',
      icon: <Mail className="w-5 h-5 text-neon-cyan" />,
      colorClass: 'hover:border-neon-cyan/30 hover:bg-neon-cyan/5'
    },
    {
      title: 'Official Facebook',
      value: 'meer.asadullah',
      subtitle: 'Connect & Explore posts',
      href: 'https://web.facebook.com/meer.aasadullah',
      icon: <Facebook className="w-5 h-5 text-blue-400" />,
      colorClass: 'hover:border-blue-500/30 hover:bg-blue-500/5'
    }
  ];

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5" id="contact">
      {/* Background radial soft cyan highlights */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md">
            <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase font-mono">Initiate Collaboration</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase">
            Let's Shape Your Visual Brand
          </h2>
          
          <p className="text-white/60 font-sans text-sm sm:text-base font-light">
            Have a project brief, vector request, or packaging restructure concept? Shoot a message below or tap on direct channels!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white text-left uppercase">
                Direct Contact Pathways
              </h3>
              <p className="text-xs sm:text-sm text-white/60 font-sans text-left leading-relaxed font-light">
                Choose any standard coordinate below. For immediate consultation, WhatsApp direct messaging is highly recommended for immediate replies.
              </p>

              {/* Direct coordinates list */}
              <div className="space-y-4 pt-1">
                {contactOptions.map((opt) => (
                  <motion.a
                    key={opt.title}
                    href={opt.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ 
                      y: -4, 
                      scale: 1.02, 
                      borderColor: 'rgba(34, 211, 238, 0.4)', 
                      boxShadow: '0 12px 30px -10px rgba(34, 211, 238, 0.15)' 
                    }}
                    whileTap={{ scale: 0.99 }}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4 transition-colors duration-300 hover:border-cyan-400 group text-left block backdrop-blur-xl cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-white/5 flex items-center justify-center shrink-0">
                      {opt.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold text-white/30 uppercase block mb-0.5">
                        {opt.subtitle}
                      </span>
                      <h4 className="text-sm font-bold text-white font-display group-hover:text-cyan-400 transition-colors uppercase">
                        {opt.title}
                      </h4>
                      <p className="text-xs text-white/60 font-mono mt-1 break-all font-light">
                        {opt.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Micro Details checklist */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hidden lg:block text-left backdrop-blur-xl">
              <span className="text-[9px] font-mono tracking-widest text-[#22d3ee] uppercase block mb-1 font-bold">
                ✔ PROJECT STANDARD COMMITMENT
              </span>
              <p className="text-[11px] text-white/60 font-sans leading-relaxed font-light">
                Full-scale, scaleable SVG handovers, commercial use clearances, dynamic printing color profiles and immediate active follow-ups.
              </p>
            </div>
          </div>

          {/* Right Column Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 relative h-full backdrop-blur-xl">
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-6 text-left uppercase">
                Submit Your Project Brief
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-mono text-white/40 uppercase font-bold">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Saleem Ahmad"
                      className="w-full px-4 py-3 rounded-lg bg-[#0c0c0e] border border-white/10 text-sm text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all font-light"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-mono text-white/40 uppercase font-bold">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. saleem@gmail.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#0c0c0e] border border-white/10 text-sm text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all font-light"
                    />
                  </div>
                </div>

                {/* Scope trigger Category selector */}
                <div className="space-y-2">
                  <label htmlFor="projectType" className="text-xs font-mono text-white/40 uppercase font-bold">
                    Interested Scope
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-[#0c0c0e] border border-white/10 text-sm text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all font-light"
                  >
                    <option value="Logo Design">Logo Design Collection</option>
                    <option value="Brand Identity Kit">Brand Identity Guide System</option>
                    <option value="Social Media campaign">Social Media templates</option>
                    <option value="Brochure flyer print">Print Brochure Flyers</option>
                    <option value="Packaging labels">Product Packaging struc</option>
                    <option value="YouTube creator Thumbnails">Thumbnail optimizing pack</option>
                    <option value="Others">Custom dynamic brief</option>
                  </select>
                </div>

                {/* Messages */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-mono text-white/40 uppercase font-bold">
                    Project Brief Description *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Briefly describe your objectives, style directions, or specific assets you need..."
                    className="w-full px-4 py-3 rounded-lg bg-[#0c0c0e] border border-white/10 text-sm text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all resize-none font-light"
                  />
                </div>

                {/* Confirmations and Buttons */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full relative group overflow-hidden px-7 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-purple-800 text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                        <span>Transmitting Brief...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {/* Visual success confirmation layer */}
                <AnimatePresence>
                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center space-x-2 text-emerald-400 text-xs font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Thank you, Asadullah has received your visual brand proposal brief! He will follow up via email within 24 hours.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Floating back to top button anchor */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1, y: -3, boxShadow: '0 10px 20px rgba(168, 85, 247, 0.4)' }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 p-3 rounded-xl bg-gradient-to-r from-purple-600 to-purple-800 text-white shadow-lg transition-transform cursor-pointer"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-5 h-5 font-bold" />
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}
