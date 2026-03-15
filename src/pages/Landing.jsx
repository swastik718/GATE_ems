import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Award, ChevronRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const Landing = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-20 px-4 sm:px-6 lg:px-8">
              <main className="mt-10 mx-auto max-w-7xl sm:mt-12 md:mt-16 lg:mt-20 xl:mt-28">
                <div className="sm:text-center lg:text-left">
                  <h1 className="text-4xl tracking-tight font-extrabold text-secondary-900 sm:text-5xl md:text-6xl">
                    <span className="block xl:inline">Welcome to the</span>{' '}
                    <span className="block text-primary-600 xl:inline">GATE Event Portal</span>
                  </h1>
                  <p className="mt-3 text-base text-secondary-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                    Discover, register, and participate in technical workshops, cultural fests, hackathons, and sports events happening across Gandhi Academy of Technology and Engineering.
                  </p>
                  <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start gap-4">
                    <Link to="/events" className="btn-primary flex items-center justify-center text-lg px-8 py-3">
                      Browse Events
                    </Link>
                    <Link to="/register" className="btn-secondary flex items-center justify-center text-lg px-8 py-3">
                      Create Account
                    </Link>
                  </div>
                </div>
              </main>
            </div>
          </div>
          <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-primary-50 flex items-center justify-center p-12">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-premium flex items-center justify-center text-white relative overflow-hidden">
              {/* Decorative shapes */}
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-10"></div>
              <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-40 h-40 rounded-full bg-white opacity-10"></div>
              
              <div className="text-center z-10">
                <Calendar size={120} className="mx-auto mb-6 opacity-80" />
                <h2 className="text-3xl font-bold tracking-tight">Your Campus Life,<br/>Organized.</h2>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Section */}
        <div className="py-20 bg-secondary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Features</h2>
              <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-secondary-900 sm:text-4xl">
                Everything you need for college events
              </p>
            </div>

            <div className="mt-16">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                <div className="card p-8 text-center hover:-translate-y-1 hover:shadow-premium transition-all duration-300">
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 text-primary-600 mb-6">
                    <Calendar size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-secondary-900 mb-3">Seamless Discoverability</h3>
                  <p className="text-secondary-500">Find upcoming technical and cultural events easily with powerful search and filters.</p>
                </div>

                <div className="card p-8 text-center hover:-translate-y-1 hover:shadow-premium transition-all duration-300">
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-6">
                    <Users size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-secondary-900 mb-3">Easy Registration</h3>
                  <p className="text-secondary-500">Register for events in one click and get your unique QR code ticket instantly.</p>
                </div>

                <div className="card p-8 text-center hover:-translate-y-1 hover:shadow-premium transition-all duration-300">
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 text-purple-600 mb-6">
                    <Award size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-secondary-900 mb-3">E-Certificates</h3>
                  <p className="text-secondary-500">Download dynamic, verified certificates immediately after your attendance is marked.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Call to action */}
        <div className="bg-primary-700">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <span className="block">Ready to join the next big event?</span>
              <span className="block text-primary-200">Start exploring today.</span>
            </h2>
            <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0 gap-4">
              <div className="inline-flex rounded-md shadow">
                <Link to="/events" className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-primary-50">
                  Browse Events
                  <ChevronRight size={20} className="ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        
      </main>
      <Footer />
    </div>
  );
};

export default Landing;
