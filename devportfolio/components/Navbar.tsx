import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_ITEMS.map(item => item.href.substring(1));
      let current = '';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 3) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-brand-black/90 backdrop-blur-xl border-b border-white/5 py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-1 group cursor-pointer">
            <span className="text-white font-display font-bold text-2xl tracking-tight">
              Portilo
            </span>
            <div className="w-1.5 h-1.5 bg-brand-purple-matte rounded-full mt-2 group-hover:scale-150 transition-transform duration-300"></div>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 bg-brand-card/50 backdrop-blur-md px-2 py-1.5 rounded-full border border-white/5">
             <div className="flex items-center px-4 space-x-8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`text-xs font-medium uppercase tracking-wider transition-all duration-300 px-3 py-1 rounded-full ${
                    activeSection === item.href.substring(1)
                      ? 'text-brand-purple-matte shadow-sm shadow-brand-purple-matte/20'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            
            {/* Menu Trigger visual (aesthetic only based on ref) */}
            <div className="w-px h-6 bg-white/10 mx-2"></div>
            
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
               <div className="grid grid-cols-2 gap-1">
                 <div className="w-1 h-1 bg-white rounded-full"></div>
                 <div className="w-1 h-1 bg-white rounded-full"></div>
                 <div className="w-1 h-1 bg-white rounded-full"></div>
                 <div className="w-1 h-1 bg-white rounded-full"></div>
               </div>
            </button>
          </div>
          
          {/* CTA */}
          <div className="hidden md:flex items-center">
             <button className="group relative px-6 py-2.5 overflow-hidden rounded-lg bg-transparent border border-white/20 hover:border-white/40 transition-colors">
               <span className="relative z-10 text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2">
                 Download CV
                 <Download className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
               </span>
               <div className="absolute inset-0 bg-white/5 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
             </button>
          </div>
          
          {/* Mobile Menu Btn */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-brand-black border-b border-white/10 transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="px-6 py-4 space-y-4">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white block text-sm font-medium uppercase tracking-widest"
            >
              {item.label}
            </a>
          ))}
          <a href="#" className="text-brand-purple-light block text-sm font-medium uppercase tracking-widest">Download CV</a>
        </div>
      </div>
    </nav>
  );
};
