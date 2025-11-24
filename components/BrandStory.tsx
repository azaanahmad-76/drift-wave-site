import React, { useState, useEffect } from 'react';

const BrandStory: React.FC = () => {
  const images = [
    'https://picsum.photos/800/600?random=story1',
    'https://picsum.photos/800/600?random=story2',
    'https://picsum.photos/800/600?random=story3',
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="story" className="py-20 md:py-32 bg-drift-bg relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Side */}
          <div className="space-y-8 md:space-y-10 order-2 lg:order-1">
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl text-drift-charcoal font-medium leading-tight">
              CRAFTED FOR <br />
              <span className="text-drift-brown italic">MOVEMENT.</span>
            </h2>
            
            <div className="space-y-6 max-w-lg">
              <p className="font-sans text-sm md:text-lg font-light text-drift-charcoal/80 leading-relaxed">
                DriftWave redefines modern streetwear by blending sculpted silhouettes with understated luxury. Each piece is engineered for precision, comfort, and visual impact.
              </p>
              <p className="font-sans text-sm md:text-lg font-light text-drift-charcoal/80 leading-relaxed">
                The brand is rooted in movement—every stitch speaks to flow, motion, and identity. We don't just make clothes; we engineer kinetic art for the urban landscape.
              </p>
            </div>

            <div className="pt-4">
              <div className="grid grid-cols-3 gap-4 md:gap-8 border-t border-drift-charcoal/10 pt-8">
                <div>
                  <h4 className="font-display text-xl md:text-2xl text-drift-charcoal">01</h4>
                  <span className="text-[10px] md:text-xs uppercase tracking-widest text-drift-brown mt-1 block">Precision</span>
                </div>
                <div>
                  <h4 className="font-display text-xl md:text-2xl text-drift-charcoal">02</h4>
                  <span className="text-[10px] md:text-xs uppercase tracking-widest text-drift-brown mt-1 block">Texture</span>
                </div>
                <div>
                  <h4 className="font-display text-xl md:text-2xl text-drift-charcoal">03</h4>
                  <span className="text-[10px] md:text-xs uppercase tracking-widest text-drift-brown mt-1 block">Depth</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Side - 3D Slider */}
          <div className="order-1 lg:order-2 relative h-[300px] sm:h-[400px] md:h-[600px] w-full perspective-1000 group">
             {images.map((img, idx) => {
               const isActive = idx === activeIndex;
               let transform = 'translate-x-full opacity-0 scale-90 rotate-y-12';
               let zIndex = 0;

               if (isActive) {
                 transform = 'translate-x-0 opacity-100 scale-100 rotate-y-0';
                 zIndex = 10;
               } else if (idx === (activeIndex - 1 + images.length) % images.length) {
                 transform = '-translate-x-full opacity-0 scale-90 -rotate-y-12';
               }

               return (
                 <div
                   key={idx}
                   className={`absolute inset-0 transition-all duration-[1500ms] cubic-bezier(0.2, 0.8, 0.2, 1) ${transform}`}
                   style={{ zIndex }}
                 >
                   <div className="relative w-full h-full overflow-hidden rounded-sm shadow-2xl">
                     <img 
                       src={img} 
                       alt="Brand Detail" 
                       className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-drift-charcoal/40 to-transparent" />
                     <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                       <span className="text-white/80 font-sans text-[10px] md:text-xs uppercase tracking-widest border border-white/30 px-3 py-1 rounded-full">
                         Detail View {idx + 1}
                       </span>
                     </div>
                   </div>
                 </div>
               );
             })}
             
             {/* Slider Controls */}
             <div className="absolute -bottom-8 md:-bottom-12 right-0 flex gap-4">
                {images.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-8 md:w-12 h-1 transition-all duration-300 ${activeIndex === idx ? 'bg-drift-brown' : 'bg-drift-charcoal/20'}`}
                  />
                ))}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BrandStory;