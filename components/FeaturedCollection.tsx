import React from 'react';
import { PRODUCTS } from '../constants';
import { ArrowRight } from 'lucide-react';

const ProductCard: React.FC<{ product: typeof PRODUCTS[0]; index: number }> = ({ product, index }) => {
  return (
    <div 
      className="group relative w-full h-[350px] md:h-[500px] perspective-1000 cursor-pointer"
    >
      <div className="relative w-full h-full transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] preserve-3d md:group-hover:rotate-x-6 md:group-hover:-translate-y-4">
        
        {/* Floating Tag */}
        {product.tag && (
          <div className="absolute top-4 left-4 z-20 bg-drift-bg/90 backdrop-blur-sm px-3 py-1 rounded-sm transform translate-z-[40px] shadow-lg">
            <span className="text-[10px] uppercase font-bold tracking-wider text-drift-charcoal">{product.tag}</span>
          </div>
        )}

        {/* Image Container */}
        <div className="absolute inset-0 bg-white rounded-sm overflow-hidden shadow-lg group-hover:shadow-2xl transition-shadow duration-500">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
          />
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-drift-brown/0 group-hover:bg-drift-brown/10 transition-colors duration-500 mix-blend-multiply" />
        </div>

        {/* Info Card - On Mobile: always visible at bottom. On Desktop: floats and reveals details on hover */}
        <div className="absolute bottom-0 left-0 right-0 md:bottom-6 md:left-6 md:right-6 bg-white/95 backdrop-blur-md p-4 md:p-6 rounded-b-sm md:rounded-sm shadow-xl transform transition-all duration-500 md:translate-y-2 md:opacity-90 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-hover:translate-z-[50px]">
           <div className="flex justify-between items-start">
             <div>
               <p className="text-[10px] uppercase tracking-widest text-drift-charcoal/60 mb-1">{product.category}</p>
               <h3 className="font-display text-base md:text-xl font-medium text-drift-charcoal leading-none truncate md:whitespace-normal">{product.name}</h3>
             </div>
             <span className="font-sans font-bold text-drift-brown text-sm md:text-base">{product.price}</span>
           </div>
           
           <div className="mt-4 pt-4 border-t border-gray-100 hidden md:flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
             <span className="text-xs font-medium uppercase tracking-wider text-drift-charcoal">View Details</span>
             <ArrowRight className="w-4 h-4 text-drift-brown -translate-x-2 group-hover:translate-x-0 transition-transform duration-300" />
           </div>
        </div>
      </div>
    </div>
  );
};

const FeaturedCollection: React.FC = () => {
  return (
    <section id="collection" className="py-20 md:py-32 bg-drift-bg relative z-10">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-20 gap-4">
          <div>
            <span className="block font-sans text-xs uppercase tracking-[0.3em] text-drift-brown mb-2">Curated Selection</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-drift-charcoal">SIGNATURE SERIES</h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-xs uppercase tracking-widest hover:text-drift-brown transition-colors group">
             View All Products
             <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
            <button className="w-full px-8 py-4 bg-drift-charcoal text-white text-xs uppercase tracking-widest">
              View All Products
            </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;