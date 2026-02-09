import React, { useState, useRef } from 'react';
import { ArrowUpRight, Github, Linkedin, Twitter, Youtube } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import Profile from '../assets/profile.png';


export const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isSidebarHidden, setIsSidebarHidden] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const isScrollingDown = latest > previous;
    const isOutsideHero = latest > window.innerHeight;

    if (isOutsideHero || (isScrollingDown && latest > 150)) {
      setIsSidebarHidden(true);
    } else {
      setIsSidebarHidden(false);
    }
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-brand-black pt-20">
      
      {/* Social Sidebar */}
      <motion.div 
        animate={{ x: isSidebarHidden ? 100 : 0, opacity: isSidebarHidden ? 0 : 1, y: "-50%" }}
        transition={{ duration: 0.8 }}
        className="fixed right-0 top-1/2 z-40 hidden lg:flex flex-col items-center gap-6 px-6"
      >
         <div className="w-px h-12 bg-white/10"></div>
         <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 duration-200"><Github className="w-5 h-5" /></a>
         <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 duration-200"><Linkedin className="w-5 h-5" /></a>
         <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 duration-200"><Twitter className="w-5 h-5" /></a>
         <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 duration-200"><Youtube className="w-5 h-5" /></a>
         <div className="w-px h-12 bg-white/10"></div>
      </motion.div>

      <div className="max-w-[1400px] mx-auto px-6 w-full relative z-10 flex-1 flex flex-col justify-center">
        
        {/* Status Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-purple-matte opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-purple-matte"></span>
            </span>
            <span className="text-xs font-medium text-gray-300 uppercase tracking-widest">Available for work</span>
          </div>
        </motion.div>

        {/* Main Content Layout */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Typography Layer */}
          <div className="lg:col-span-8 relative z-20">
            <motion.h1 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[9rem] 2xl:text-[10rem] leading-[0.9] text-white tracking-tighter"
            >
              LEANDRO <br />
              <span
              style={{
                background: 'linear-gradient(to right, #c0c0c0, rgba(42, 42, 42, 0.5))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginLeft: '0.6em',
                textWrap: 'nowrap',
              }}
            >
              J. SANTOS
            </span>
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 flex items-center gap-4"
            >
               <div className="h-px w-12 bg-brand-purple-matte"></div>
               <span className="text-xl text-gray-400 font-light tracking-wide">Software Developer</span>
            </motion.div>
          </div>

          {/* Portrait Layer - Floating/Overlapping */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="lg:col-span-4 relative lg:absolute lg:right-0 lg:bottom-[-80px] z-10"
          >
             <div 
               ref={imageRef}
               onMouseMove={handleMouseMove}
               onMouseEnter={handleMouseEnter}
               onMouseLeave={handleMouseLeave}
               className="relative w-full max-w-[450px] aspect-square lg:aspect-[4/5] mx-auto cursor-none"
             >
                {/* Gradient to blend the image bottom into the footer area */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-20"></div>
                
                {/* Side Gradients to blend image background edges (vignette effect) */}
                <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-brand-black to-transparent z-20"></div>
                <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-brand-black to-transparent z-20"></div>
                <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-brand-black to-transparent z-20"></div>

                {/* Back glow */}
                <div className="absolute inset-0 bg-brand-purple-glow/20 blur-[100px] -z-10"></div>
                
                {/* Base Grayscale Image */}
                <img 
                  src={Profile} 
                  alt="Developer Portrait" 
                  className="w-full h-full object-cover object-top opacity-90 grayscale"
                  style={{ 
                    maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)'
                  }}
                />

                {/* Spotlight Colored Image */}
                <motion.div
                  className="absolute inset-0 z-30 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovering ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    WebkitMaskImage: `radial-gradient(circle 150px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, transparent 100%)`,
                    maskImage: `radial-gradient(circle 150px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, transparent 100%)`,
                  }}
                >
                  <img 
                    src={Profile} 
                    alt="Developer Portrait Color" 
                    className="w-full h-full object-cover object-top"
                    style={{ 
                      maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)'
                    }}
                  />
                </motion.div>
             </div>
          </motion.div>
        </div>

        {/* Bottom Info Bar */}
        <div className="mt-20 lg:mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 items-end relative z-20">
          
          {/* Quote */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.6 }}
             className="max-w-sm"
          >
            <div className="text-4xl text-brand-purple-matte font-serif mb-0">“</div>
            <p className="text-sm text-gray-400 leading-relaxed font-medium uppercase">
              SPECIALIZING IN HIGH-PERFORMANCE SYSTEMS, REST APIS, AND SCALABLE ARCHITECTURES. TURNING COMPLEX BACKEND CHALLENGES INTO ROBUST SOLUTIONS.
            </p>
          </motion.div>

          {/* Center CTA - Dock Style */}
          <div className="flex justify-center">
             <motion.a 
               href="#contact"
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.7 }}
               className="group flex items-center gap-3 px-8 py-4 bg-white text-brand-black rounded-full hover:bg-brand-silver transition-all duration-300 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
             >
               <span className="font-bold tracking-widest text-xs uppercase">Hire Me</span>
               <div className="w-8 h-8 rounded-full bg-brand-black text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                 <ArrowUpRight className="w-4 h-4" />
               </div>
             </motion.a>
          </div>

          {/* Stats */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.8 }}
             className="flex flex-col items-start md:items-end"
          >
            <div className="text-right">
              <span className="block text-4xl font-display font-bold text-white">4+</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">Years Building</span>
            </div>
            <div className="w-full h-px bg-white/10 my-4"></div>
            <div className="text-right">
               <span className="block text-xl font-display font-bold text-white">100%</span>
               <span className="text-xs text-gray-500 uppercase tracking-widest">Commitment</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
