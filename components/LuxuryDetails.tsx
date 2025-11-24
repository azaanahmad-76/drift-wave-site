import React from 'react';
import { Layers, Zap, Feather, Shield } from 'lucide-react';

const DetailItem: React.FC<{ icon: React.ReactNode; title: string; desc: string; delay: string }> = ({ icon, title, desc, delay }) => (
  <div className={`flex flex-col items-center text-center space-y-4 p-8 border border-drift-charcoal/5 hover:border-drift-brown/30 bg-white/50 hover:bg-white transition-all duration-500 rounded-sm hover:-translate-y-2 hover:shadow-lg ${delay}`}>
    <div className="p-4 bg-drift-bg rounded-full text-drift-brown mb-2 shadow-inner">
      {icon}
    </div>
    <h3 className="font-display text-xl text-drift-charcoal">{title}</h3>
    <p className="font-sans text-sm text-drift-charcoal/60 leading-relaxed max-w-xs">{desc}</p>
  </div>
);

const LuxuryDetails: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-drift-bg border-t border-drift-charcoal/5">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6 md:gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl md:text-5xl text-drift-charcoal mb-4 md:mb-6">DETAILS DEFINE THE DIFFERENCE</h2>
            <p className="text-drift-charcoal/70 font-sans font-light text-base md:text-lg">
              We obsess over the micro-interactions of fabric and form. Every zipper, stitch, and seam is calculated for maximum durability and minimal visual noise.
            </p>
          </div>
          <button className="w-full md:w-auto px-8 py-3 bg-drift-brown text-white text-xs uppercase tracking-widest hover:bg-drift-charcoal transition-colors shadow-lg shadow-drift-brown/30">
            Discover Craftsmanship
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <DetailItem 
            icon={<Layers className="w-6 h-6" />}
            title="Macro Fabric Simulation"
            desc="Visible threads and micro-texture depth for a tactile visual experience."
            delay=""
          />
          <DetailItem 
            icon={<Zap className="w-6 h-6" />}
            title="Chrome Hardware"
            desc="Matte metallic finishes that catch the light without overpowering the silhouette."
            delay="md:delay-100"
          />
          <DetailItem 
            icon={<Feather className="w-6 h-6" />}
            title="Ultra-Light Weave"
            desc="Heavyweight durability with a featherlight feel on the body."
            delay="md:delay-200"
          />
          <DetailItem 
            icon={<Shield className="w-6 h-6" />}
            title="Weather Adaptive"
            desc="Intelligent fibers that react to temperature and humidity changes."
            delay="md:delay-300"
          />
        </div>
      </div>
    </section>
  );
};

export default LuxuryDetails;