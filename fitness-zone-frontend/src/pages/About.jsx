import React, { useState, useEffect } from 'react';
import { ShieldCheck, Dumbbell, UserCheck, Wind } from 'lucide-react';
import TrainerCard from '../components/TrainerCard';
import api from '../services/api';

const About = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/trainers')
      .then((res) => setTrainers(res.data))
      .catch((err) => console.error("Error loading trainers on About page:", err))
      .finally(() => setLoading(false));
  }, []);

  const facilities = [
    {
      name: 'Weight Area',
      desc: 'Extensive dumbbells selection up to 50kg, heavy duty olympic cages, bench presses, and plate-loaded machines.',
      icon: Dumbbell,
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop'
    },
    {
      name: 'Cardio Zone',
      desc: 'Top-tier commercial treadmills, cross-trainers, spinning bikes, and rowing machines for ultimate conditioning.',
      icon: Wind,
      image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=600&auto=format&fit=crop'
    },
    {
      name: 'Personal Counselling',
      desc: 'Get private consulting spaces for your initial health screenings, body fat indices calculations, and diet scheduling.',
      icon: UserCheck,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop'
    },
    {
      name: 'Steam Room & Showers',
      desc: 'Relax your sore muscles after a heavy workout in our clean steam bath chambers. Locker facility included.',
      icon: ShieldCheck,
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop'
    }
  ];

  return (
    <div className="pt-20">
      
      {/* Banner / Header */}
      <section className="relative py-24 bg-gymGray-900 overflow-hidden border-b border-gymGray-800">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop"
            alt="Gym About Banner"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">About Us</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">Our Fitness Legacy</h1>
          <div className="h-1 w-12 bg-gymRed mx-auto mt-4"></div>
        </div>
      </section>

      {/* Story & History Section */}
      <section className="py-24 bg-gymGray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Visual Column */}
            <div className="relative rounded-2xl overflow-hidden border border-gymGray-700/50 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop"
                alt="Gym Inside"
                className="w-full object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gymGray-900 via-transparent to-transparent opacity-40"></div>
            </div>

            {/* Text Column */}
            <div>
              <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Story</span>
              <h2 className="text-3xl font-extrabold text-white uppercase tracking-wide mb-6">Empowering Kovaipudur Since 2020</h2>
              <p className="text-gray-300 leading-relaxed mb-6 font-sans">
                At Fitness Zone Gym, we believe that fitness is a lifetime journey, not a short-term destination. Established in 2020 in the scenic locality of Kovaipudur, Coimbatore, we have grown into one of the region's most trusted fitness centers.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8 font-sans">
                Our facility is equipped with state-of-the-art weights and resistance systems, designed to cater to all levels of experience—from complete beginners taking their first steps, to competitive strength athletes.
              </p>
              
              <div className="grid grid-cols-2 gap-6 border-t border-gymGray-800 pt-8">
                <div>
                  <h4 className="text-gymRed text-2xl font-bold font-display">15,000+</h4>
                  <p className="text-xs text-gray-500 font-semibold uppercase">Sq. Ft Workout Space</p>
                </div>
                <div>
                  <h4 className="text-gymRed text-2xl font-bold font-display">100%</h4>
                  <p className="text-xs text-gray-500 font-semibold uppercase">Result Oriented Coaching</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Facilities Showcase */}
      <section className="py-24 bg-gymGray-800/20 border-y border-gymGray-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Facilities</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Premium Amenities</h2>
            <div className="h-1 w-12 bg-gymRed mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((fac, idx) => {
              const Icon = fac.icon;
              return (
                <div key={idx} className="bg-gymGray-800 border border-gymGray-700/50 rounded-xl overflow-hidden flex flex-col sm:flex-row shadow-xl group hover:border-gymRed/20 transition-all duration-300">
                  <div className="relative w-full sm:w-2/5 aspect-video sm:aspect-auto overflow-hidden shrink-0">
                    <img src={fac.image} alt={fac.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/30"></div>
                  </div>
                  <div className="p-6 flex flex-col justify-center flex-grow">
                    <div className="flex items-center gap-2 mb-3 text-gymRed">
                      <Icon className="h-5 w-5" />
                      <h3 className="text-lg font-bold text-white uppercase tracking-wider">{fac.name}</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">{fac.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Trainers Section */}
      <section className="py-24 bg-gymGray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Our Coaches</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Meet the Experts</h2>
            <div className="h-1 w-12 bg-gymRed mx-auto mt-4"></div>
          </div>

          {loading ? (
            <div className="text-center py-10">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gymRed mx-auto"></div>
            </div>
          ) : trainers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {trainers.map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center">Trainers list is being updated. Drop by our center to consult!</p>
          )}
        </div>
      </section>

    </div>
  );
};

export default About;
