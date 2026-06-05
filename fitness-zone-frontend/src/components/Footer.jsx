import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Phone, Mail, MapPin, Clock } from 'lucide-react';

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2C5.12 19.5 12 19.5 12 19.5s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
);

const Footer = () => {
  return (
    <footer className="bg-gymGray-900 border-t border-gymGray-800 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-gymRed p-1.5 rounded">
                <Dumbbell className="h-5 w-5 text-white transform -rotate-45" />
              </div>
              <span className="font-display text-xl font-bold tracking-wider text-white">
                FITNESS<span className="text-gymRed">ZONE</span>
              </span>
            </Link>
            <p className="text-sm mb-6 leading-relaxed">
              Fitness Zone Gym is Kovaipudur's premier workout facility. Empowering you to reach your physical peak with expert guidance and premium equipment.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gymRed transition-colors p-2 bg-gymGray-800 rounded-full"><FacebookIcon /></a>
              <a href="#" className="hover:text-gymRed transition-colors p-2 bg-gymGray-800 rounded-full"><InstagramIcon /></a>
              <a href="#" className="hover:text-gymRed transition-colors p-2 bg-gymGray-800 rounded-full"><YoutubeIcon /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-md font-semibold mb-4 tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/membership" className="hover:text-white transition-colors">Memberships</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact & Location</Link></li>
            </ul>
          </div>

          {/* Gym Hours */}
          <div>
            <h3 className="text-white text-md font-semibold mb-4 tracking-wider">Gym Hours</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="text-gymRed h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Monday - Saturday</p>
                  <p className="text-xs">05:00 AM - 10:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-gymRed h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Sunday</p>
                  <p className="text-xs">06:00 AM - 12:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white text-md font-semibold mb-4 tracking-wider">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-gymRed h-5 w-5 shrink-0 mt-0.5" />
                <span>123, Main Road, Near VLB College, Kovaipudur, Coimbatore - 641042</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gymRed h-5 w-5 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gymRed h-5 w-5 shrink-0" />
                <span>info@fitnesszonekovaipudur.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gymGray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} Fitness Zone Gym, Kovaipudur. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/admin" className="hover:text-white transition-colors font-semibold text-gymRed">Admin Portal</Link>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
