import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary-900 pt-12 mt-auto border-t border-secondary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Calendar className="text-primary-500" size={28} />
              <span className="text-xl font-bold text-white">GATE Portal</span>
            </Link>
            <p className="text-secondary-400 text-sm leading-relaxed">
              The official event management platform for Gandhi Academy of Technology and Engineering. Discover, register, and participate in campus events.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/events" className="text-secondary-400 hover:text-white transition-colors text-sm">All Events</Link></li>
              <li><Link to="/about" className="text-secondary-400 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><Link to="/login" className="text-secondary-400 hover:text-white transition-colors text-sm">Login</Link></li>
              <li><Link to="/register" className="text-secondary-400 hover:text-white transition-colors text-sm">Register</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><Link to="/events?category=Technology" className="text-secondary-400 hover:text-white transition-colors text-sm">Technology</Link></li>
              <li><Link to="/events?category=Cultural" className="text-secondary-400 hover:text-white transition-colors text-sm">Cultural</Link></li>
              <li><Link to="/events?category=Sports" className="text-secondary-400 hover:text-white transition-colors text-sm">Sports</Link></li>
              <li><Link to="/events?category=Workshop" className="text-secondary-400 hover:text-white transition-colors text-sm">Workshops</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-secondary-400 text-sm">
                <MapPin size={18} className="text-primary-500 shrink-0 mt-0.5" />
                <span>GATE Campus, Tech Park Avenue, Knowledge City</span>
              </li>
              <li className="flex items-center gap-3 text-secondary-400 text-sm">
                <Phone size={18} className="text-primary-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-secondary-400 text-sm">
                <Mail size={18} className="text-primary-500 shrink-0" />
                <span>events@gate-college.edu</span>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="mt-12 pt-8 border-t border-secondary-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-secondary-500 text-sm">
            &copy; {new Date().getFullYear()} Gandhi Academy of Technology and Engineering. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-secondary-500">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
