import React from 'react';
import { LOOKBOOK_ITEMS } from '../constants';

const Lookbook: React.FC = () => {
  return (
    <section id="lookbook" className="py-20 bg-[#E0DED9]">
      <div className="text-center mb-12 md:mb-24 px-4">
        <h2 className="font-display text-5xl md:text-8xl text-drift-charcoal opacity-10 leading-none">LOOKBOOK</h2>
        <div className="mt-[-1.5rem] md:mt-[-2rem] relative z-10">
           <span className="font-sans text-xs uppercase tracking-[0.4em] text-drift-brown block mb-2">Visual Diary</span>
           <p className="font-display text-2xl md:text-4xl text-drift-charcoal">URBAN MOTION VOL. 01</p>
        </div>
      </div>

      <div className="flex flex-col gap-0">
        {LOOKBOOK_ITEMS.map((item, idx) => (
          <div key={item.id} className="group relative min-h-[60vh] md:min-h-[80vh] flex items-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-700" />
            </div>

            <div className={`relative z-10 w-full max-w-screen-2xl mx-auto px-4 md:px-6 flex justify-center ${item.align === 'left' ? 'md:justify-start' : 'md:justify-end'}`}>
              <div 
                className={`
                  bg-drift-bg/95 backdrop-blur-xl p-8 md:p-12 w-full max-w-lg shadow-2xl 
                  border-l-4 border-drift-brown mx-4 md:mx-0
                  transform transition-all duration-700 
                  md:translate-y-10 md:opacity-90 md:group-hover:translate-y-0 md:group-hover:opacity-100
                  /* Mobile: always visible, simplified transform */
                  translate-y-0 opacity-100
                `}
              >
                 <span className="block text-drift-brown text-xs font-bold uppercase tracking-widest mb-4">
                   0{idx + 1} / Editorial
                 </span>
                 <h3 className="font-display text-3xl md:text-4xl text-drift-charcoal mb-4 leading-tight">
                   {item.title}
                 </h3>
                 <p className="font-sans text-sm md:text-base text-drift-charcoal/70 mb-8 leading-relaxed">
                   {item.subtitle}
                 </p>
                 <button className="text-xs uppercase tracking-widest border-b border-drift-charcoal pb-1 hover:text-drift-brown hover:border-drift-brown transition-all">
                   Explore Chapter
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Lookbook;