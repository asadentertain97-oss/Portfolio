import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Image, X, ZoomIn, Heart, Sparkles } from 'lucide-react';

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({});

  const toggleLike = (e: MouseEvent, id: string) => {
    e.stopPropagation();
    setLikedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5" id="gallery">
      {/* Background neon elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md">
            <Image className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase font-mono">Creative Canvas</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase">
            Creative Portfolio Gallery
          </h2>
          
          <p className="text-white/60 font-sans text-sm sm:text-base font-light">
            A close-up view of vector outlines, premium mockups, event flyers, and visual concepts crafted with high-dpi requirements in mind.
          </p>
        </div>

        {/* Masonry layout container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[220px]">
          {GALLERY_ITEMS.map((item, idx) => {
            // Map column and row spans
            const colSpan = item.cols === 2 ? 'sm:col-span-2' : 'col-span-1';
            const rowSpan = item.rows === 2 ? 'row-span-2' : 'row-span-1';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ 
                  y: -6, 
                  scale: 1.015,
                  borderColor: 'rgba(34, 211, 238, 0.4)', 
                  boxShadow: '0 20px 35px -10px rgba(34, 211, 238, 0.15)' 
                }}
                data-cursor="zoom"
                onClick={() => setSelectedItem(item)}
                className={`group relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden cursor-zoom-in ${colSpan} ${rowSpan} transition-all duration-300 shadow-lg`}
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                />

                {/* Dark Mask Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 z-10" />

                {/* Hover Details overlay */}
                <div className="absolute inset-0 flex flex-col justify-between p-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-350 translate-y-2 group-hover:translate-y-0 pointer-events-none">
                  {/* Top Right Zoom Icon / Actions */}
                  <div className="flex justify-end space-x-2 animate-pulse">
                    <button 
                      onClick={(e) => toggleLike(e, item.id)}
                      className="p-2 rounded-lg bg-black/65 text-white active:scale-95 transition-all hover:bg-pink-500 hover:text-white pointer-events-auto"
                    >
                      <Heart className={`w-4 h-4 ${likedItems[item.id] ? 'fill-pink-500 stroke-none' : ''}`} />
                    </button>
                    <div className="p-2 rounded-lg bg-black/65 text-white hover:text-cyan-400">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Bottom Text Description */}
                  <div className="space-y-1 text-left">
                    <span className="text-[9px] font-mono font-bold tracking-wider text-cyan-400 uppercase bg-[#030303]/90 border border-white/10 px-2 py-0.5 rounded w-fit block">
                      {item.category}
                    </span>
                    <h4 className="text-base font-bold text-white font-display uppercase">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Lightbox pop trigger */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-lg flex items-center justify-center p-4 cursor-zoom-out"
              onClick={() => setSelectedItem(null)}
            >
              {/* Close marker */}
              <button
                className="absolute top-6 right-6 p-2 rounded-lg bg-white/5 text-white/60 hover:text-white border border-white/10"
                onClick={() => setSelectedItem(null)}
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="max-h-[85vh] max-w-4xl relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-[#0c0c0e] p-2"
                onClick={e => e.stopPropagation()}
              >
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain mx-auto"
                />

                <div className="p-4 flex items-center justify-between text-left">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 block mb-0.5 uppercase">{selectedItem.category}</span>
                    <h3 className="text-lg font-bold text-white font-display uppercase">{selectedItem.title}</h3>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-white/40 font-mono">
                    <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-yellow-400" /> Vector Master</span>
                    <span>HD Preview</span>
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
