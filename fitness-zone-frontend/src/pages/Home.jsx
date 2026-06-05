import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Flame, Compass, Heart, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import TrainerCard from '../components/TrainerCard';
import MembershipCard from '../components/MembershipCard';
import TestimonialCard from '../components/TestimonialCard';
import api from '../services/api';

const Home = () => {
  const [trainers, setTrainers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trainersRes, plansRes, testimonialsRes] = await Promise.all([
          api.get('/trainers'),
          api.get('/memberships'),
          api.get('/testimonials')
        ]);
        setTrainers(trainersRes.data.slice(0, 3));
        setPlans(plansRes.data.slice(0, 3));
        setTestimonials(testimonialsRes.data.slice(0, 3));
      } catch (err) {
        console.error("Error loading home page components:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const features = [
    {
      title: 'Top-Class Equipment',
      desc: 'Work out with industry-leading strength machines, cardio bars, and functional fitness weights.',
      icon: ShieldCheck,
    },
    {
      title: 'Certified Training Team',
      desc: 'Achieve goals faster with specialized workout planners and custom nutritional guidelines.',
      icon: Flame,
    },
    {
      title: 'Flexible Schedules',
      desc: 'Workout at your convenience! Open early at 5:00 AM up to 10:00 PM.',
      icon: Compass,
    },
    {
      title: 'Active Community',
      desc: 'Surround yourself with like-minded fitness enthusiasts pushing limits daily.',
      icon: Heart,
    },
  ];

  return (
    <div className="relative">
      {/* Hero Header */}
      <Hero />

      {/* Stats Counter Row */}
      <Stats />

      {/* Why Choose Us */}
      <section className="py-24 bg-gymGray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Features</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Why Choose Fitness Zone?</h2>
            <div className="h-1 w-12 bg-gymRed mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="glass-card hover:-translate-y-1.5 duration-300 flex flex-col items-center text-center">
                  <div className="h-14 w-14 rounded-lg bg-gymRed/10 text-gymRed flex items-center justify-center mb-6">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 uppercase tracking-wide">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Memberships Preview */}
      <section className="py-24 bg-gymGray-800/30 border-y border-gymGray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Pricing</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Select Membership</h2>
            </div>
            <Link to="/membership" className="text-gymRed hover:text-white flex items-center gap-1 text-sm font-semibold tracking-wider uppercase mt-4 md:mt-0 transition-colors">
              See All Plans <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-10">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gymRed mx-auto"></div>
            </div>
          ) : plans.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {plans.map((plan) => (
                <MembershipCard key={plan.id} plan={plan} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center">No plans active at the moment. Check back soon!</p>
          )}
        </div>
      </section>

      {/* Trainers Preview */}
      <section className="py-24 bg-gymGray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Our Team</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Expert Fitness Guides</h2>
            </div>
            <Link to="/about" className="text-gymRed hover:text-white flex items-center gap-1 text-sm font-semibold tracking-wider uppercase mt-4 md:mt-0 transition-colors">
              Meet All Trainers <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-10">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gymRed mx-auto"></div>
            </div>
          ) : trainers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {trainers.map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center">Trainers list is updating. Drop by to meet our gym crew!</p>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gymGray-800/20 border-t border-gymGray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">What Our Members Say</h2>
            <div className="h-1 w-12 bg-gymRed mx-auto mt-4"></div>
          </div>

          {loading ? (
            <div className="text-center py-10">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gymRed mx-auto"></div>
            </div>
          ) : testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center">Loading client reviews...</p>
          )}
        </div>
      </section>

      {/* Join Banner CTA */}
      <section className="relative py-24 bg-gymGray-900 overflow-hidden border-t border-gymGray-800">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop"
            alt="Gym Action Background"
            className="w-full h-full object-cover opacity-15"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-6 uppercase tracking-wide">
            Ready to Transform Your Body?
          </h2>
          <p className="text-gray-300 text-lg max-w-xl mx-auto mb-8">
            Get in touch today or drop by to claim your free fitness assessment and trial workout.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Contact Us
            </Link>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-8 py-3 rounded-md font-semibold transition-all flex items-center justify-center gap-2 uppercase tracking-wider text-sm"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
