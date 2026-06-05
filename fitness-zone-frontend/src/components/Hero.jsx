import React from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop"
          alt="Gym Hero Background"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 hero-overlay"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
        <span className="text-gymRed text-sm sm:text-base font-bold uppercase tracking-[0.3em] bg-gymRed/10 border border-gymRed/20 px-4 py-2 rounded-full inline-block mb-6 animate-fade-in">
          Build Your Ultimate Physique
        </span>
        
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white font-display tracking-tight leading-tight mb-6 uppercase">
          NO PAIN, NO <span className="text-gymRed">GAIN</span>.<br />
          SHAPE YOUR <span className="text-gradient">DESTINY</span>
        </h1>
        
        <p className="text-gray-300 text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
          Welcome to <span className="text-white font-semibold">Fitness Zone Gym, Kovaipudur</span>. Empowering your wellness journey with elite machinery, certified guides, and custom training models.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link to="/membership" className="btn-primary flex items-center gap-2 group w-full sm:w-auto justify-center">
            View Memberships
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/about" className="btn-secondary w-full sm:w-auto justify-center flex items-center gap-2">
            Explore Facilities
          </Link>
        </div>
      </div>

      {/* Subtle indicator grid at bottom */}
      <div className="absolute bottom-10 left-10 hidden xl:flex flex-col gap-1 text-[10px] text-gray-500 tracking-widest uppercase">
        <span>[05:00 AM - 10:00 PM]</span>
        <span>Kovaipudur, Coimbatore</span>
      </div>
    </div>
  );
};

export default Hero;
