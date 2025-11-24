import React from 'react';
import { Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#E0DED9] text-drift-charcoal pt-24 pb-12 border-t border-drift-charcoal/10">
      <div className="max-w-screen-2xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-1 space-y-6">
            <div className="flex items-center gap-2">
               <div className="w-6 h-6 bg-drift-charcoal rounded-sm rotate-45" />
               <span className="font-display font-bold text-xl tracking-[0.2em]">DRIFTWAVE</span>
            </div>
            <p className="text-sm font-light leading-relaxed opacity-70">
              Where urban motion meets luxury craft.
              Designed in Tokyo, Engineered in Berlin.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-drift-charcoal/20 flex items-center justify-center hover:bg-drift-charcoal hover:text-white transition-all rounded-full">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-drift-charcoal/20 flex items-center justify-center hover:bg-drift-charcoal hover:text-white transition-all rounded-full">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-drift-charcoal/20 flex items-center justify-center hover:bg-drift-charcoal hover:text-white transition-all rounded-full">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4 text-sm font-light opacity-80">
              <li><a href="#" className="hover:text-drift-brown transition-colors hover:pl-2 duration-300">New Arrivals</a></li>
              <li><a href="#" className="hover:text-drift-brown transition-colors hover:pl-2 duration-300">Best Sellers</a></li>
              <li><a href="#" className="hover:text-drift-brown transition-colors hover:pl-2 duration-300">Accessories</a></li>
              <li><a href="#" className="hover:text-drift-brown transition-colors hover:pl-2 duration-300">Lookbook</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-sm font-light opacity-80">
              <li><a href="#" className="hover:text-drift-brown transition-colors hover:pl-2 duration-300">FAQ</a></li>
              <li><a href="#" className="hover:text-drift-brown transition-colors hover:pl-2 duration-300">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-drift-brown transition-colors hover:pl-2 duration-300">Size Guide</a></li>
              <li><a href="#" className="hover:text-drift-brown transition-colors hover:pl-2 duration-300">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest mb-6">Stay Connected</h4>
            <p className="text-sm font-light opacity-70 mb-4">Subscribe for exclusive drops and early access.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-drift-charcoal/30 py-3 focus:outline-none focus:border-drift-brown transition-colors text-sm"
              />
              <button className="absolute right-0 top-3 text-drift-charcoal hover:text-drift-brown transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-drift-charcoal/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest opacity-50">
          <p>&copy; 2025 DriftWave Inc. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;