import { Mail, Facebook, Phone, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 py-12 relative overflow-hidden" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-white/5">
          
          {/* Brand Left Column */}
          <div className="md:col-span-4 space-y-3 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-r from-purple-600 to-purple-800 flex items-center justify-center text-white font-bold text-xs uppercase shadow-md">
                AD
              </div>
              <span className="text-white font-bold tracking-wider font-display text-sm uppercase">
                AD CREATIVE
              </span>
            </div>
            
            <p className="text-xs text-white/40 font-sans leading-relaxed font-light">
              Premium vector layouts, standard dielines, and identity guidelines. Crafting modern assets for brands.
            </p>
          </div>

          {/* Links Middle Column */}
          <div className="md:col-span-5 flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2 text-xs text-white/60 font-sans">
            <button onClick={() => handleLinkClick('about')} className="hover:text-cyan-400 cursor-pointer">About</button>
            <button onClick={() => handleLinkClick('skills')} className="hover:text-cyan-400 cursor-pointer">Skills</button>
            <button onClick={() => handleLinkClick('portfolio')} className="hover:text-cyan-400 cursor-pointer">Portfolio</button>
            <button onClick={() => handleLinkClick('experience')} className="hover:text-cyan-400 cursor-pointer">Experience</button>
            <button onClick={() => handleLinkClick('services')} className="hover:text-cyan-400 cursor-pointer">Services</button>
            <button onClick={() => handleLinkClick('gallery')} className="hover:text-cyan-400 cursor-pointer">Gallery</button>
            <button onClick={() => handleLinkClick('testimonials')} className="hover:text-cyan-400 cursor-pointer">Testimonials</button>
            <button onClick={() => handleLinkClick('faq')} className="hover:text-cyan-400 cursor-pointer">FAQ</button>
            <button onClick={() => handleLinkClick('contact')} className="hover:text-cyan-400 cursor-pointer">Contact</button>
          </div>

          {/* Social Right Column */}
          <div className="md:col-span-3 flex justify-center md:justify-end space-x-4">
            <a
              href="https://web.facebook.com/meer.aasadullah"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-blue-500 hover:text-blue-400 text-white/60 transition"
              title="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="mailto:meer.asadullah2005@gmail.com"
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400 hover:text-cyan-400 text-white/60 transition"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/923282628641"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-500 hover:text-emerald-400 text-white/60 transition"
              title="WhatsApp"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Brand Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-white/30 font-mono">
          <p>© {currentYear} AD CREATIVE. All visual rights reserved.</p>
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-3 h-3 text-pink-500 fill-pink-500" /> by Asadullah
          </p>
        </div>
      </div>
    </footer>
  );
}
