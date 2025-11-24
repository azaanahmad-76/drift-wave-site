import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-drift-bg relative">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl text-drift-charcoal">VOICES OF STYLE</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="relative p-10 bg-white shadow-sm border border-drift-charcoal/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
              <Quote className="w-10 h-10 text-drift-brown/20 absolute top-8 left-8" />
              <p className="relative z-10 font-sans text-lg font-light text-drift-charcoal/80 italic mb-8 pt-6">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-drift-charcoal/10 rounded-full" />
                <div>
                  <h5 className="font-display text-sm font-bold text-drift-charcoal uppercase tracking-wider">{t.author}</h5>
                  <span className="text-[10px] uppercase text-drift-charcoal/50 tracking-widest">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;