import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<'default' | 'zoom' | 'link' | 'click' | 'text'>('default');
  
  // Custom cursor position using Motion values for optimal performance
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring configurations for smooth fluid lagging effect on the outer ring
  const springConfig = { damping: 25, stiffness: 220, mass: 0.6 };
  const outerX = useSpring(cursorX, springConfig);
  const outerY = useSpring(cursorY, springConfig);

  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if the device matches coarse pointer (touch device)
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) {
      return;
    }

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    // Event delegation for hover states
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Find closest interactive element
      const interactiveEl = target.closest('a, button, select, input, textarea, [role="button"], .cursor-pointer, [data-cursor]');
      
      if (interactiveEl) {
        setHovered(true);
        
        // Check for specific custom cursor directives
        const customType = interactiveEl.getAttribute('data-cursor');
        if (customType) {
          setCursorType(customType as any);
        } else if (interactiveEl.tagName === 'INPUT' || interactiveEl.tagName === 'TEXTAREA') {
          setCursorType('text');
        } else if (interactiveEl.closest('#gallery') || interactiveEl.classList.contains('cursor-zoom-in')) {
          setCursorType('zoom');
        } else {
          setCursorType('link');
        }
      } else {
        setHovered(false);
        setCursorType('default');
      }
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    // Add a helper stylesheet to make cursor none for supporting desktop browsers.
    const style = document.createElement('style');
    style.innerHTML = `
      @media (pointer: fine) {
        body, a, button, select, input, textarea, [role="button"], .cursor-pointer {
          cursor: none !important;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      document.head.removeChild(style);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  // Determine size of the outer circle based on status
  const outerSize = clicked 
    ? 24 
    : hovered 
      ? cursorType === 'zoom' 
        ? 64 
        : cursorType === 'text'
          ? 12
          : 48 
      : 36;

  // Determine scale changes
  const dotScale = clicked ? 0.6 : hovered ? 1.5 : 1;

  // Styles based on interactive cursor state
  const getOuterBorderClass = () => {
    if (cursorType === 'zoom') {
      return 'border-[#22d3ee] bg-[#22d3ee]/10 shadow-[0_0_15px_rgba(34,211,238,0.4)]';
    }
    if (cursorType === 'text') {
      return 'border-[#f472b6] bg-transparent';
    }
    return hovered 
      ? 'border-[#c084fc] bg-[#c084fc]/5 shadow-[0_0_20px_rgba(192,132,252,0.3)]' 
      : 'border-white/30 bg-transparent';
  };

  const getDotClass = () => {
    if (cursorType === 'zoom') return 'bg-[#22d3ee] shadow-[0_0_8px_rgba(34,211,238,0.8)]';
    if (cursorType === 'text') return 'bg-[#f472b6] shadow-[0_0_8px_rgba(244,114,182,0.8)]';
    return hovered 
      ? 'bg-[#c084fc] shadow-[0_0_10px_rgba(192,132,252,0.8)]' 
      : 'bg-white';
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden" ref={cursorRef}>
      {/* Outer Glow Ring with custom physics delay */}
      <motion.div
        style={{
          x: outerX,
          y: outerY,
          translateX: '-50%',
          translateY: '-50%',
          width: outerSize,
          height: outerSize,
        }}
        animate={{
          borderWidth: cursorType === 'text' ? '1px' : '1.5px',
          borderRadius: cursorType === 'text' ? '2px' : '9999px',
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className={`absolute flex items-center justify-center border transition-colors duration-200 ${getOuterBorderClass()}`}
      >
        {/* Dynamic inner details or indicator based on types */}
        {cursorType === 'zoom' && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[9px] font-bold text-[#22d3ee] tracking-widest font-mono uppercase"
          >
            ZOOM
          </motion.span>
        )}
        {cursorType === 'link' && hovered && !clicked && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[8px] font-bold text-[#c084fc] font-mono tracking-wider"
          >
            ✦
          </motion.span>
        )}
      </motion.div>

      {/* Instant Precision Inner Tiny Dot (No lag for perfect feedback) */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: dotScale,
          opacity: cursorType === 'zoom' ? 0 : 1,
        }}
        transition={{ duration: 0.1, ease: 'easeOut' }}
        className={`absolute w-1.5 h-1.5 rounded-full ${getDotClass()}`}
      />
    </div>
  );
}
