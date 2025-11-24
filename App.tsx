import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandStory from './components/BrandStory';
import FeaturedCollection from './components/FeaturedCollection';
import Lookbook from './components/Lookbook';
import LuxuryDetails from './components/LuxuryDetails';
import NewArrivals from './components/NewArrivals';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-drift-bg text-drift-charcoal min-h-screen font-sans selection:bg-drift-brown selection:text-white">
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <BrandStory />
        <FeaturedCollection />
        <Lookbook />
        <LuxuryDetails />
        <NewArrivals />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;