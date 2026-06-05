import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <div className="pt-20">
      
      {/* Banner / Header */}
      <section className="relative py-24 bg-gymGray-900 overflow-hidden border-b border-gymGray-800">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop"
            alt="Contact Banner"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Connect</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">Get In Touch</h1>
          <div className="h-1 w-12 bg-gymRed mx-auto mt-4"></div>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-24 bg-gymGray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Info Column */}
            <div>
              <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Contact Details</span>
              <h2 className="text-3xl font-extrabold text-white uppercase tracking-wide mb-6">Start Your Journey</h2>
              <p className="text-gray-300 leading-relaxed mb-10 font-sans">
                Have questions about pricing, personal training packages, corporate memberships, or general gym rules? Fill out the contact form or walk directly into our gym in Kovaipudur. Our team is always ready to assist!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-lg bg-gymRed/10 text-gymRed flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-1">Our Location</h4>
                    <p className="text-gray-400 text-sm leading-relaxed font-sans">
                      123, Main Road, Near VLB College, Kovaipudur, Coimbatore - 641042
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-lg bg-gymRed/10 text-gymRed flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-1">Call Us</h4>
                    <p className="text-gray-400 text-sm leading-relaxed font-sans">
                      +91 98765 43210<br />
                      +91 98765 43211
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-lg bg-gymRed/10 text-gymRed flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-1">Email Us</h4>
                    <p className="text-gray-400 text-sm leading-relaxed font-sans">
                      info@fitnesszonekovaipudur.com<br />
                      support@fitnesszonekovaipudur.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-lg bg-gymRed/10 text-gymRed flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-1">Hours</h4>
                    <p className="text-gray-400 text-sm leading-relaxed font-sans">
                      Mon-Sat: 05:00 AM - 10:00 PM<br />
                      Sun: 06:00 AM - 12:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Chat CTA Button */}
              <div className="border-t border-gymGray-800 pt-8">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex bg-[#25D366] hover:bg-[#20ba5a] text-white px-8 py-3.5 rounded-lg font-bold transition-all items-center gap-2.5 uppercase tracking-wider text-sm shadow-lg shadow-green-550/20"
                >
                  <svg
                    className="w-5 h-5 fill-current"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.517 2.266 2.27 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.388 2.017 13.912.99 11.272.99c-5.439 0-9.867 4.375-9.87 9.8.002 1.823.518 3.418 1.498 4.966L1.879 21.05l5.568-1.459c-.279.166-.563.313-.79.463z" />
                  </svg>
                  Instant WhatsApp Chat
                </a>
              </div>
            </div>

            {/* Form Column */}
            <div>
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      {/* Google Map Section */}
      <section className="h-[450px] w-full border-t border-gymGray-800 bg-gymGray-900 relative">
        <iframe
          title="Fitness Zone Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15668.618683515865!2d76.92095904999999!3d10.951566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8596f26487e41%3A0xc34cc51d7e2c9022!2sKovaipudur%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1716382030103!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(90%)' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

    </div>
  );
};

export default Contact;
// 
