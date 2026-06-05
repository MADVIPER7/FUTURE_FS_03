import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Dumbbell, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Memberships', href: '/membership' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-gymRed p-2 rounded-lg">
              <Dumbbell className="h-6 w-6 text-white transform -rotate-45" />
            </div>
            <div>
              <span className="font-display text-2xl font-bold tracking-wider text-white">
                FITNESS<span className="text-gymRed">ZONE</span>
              </span>
              <p className="text-[10px] tracking-[0.2em] uppercase text-gray-400 -mt-1 font-sans">Kovaipudur</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`font-medium tracking-wide transition-colors duration-300 hover:text-gymRed ${
                  isActive(item.href) ? 'text-gymRed' : 'text-gray-300'
                }`}
              >
                {item.name}
              </Link>
            ))}

            {user?.role === 'admin' ? (
              <div className="flex items-center gap-4 border-l border-gymGray-700 pl-6">
                <Link
                  to="/admin/dashboard"
                  className="flex items-center gap-1.5 text-xs font-semibold bg-gymGray-800 hover:bg-gymGray-700 text-gymRed border border-gymRed/30 px-3 py-1.5 rounded-md transition-colors"
                >
                  <ShieldAlert size={14} />
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="text-xs font-semibold text-gray-400 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/membership" className="btn-primary py-2 px-5 text-xs">
                Join Now
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            {user?.role === 'admin' && (
              <Link to="/admin/dashboard" className="text-gymRed bg-gymGray-800 p-2 rounded-md">
                <ShieldAlert size={20} />
              </Link>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-md focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gymGray-900/95 border-b border-gymGray-800 animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-md font-medium ${
                  isActive(item.href)
                    ? 'bg-gymRed text-white'
                    : 'text-gray-300 hover:bg-gymGray-800 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {user?.role === 'admin' ? (
              <div className="border-t border-gymGray-800 mt-4 pt-4 px-4 space-y-2">
                <p className="text-xs text-gray-500 font-semibold uppercase">Admin Controls</p>
                <Link
                  to="/admin/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-gymGray-800 text-gymRed py-2 rounded-md font-semibold border border-gymRed/20"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="block w-full text-center bg-gymGray-900 text-gray-400 py-2 rounded-md font-semibold border border-gymGray-800"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="px-4 pt-4">
                <Link
                  to="/membership"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center btn-primary"
                >
                  Join Now
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
