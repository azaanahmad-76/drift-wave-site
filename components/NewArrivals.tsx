import React from 'react';
import { NEW_ARRIVALS } from '../constants';

const NewArrivals: React.FC = () => {
  // Duplicate the array to ensure seamless infinite scroll
  const scrollItems = [...NEW_ARRIVALS, ...NEW_ARRIVALS, ...NEW_ARRIVALS];

  return (
    <section id="new-arrivals" className="py-24 bg-drift-charcoal text-drift-bg overflow-hidden relative">
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-drift-charcoal to-transparent z-10" />
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-drift-charcoal to-transparent z-10" />
      
      <div className="max-w-screen-2xl mx-auto px-6 mb-12 flex items-center justify-between">
         <h2 className="font-display text-3xl md:text-4xl text-white">NEW ARRIVALS</h2>
         <span className="text-xs uppercase tracking-widest text-white/50">Swipe to Explore</span>
      </div>

      <div className="relative w-full">
        <div className="flex w-max animate-scroll gap-8 hover:[animation-play-state:paused]">
          {scrollItems.map((item, idx) => (
            <div 
              key={`${item.id}-${idx}`}
              className="w-[280px] md:w-[320px] bg-white/5 border border-white/10 p-4 rounded-sm hover:bg-white/10 transition-colors group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden mb-4 relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <button className="absolute bottom-4 right-4 bg-drift-brown text-white w-8 h-8 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  +
                </button>
              </div>
              <div>
                <h4 className="font-display text-lg text-white mb-1">{item.name}</h4>
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase text-white/50">{item.category}</span>
                  <span className="font-sans font-bold text-drift-brown">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;