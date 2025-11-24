import React, { useRef, useState } from 'react';
import { ArrowRight, Wind, Shield, Zap, Move, Activity, Layers, Crosshair } from 'lucide-react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    if (window.innerWidth < 1024) return;

    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    const yRotation = ((clientX / innerWidth) - 0.5) * 10; // Reduced rotation for text readability
    const xRotation = ((clientY / innerHeight) - 0.5) * -10;

    setRotation({ x: xRotation, y: yRotation });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100dvh] w-full flex flex-col justify-center bg-gradient-to-b from-drift-bg via-[#E0DED9] to-[#D6CFC7] perspective-1000 pt-32 pb-16 overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-drift-brown/5 rounded-full blur-[120px] mix-blend-multiply" />
        <div className="absolute bottom-[10%] right-[20%] w-[500px] h-[500px] bg-gray-400/10 rounded-full blur-[100px] mix-blend-multiply" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 w-full flex flex-col h-full">
        
        {/* Top Bar: System Status */}
        <div className="flex justify-between items-center mb-12 border-b border-drift-charcoal/10 pb-4 animate-[fadeIn_1s_ease-out_forwards]">
            <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-drift-brown rounded-full animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-drift-charcoal/60">
                    System 2.0 // Series 04
                </span>
            </div>
            <div className="hidden md:flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-drift-charcoal/40">Loc: 35.6762° N</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-drift-charcoal/40">Temp: Optimal</span>
            </div>
        </div>

        {/* Main 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center flex-grow">
            
            {/* COLUMN 1: NARRATIVE (Left) */}
            <div className="lg:col-span-3 order-2 lg:order-1 flex flex-col gap-8">
                <div className="space-y-6 opacity-0 animate-[slideUp_0.8s_ease-out_0.2s_forwards]">
                    <p className="font-sans text-sm text-drift-charcoal/70 leading-relaxed border-l-2 border-drift-brown/30 pl-4">
                        <strong>Nebula Series 04</strong> is engineered for the unpredictable nature of modern city life. Born from the intersection of brutalist architecture and organic motion, every garment is a study in resistance.
                    </p>
                    <p className="font-sans text-xs text-drift-charcoal/60 leading-relaxed pl-4">
                         Utilizing a proprietary tri-layer membrane, the collection breathes while repelling the elements, ensuring you remain the master of your trajectory.
                    </p>
                </div>

                <div className="flex flex-col gap-3 pt-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.4s_forwards]">
                    <button className="w-full sm:w-auto px-8 py-4 bg-drift-charcoal text-drift-bg font-sans uppercase tracking-widest text-xs font-bold hover:bg-drift-brown transition-all duration-300 shadow-xl flex items-center justify-center gap-3 group rounded-sm">
                        Shop Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="w-full sm:w-auto px-8 py-4 border border-drift-charcoal/20 text-drift-charcoal font-sans uppercase tracking-widest text-xs font-bold hover:border-drift-brown hover:text-drift-brown transition-all duration-300 rounded-sm">
                        View Lookbook
                    </button>
                </div>
            </div>

            {/* COLUMN 2: VISUAL CENTERPIECE (Middle) - TYPOGRAPHIC HERO */}
            <div className="lg:col-span-6 order-1 lg:order-2 relative h-[50vh] lg:h-[70vh] flex items-center justify-center preserve-3d group cursor-default">
                <div 
                  className="relative w-full h-full flex items-center justify-center transition-transform duration-100 ease-out preserve-3d"
                  style={{
                    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                  }}
                >
                    {/* Main Heading Stack */}
                    <div className="relative z-10 flex flex-col items-center justify-center transform translate-z-[40px]">
                        <div className="relative leading-[0.8]">
                             {/* Decorative Spinning Rings behind text */}
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-drift-charcoal/5 rounded-full animate-slow-spin -z-10 pointer-events-none" />
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-dashed border-drift-charcoal/10 rounded-full animate-slow-spin -z-10 pointer-events-none" style={{ animationDirection: 'reverse' }} />

                             <h1 className="font-display font-black text-[18vw] lg:text-[11vw] tracking-tighter text-drift-charcoal select-none drop-shadow-2xl">
                                DRIFT
                             </h1>
                             <h1 className="font-display font-black text-[18vw] lg:text-[11vw] tracking-tighter text-drift-brown select-none relative left-[0.15em] drop-shadow-2xl">
                                WAVE
                             </h1>
                        </div>

                        {/* Sub-badge */}
                        <div className="mt-8 flex items-center gap-3 bg-white/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 shadow-lg transform translate-z-[20px] transition-transform duration-300 group-hover:scale-105">
                           <Crosshair className="w-4 h-4 text-drift-brown animate-pulse" />
                           <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-drift-charcoal font-bold">
                               Adaptive Urban Armor
                           </span>
                        </div>
                    </div>

                    {/* Floating Data Card: Left */}
                    <div className="absolute top-[20%] left-4 lg:-left-4 bg-white/80 backdrop-blur-md p-3 rounded-sm shadow-lg border border-white/40 transform translate-z-[60px] animate-float max-w-[140px] hidden sm:block">
                        <div className="flex items-center gap-2 mb-2 border-b border-drift-charcoal/10 pb-1">
                            <Layers className="w-3 h-3 text-drift-brown" />
                            <span className="text-[9px] uppercase font-bold tracking-wider text-drift-charcoal">Layer Stack</span>
                        </div>
                        <div className="space-y-1">
                             <div className="h-1 w-full bg-drift-charcoal/10 rounded-full"><div className="h-full w-[90%] bg-drift-charcoal/80 rounded-full"/></div>
                             <div className="h-1 w-full bg-drift-charcoal/10 rounded-full"><div className="h-full w-[60%] bg-drift-charcoal/60 rounded-full"/></div>
                             <div className="h-1 w-full bg-drift-charcoal/10 rounded-full"><div className="h-full w-[40%] bg-drift-brown/80 rounded-full"/></div>
                        </div>
                    </div>

                    {/* Floating Data Card: Right */}
                    <div className="absolute bottom-[20%] right-4 lg:-right-4 bg-drift-charcoal/90 backdrop-blur-md p-3 rounded-sm shadow-lg border border-drift-charcoal transform translate-z-[40px] animate-float-delayed max-w-[140px] hidden sm:block">
                         <div className="flex items-center gap-2 mb-2">
                            <Activity className="w-3 h-3 text-white" />
                            <span className="text-[9px] uppercase font-bold tracking-wider text-white">Telemetry</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[8px] text-white/70">
                            <div>
                                <span className="block opacity-50">Weight</span>
                                <span className="font-mono text-white">450g</span>
                            </div>
                            <div>
                                <span className="block opacity-50">Drag</span>
                                <span className="font-mono text-white">0.04</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* COLUMN 3: TECHNICAL SPECS (Right) */}
            <div className="lg:col-span-3 order-3 flex flex-col justify-center h-full">
                <div className="relative">
                    {/* Vertical Line Decor */}
                    <div className="absolute left-[19px] top-0 bottom-0 w-[1px] bg-drift-charcoal/10 hidden lg:block" />
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 opacity-0 animate-[slideUp_0.8s_ease-out_0.6s_forwards]">
                        
                        <div className="relative lg:pl-10 group">
                            <div className="absolute left-0 top-1 w-2 h-2 bg-drift-charcoal/20 rounded-full hidden lg:block group-hover:bg-drift-brown transition-colors" />
                            <div className="flex items-center gap-3 mb-2 lg:hidden">
                                <Shield className="w-5 h-5 text-drift-brown" />
                                <h3 className="font-display text-sm uppercase tracking-wider text-drift-charcoal">Ballistic Weave</h3>
                            </div>
                            <h3 className="hidden lg:block font-display text-sm uppercase tracking-wider text-drift-charcoal mb-1 group-hover:text-drift-brown transition-colors">Ballistic Weave</h3>
                            <p className="text-xs text-drift-charcoal/60 leading-relaxed">
                                High-tenacity nylon blend offering superior abrasion resistance with matte finish.
                            </p>
                        </div>

                        <div className="relative lg:pl-10 group">
                            <div className="absolute left-0 top-1 w-2 h-2 bg-drift-charcoal/20 rounded-full hidden lg:block group-hover:bg-drift-brown transition-colors" />
                             <div className="flex items-center gap-3 mb-2 lg:hidden">
                                <Wind className="w-5 h-5 text-drift-brown" />
                                <h3 className="font-display text-sm uppercase tracking-wider text-drift-charcoal">Aero-Dynamic</h3>
                            </div>
                            <h3 className="hidden lg:block font-display text-sm uppercase tracking-wider text-drift-charcoal mb-1 group-hover:text-drift-brown transition-colors">Aero-Dynamic</h3>
                            <p className="text-xs text-drift-charcoal/60 leading-relaxed">
                                Wind-tunnel tested silhouettes reduce drag during high-speed urban transit.
                            </p>
                        </div>

                        <div className="relative lg:pl-10 group">
                            <div className="absolute left-0 top-1 w-2 h-2 bg-drift-charcoal/20 rounded-full hidden lg:block group-hover:bg-drift-brown transition-colors" />
                             <div className="flex items-center gap-3 mb-2 lg:hidden">
                                <Zap className="w-5 h-5 text-drift-brown" />
                                <h3 className="font-display text-sm uppercase tracking-wider text-drift-charcoal">Thermal Reg</h3>
                            </div>
                            <h3 className="hidden lg:block font-display text-sm uppercase tracking-wider text-drift-charcoal mb-1 group-hover:text-drift-brown transition-colors">Thermal Reg</h3>
                            <p className="text-xs text-drift-charcoal/60 leading-relaxed">
                                Smart-fiber lining adapts to body temp, cooling during motion, insulating at rest.
                            </p>
                        </div>

                        <div className="relative lg:pl-10 group">
                            <div className="absolute left-0 top-1 w-2 h-2 bg-drift-charcoal/20 rounded-full hidden lg:block group-hover:bg-drift-brown transition-colors" />
                             <div className="flex items-center gap-3 mb-2 lg:hidden">
                                <Move className="w-5 h-5 text-drift-brown" />
                                <h3 className="font-display text-sm uppercase tracking-wider text-drift-charcoal">Kinetic Fit</h3>
                            </div>
                            <h3 className="hidden lg:block font-display text-sm uppercase tracking-wider text-drift-charcoal mb-1 group-hover:text-drift-brown transition-colors">Kinetic Fit</h3>
                            <p className="text-xs text-drift-charcoal/60 leading-relaxed">
                                Articulated joint patterning allows 360° motion range without restriction.
                            </p>
                        </div>

                    </div>
                </div>
            </div>

        </div>

        {/* Footer Status Line */}
        <div className="mt-8 pt-4 border-t border-drift-charcoal/10 flex flex-wrap justify-center lg:justify-between items-center text-[9px] uppercase tracking-widest text-drift-charcoal/40 opacity-0 animate-[fadeIn_1s_ease-out_1s_forwards]">
             <span className="hidden lg:inline">DriftWave Inc. Proprietary Design</span>
             <div className="flex gap-6">
                <span>Status: Online</span>
                <span>Sys: v2.04.1</span>
             </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;