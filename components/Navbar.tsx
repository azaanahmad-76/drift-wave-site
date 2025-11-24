import React, { useState, useEffect } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out 
        ${isScrolled ? 'bg-drift-bg/80 backdrop-blur-md py-4 border-b border-drift-charcoal/5' : 'bg-transparent py-8'}`}
      >
        <div className="max-w-screen-2xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
             <div className="w-8 h-8 bg-drift-charcoal rounded-sm rotate-45 group-hover:rotate-90 transition-transform duration-700 ease-in-out shadow-lg" />
             <span className="font-display font-bold text-2xl tracking-[0.2em] text-drift-charcoal ml-2">DRIFTWAVE</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-12">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                className="font-sans text-xs uppercase tracking-[0.2em] text-drift-charcoal/70 hover:text-drift-brown transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-drift-brown group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-6">
            <button className="relative group">
              <ShoppingBag className="w-5 h-5 text-drift-charcoal group-hover:text-drift-brown transition-colors" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-drift-brown rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button 
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6 text-drift-charcoal" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[60] bg-drift-bg transition-transform duration-700 cubic-bezier(0.77, 0, 0.175, 1) ${isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col h-full justify-center items-center relative">
          <button 
            className="absolute top-8 right-8"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-8 h-8 text-drift-charcoal" />
          </button>
          
          <div className="flex flex-col gap-8 text-center">
             {NAV_LINKS.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-display text-4xl uppercase text-drift-charcoal hover:text-drift-brown transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;